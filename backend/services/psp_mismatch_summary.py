"""
Compact PSP Cross-Check mismatch extractor & mobile-HTML renderer for the
Daily Power System & Crew Briefing report.
Collects ONLY mismatches / violations from:
  1. Report Checking Tables (Frequency band sum, Energy/Demand/Shortage vs Curve)
  2. PSP Deep Check (3A station checks, 3A vs 2A consistency, 2A Curve/Shortage)
  3. PSP Excel vs API (exact row-level mismatches)
"""

from __future__ import annotations

import html
from typing import Any, Dict, List, Optional

from routes.psp_routes import (
    build_report_checking_rows,
    extract_frequency_check,
    get_curve_metrics_from_cache,
)
from services.psp_excel_parser import compare_psp_excel_with_api, run_psp_excel_deep_check


def _safe_float(val: Any) -> Optional[float]:
    if val is None or val == "":
        return None
    try:
        return float(val)
    except (TypeError, ValueError):
        return None


def collect_psp_cross_check_mismatches(db, target_date: str, report_check: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Return ONLY mismatches across all 3 PSP cross-check suites for `target_date`."""
    rc_mismatches: List[Dict[str, Any]] = []
    dc_mismatches: List[Dict[str, Any]] = []
    ea_mismatches: List[Dict[str, Any]] = []

    # ── 1. Report Checking Tables ────────────────────────────────────────────
    try:
        if report_check:
            tables = report_check.get("tables") or []
            freq = report_check.get("frequency_check") or {}
        else:
            cm, _ = get_curve_metrics_from_cache(db, target_date, refresh=False)
            tables = build_report_checking_rows(db, target_date, cm)
            freq_doc = db.psp_collection.find_one(
                {"date": target_date},
                {"_id": 0, "date": 1, "pspFrequencyProfile": 1, "pspFrequencyProfileMaxMin": 1},
            )
            freq = extract_frequency_check(freq_doc)

        freq_total = _safe_float((freq or {}).get("total_band_percent"))
        if freq_total is not None and abs(freq_total - 100.0) > 0.05:
            rc_mismatches.append({
                "section": "Frequency Sum",
                "entity": "ER",
                "detail": f"Band total = {freq_total:.2f}% (expected 100.00%)",
                "diff": f"{freq_total - 100.0:+.2f}%",
            })

        thresholds = {
            "energy": (0.5, "MU"),
            "demand_check": (50.0, "MW"),
            "shortage_check": (0.1, "MU"),
        }
        sec_labels = {
            "energy": "Energy vs Curve",
            "demand_check": "Demand vs Curve",
            "shortage_check": "Shortage vs Curve",
        }

        for t in tables:
            key = str(t.get("key") or "")
            if key not in thresholds:
                continue
            limit, unit = thresholds[key]
            for row in (t.get("rows") or []):
                op_val = _safe_float(row.get("operational_day"))
                diff = _safe_float(row.get("difference_operational_vs_curve"))
                curve_val = _safe_float(row.get("curve_file"))
                state = str(row.get("state") or "")
                # Positive shortage sign check
                if key == "shortage_check" and op_val is not None and op_val > 0.01:
                    rc_mismatches.append({
                        "section": "Shortage Sign",
                        "entity": state,
                        "detail": f"Positive shortage value {op_val:.2f} {unit}",
                        "diff": f"+{op_val:.2f} {unit}",
                    })
                if diff is not None and abs(diff) > limit:
                    rc_mismatches.append({
                        "section": sec_labels[key],
                        "entity": state,
                        "detail": f"PSP {op_val:.2f} vs Curve {curve_val:.2f} {unit}" if (op_val is not None and curve_val is not None) else f"Diff {diff:+.2f} {unit}",
                        "diff": f"{diff:+.2f} {unit}",
                    })
    except Exception as exc:
        print(f"Error collecting Report Checking mismatches: {exc}")

    # ── 2. PSP Deep Check ────────────────────────────────────────────────────
    try:
        dc = run_psp_excel_deep_check(db, target_date) or {}
        if dc.get("available"):
            for r in (dc.get("checks_3a") or []):
                if r.get("overall_ok") is False and not r.get("bypassed"):
                    reasons = "; ".join(str(x) for x in (r.get("reasons") or [])) or "Check failed"
                    dc_mismatches.append({
                        "section": "3A Station",
                        "entity": f"{r.get('state', '')} · {r.get('station', r.get('raw_name', ''))}".strip(" ·"),
                        "detail": reasons,
                        "diff": "Flagged",
                    })
            for r in (dc.get("checks_3a_2a") or []):
                if r.get("matched") is False:
                    diff_v = _safe_float(r.get("diff"))
                    dc_mismatches.append({
                        "section": "3A vs 2A",
                        "entity": str(r.get("state") or ""),
                        "detail": f"{r.get('check_name', '')}: 3A {r.get('val_3a')} vs 2A {r.get('val_2a')}",
                        "diff": f"{diff_v:+.2f}" if diff_v is not None else "Mismatch",
                    })
            for r in (dc.get("checks_2a_crosscheck") or []):
                if r.get("overall_ok") is False:
                    flags = []
                    if r.get("sch_ok") is False:
                        flags.append(f"Sch {r.get('sch_2a')} vs {r.get('sch_curve')} ({r.get('sch_err_pct')}%)")
                    if r.get("drw_ok") is False:
                        flags.append(f"Drw {r.get('drw_2a')} vs {r.get('drw_curve')} ({r.get('drw_err_pct')}%)")
                    if r.get("short_ok") is False:
                        flags.append(f"Shortage: {r.get('short_reason', 'Mismatch')}")
                    dc_mismatches.append({
                        "section": "2A Curve",
                        "entity": str(r.get("state") or ""),
                        "detail": " | ".join(flags) or "Curve/Shortage mismatch",
                        "diff": "Exceeded",
                    })
    except Exception as exc:
        print(f"Error collecting PSP Deep Check mismatches: {exc}")

    # ── 3. PSP Excel vs API ──────────────────────────────────────────────────
    try:
        ec = compare_psp_excel_with_api(db, target_date) or {}
        if ec.get("available"):
            for r in (ec.get("rows") or []):
                if r.get("matched") is False:
                    diff_v = _safe_float(r.get("diff"))
                    unit = str(r.get("unit") or "")
                    ex_v = r.get("excel_val")
                    api_v = r.get("api_val")
                    ea_mismatches.append({
                        "section": str(r.get("section") or ""),
                        "entity": str(r.get("entity") or ""),
                        "detail": f"{r.get('metric', '')}: Excel {ex_v} vs API {api_v} {unit}".strip(),
                        "diff": f"{diff_v:+.2f} {unit}".strip() if diff_v is not None else "Mismatch",
                    })
    except Exception as exc:
        print(f"Error collecting PSP Excel vs API mismatches: {exc}")

    total = len(rc_mismatches) + len(dc_mismatches) + len(ea_mismatches)
    return {
        "date": target_date,
        "total_mismatches": total,
        "counts": {
            "report_checking": len(rc_mismatches),
            "deep_check": len(dc_mismatches),
            "excel_vs_api": len(ea_mismatches),
        },
        "report_checking": rc_mismatches,
        "deep_check": dc_mismatches,
        "excel_vs_api": ea_mismatches,
    }


def _render_mismatch_group(title: str, items: List[Dict[str, Any]], accent: str) -> str:
    if not items:
        return ""
    rows_html = []
    for it in items:
        sec = html.escape(str(it.get("section") or ""))
        ent = html.escape(str(it.get("entity") or ""))
        det = html.escape(str(it.get("detail") or ""))
        diff = html.escape(str(it.get("diff") or ""))
        rows_html.append(
            f"""
            <tr style="border-bottom:1px solid #FEE2E2;">
              <td style="padding:5px 6px; font-size:10px; font-weight:800; color:{accent}; white-space:nowrap; vertical-align:top;">{sec}</td>
              <td style="padding:5px 6px; font-size:10.5px; color:#0F172A; vertical-align:top;">
                <div style="font-weight:800;">{ent}</div>
                <div style="font-size:9.8px; color:#475569; margin-top:1px;">{det}</div>
              </td>
              <td style="padding:5px 6px; font-size:10px; font-weight:800; color:#B91C1C; text-align:right; white-space:nowrap; vertical-align:top;">{diff}</td>
            </tr>
            """
        )
    return f"""
      <div style="margin-top:8px; border:1px solid #FECACA; border-radius:10px; overflow:hidden; background:#FFFFFF;">
        <div style="background:#FEF2F2; padding:5px 9px; font-size:10.5px; font-weight:800; color:{accent}; display:flex; justify-content:space-between; align-items:center;">
          <span>{html.escape(title)}</span>
          <span style="background:{accent}; color:#FFFFFF; padding:1px 7px; border-radius:999px; font-size:9.5px;">{len(items)}</span>
        </div>
        <table style="width:100%; border-collapse:collapse;">
          {''.join(rows_html)}
        </table>
      </div>
    """


def render_psp_mismatches_html(bundle: Optional[Dict[str, Any]]) -> str:
    """Render compact top-of-report alert card showing ONLY mismatches."""
    if not bundle:
        return ""
    total = int(bundle.get("total_mismatches") or 0)
    if total == 0:
        return """
        <div style="margin-bottom:16px; background:#F0FDF4; border:1.5px solid #86EFAC; border-radius:12px; padding:10px 14px; display:flex; align-items:center; justify-content:space-between;">
          <div style="font-size:12.5px; font-weight:800; color:#166534;">✅ PSP Cross-Check: All Passed</div>
          <span style="background:#15803D; color:#FFFFFF; font-size:10px; font-weight:800; padding:2px 8px; border-radius:999px;">0 Mismatches</span>
        </div>
        """

    counts = bundle.get("counts") or {}
    groups_html = (
        _render_mismatch_group("1. Report Checking Tables", bundle.get("report_checking") or [], "#DC2626")
        + _render_mismatch_group("2. PSP Deep Check", bundle.get("deep_check") or [], "#C2410C")
        + _render_mismatch_group("3. PSP Excel vs API", bundle.get("excel_vs_api") or [], "#B91C1C")
    )
    return f"""
    <!-- TOP PRIORITY: PSP CROSS-CHECK MISMATCHES ONLY -->
    <div style="margin-bottom:18px; background:#FFF5F5; border:1.5px solid #FCA5A5; border-radius:14px; padding:12px 13px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
        <div style="font-size:13.5px; font-weight:900; color:#991B1B;">
          🚨 PSP Cross-Check Mismatches
        </div>
        <span style="background:#DC2626; color:#FFFFFF; font-size:10px; font-weight:800; padding:2px 9px; border-radius:999px; white-space:nowrap;">
          {total} Open
        </span>
      </div>
      <div style="font-size:10px; color:#7F1D1D; font-weight:600;">
        Report Check: <b>{counts.get('report_checking', 0)}</b> · Deep Check: <b>{counts.get('deep_check', 0)}</b> · Excel vs API: <b>{counts.get('excel_vs_api', 0)}</b>
      </div>
      {groups_html}
    </div>
    """

