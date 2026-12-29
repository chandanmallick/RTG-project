from datetime import date, datetime, timedelta
import html
import re

from services.db_handler import MongoService
from services.psp_mismatch_summary import (
    collect_psp_cross_check_mismatches,
    render_psp_mismatches_html,
)
from routes.psp_routes import (
    get_psp_report_checking,
    get_state_generation_sources,
    get_power_position,
    PSP_PEAK_BASELINES,
)
from crew_legacy.api.special_events import get_special_roster_matrix
from crew_legacy.api.roster_api import DEFAULT_INSTRUCTIONS


def _format_num(val, decimals=2, fallback="-"):
    if val is None or val == "":
        return fallback
    try:
        n = float(val)
        return f"{n:,.{decimals}f}"
    except (ValueError, TypeError):
        return str(val)


def _diff_badge(today_val, comp_val, unit=""):
    """Render comparison difference in bracket with + or - and percentage (compact side-by-side)."""
    if today_val is None or comp_val is None:
        return ""
    try:
        t = float(today_val)
        c = float(comp_val)
        diff = t - c
        pct = (diff / c * 100) if c > 0 else 0.0
        color = "#15803D" if diff >= 0 else "#DC2626"
        bg = "#DCFCE7" if diff >= 0 else "#FEE2E2"
        diff_str = f"{diff:+.1f}" if abs(diff) >= 100 else f"{diff:+.2f}"
        pct_str = f"{pct:+.1f}%"
        return f'<div style="display:inline-block; font-size:8px; font-weight:800; color:{color}; background:{bg}; padding:1px 3px; border-radius:3px; white-space:nowrap; line-height:1.1; margin-top:1px;">({diff_str}{unit} • {pct_str})</div>'
    except (ValueError, TypeError):
        return ""
    try:
        t = float(today_val)
        c = float(comp_val)
        diff = t - c
        pct = (diff / c * 100) if c > 0 else 0.0
        sign = "+" if diff > 0 else ""
        color = "#15803D" if diff >= 0 else "#DC2626"
        bg = "#DCFCE7" if diff >= 0 else "#FEE2E2"
        return f'<span style="display:inline-block; font-size:10.5px; font-weight:700; color:{color}; background:{bg}; padding:1px 5px; border-radius:4px; margin-left:4px;">({sign}{diff:.2f}{unit} • {sign}{pct:.1f}%)</span>'
    except (ValueError, TypeError):
        return ""


def get_roster_shift_timings(db=None) -> dict:
    """Dynamically extract shift timings from active roster instructions in database."""
    timings = {
        "Morning": "08:30 - 14:30",
        "Evening": "14:30 - 20:30",
        "Night": "20:30 - 08:30 [Next day]",
        "General": "09:30 - 17:30",
    }
    try:
        if db is None:
            db = MongoService()
        doc = db.db["roster_master_collection"].find_one(
            {"instructions": {"$exists": True, "$ne": ""}},
            {"instructions": 1},
            sort=[("startDate", -1), ("_id", -1)]
        )
        instructions = (doc or {}).get("instructions") or DEFAULT_INSTRUCTIONS
        
        m_m = re.search(r"Morning Shift\s*\(([^)]+)\)", instructions, re.IGNORECASE)
        m_e = re.search(r"Evening Shift\s*\(([^)]+)\)", instructions, re.IGNORECASE)
        m_n = re.search(r"Night Shift\s*\(([^)]+)\)", instructions, re.IGNORECASE)
        
        def clean_timing(text):
            if not text:
                return ""
            t = text.replace("hrs", "").replace("hours", "").strip()
            t = re.sub(r"(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})", r"\1 - \2", t)
            return t

        if m_m:
            timings["Morning"] = clean_timing(m_m.group(1))
        if m_e:
            timings["Evening"] = clean_timing(m_e.group(1))
        if m_n:
            timings["Night"] = clean_timing(m_n.group(1))
    except Exception as e:
        print(f"Error extracting shift timings from database: {e}")
    return timings


async def build_mobile_briefing_data(date_str: str = None) -> dict:
    """Consolidate Crew duties (Next 4 days) and all PSP datasets for mobile HTML briefing."""
    db = MongoService()
    
    # 1. Determine operational date
    if not date_str:
        latest_doc = db.psp_collection.find_one(
            {"pspstateloaddetailsER": {"$exists": True, "$ne": []}},
            {"date": 1},
            sort=[("date", -1)]
        )
        target_date = latest_doc["date"] if latest_doc else date.today().strftime("%Y-%m-%d")
    else:
        target_date = date_str

    target_dt = datetime.strptime(target_date, "%Y-%m-%d")
    yesterday_dt = target_dt - timedelta(days=1)
    yesterday_str = yesterday_dt.strftime("%Y-%m-%d")
    
    # Dates for next 4 days
    date_list = [(target_dt + timedelta(days=i)).strftime("%Y-%m-%d") for i in range(4)]
    shift_timings = get_roster_shift_timings(db)
    
    # 2. Fetch Crew Duties for the Next 4 Days via authoritative special roster matrix
    crew_days_data = []
    try:
        matrix_res = get_special_roster_matrix(
            startDate=date_list[0],
            endDate=date_list[-1],
            user={"employeeId": "50041", "role": "admin"}
        )
        grid = matrix_res.get("grid") or {}

        for d in date_list:
            dt_obj = datetime.strptime(d, "%Y-%m-%d")
            day_label = dt_obj.strftime("%a, %d %b %Y")

            shifts_map = {
                "Morning": {"sic": [], "engineers": []},
                "Evening": {"sic": [], "engineers": []},
                "Night": {"sic": [], "engineers": []},
                "General": {"sic": [], "engineers": []},
            }
            leaves = []

            day_grid = grid.get(d) or {}
            day_leaves = day_grid.get("Leave") or []

            # 1. Process all Leaves for this day
            for l in day_leaves:
                emp_name = str(l.get("name") or "Staff")
                emp_id = str(l.get("employeeId") or "")
                designation = str(l.get("designation") or "")
                group_name = str(l.get("groupName") or "")
                leave_type = str(l.get("leaveType") or "LEAVE").upper()
                is_sic = bool(l.get("isSIC") or l.get("isSicPlaceVacant"))

                # Replacement info
                rep_obj = l.get("replacement") or l.get("actingSIC")
                rep_name = ""
                if isinstance(rep_obj, dict):
                    rep_name = str(rep_obj.get("name") or "")
                elif isinstance(rep_obj, str):
                    rep_name = str(rep_obj).strip()

                rep_required = bool(l.get("replacementRequired") or l.get("replacementMarked"))
                has_flashing_r = bool(rep_required and not rep_name)

                leave_item = {
                    "name": emp_name,
                    "employeeId": emp_id,
                    "leave_type": leave_type,
                    "group": group_name,
                    "designation": designation,
                    "is_sic": is_sic,
                    "replacement_name": rep_name,
                    "replacement_required": rep_required,
                    "flashing_r": has_flashing_r,
                }
                leaves.append(leave_item)

                # If this employee on leave originally had an operational shift duty,
                # also register them in that shift as on_leave so the shift view shows their struck-through status
                assigned_shift = str(l.get("assignedDuty") or "").capitalize()
                if assigned_shift in shifts_map:
                    leave_person_info = {
                        "name": emp_name,
                        "employeeId": emp_id,
                        "designation": designation,
                        "group": group_name,
                        "is_sic": is_sic,
                        "acting_sic": False,
                        "on_leave": True,
                        "leave_type": leave_type,
                        "replacement_name": rep_name,
                        "replacement_required": rep_required,
                        "flashing_r": has_flashing_r,
                        "is_replacement_duty": False,
                    }
                    if is_sic:
                        shifts_map[assigned_shift]["sic"].append(leave_person_info)
                    else:
                        shifts_map[assigned_shift]["engineers"].append(leave_person_info)

            # 2. Process active working staff for each shift (Morning, Evening, Night, General)
            for s_key in ["Morning", "Evening", "Night", "General"]:
                staff_list = day_grid.get(s_key) or []
                for p in staff_list:
                    if p.get("onLeave"):
                        continue
                    p_name = str(p.get("name") or "Staff")
                    p_id = str(p.get("employeeId") or "")
                    p_desig = str(p.get("designation") or "")
                    p_group = str(p.get("groupName") or "")
                    is_acting_sic = bool(p.get("isActingSIC"))
                    is_sic = bool(p.get("isSIC"))
                    is_rep = bool(p.get("replacementDuty") or p.get("additionalManpower"))

                    person_info = {
                        "name": p_name,
                        "employeeId": p_id,
                        "designation": p_desig,
                        "group": p_group,
                        "is_sic": bool(is_sic or is_acting_sic),
                        "acting_sic": is_acting_sic,
                        "on_leave": False,
                        "leave_type": None,
                        "replacement_name": "",
                        "replacement_required": False,
                        "flashing_r": False,
                        "is_replacement_duty": is_rep,
                    }
                    if is_acting_sic or is_sic:
                        shifts_map[s_key]["sic"].append(person_info)
                    else:
                        shifts_map[s_key]["engineers"].append(person_info)

            crew_days_data.append({
                "date": d,
                "day_label": day_label,
                "shifts": shifts_map,
                "leaves": leaves,
            })
    except Exception as e:
        print(f"Error gathering crew data for mobile briefing: {e}")

    # 3. Fetch PSP Report Checking (Energy & Demand Comparison Tables)
    psp_energy_rows = []
    psp_demand_rows = []
    psp_mismatches = {}
    try:
        report_check = await get_psp_report_checking(date_str=target_date, include_curve=False)
        psp_mismatches = collect_psp_cross_check_mismatches(db, target_date, report_check=report_check)
        tables = report_check.get("tables", [])
        for t in tables:
            if t.get("key") == "energy":
                psp_energy_rows = t.get("rows", [])
            elif t.get("key") in {"demand_check", "demand"}:
                psp_demand_rows = t.get("rows", [])
    except Exception as e:
        print(f"Error gathering PSP report checking data: {e}")

    # 4. Fetch State Generation Sources & Regional Energy Composition
    gen_sources_data = {"states": [], "composition": [], "totals": {}}
    try:
        gen_sources = await get_state_generation_sources(date_str=target_date)
        if gen_sources.get("success") and gen_sources.get("has_data"):
            gen_sources_data = {
                "states": gen_sources.get("states", []),
                "composition": gen_sources.get("composition", []),
                "totals": gen_sources.get("totals", {}),
            }
    except Exception as e:
        print(f"Error gathering state generation sources: {e}")

    # 5. Fetch State-Wise Demand & Energy Comparison vs All-Time Highest Records
    power_position_rows = []
    try:
        pos_data = await get_power_position(date_str=target_date)
        if pos_data.get("success"):
            power_position_rows = pos_data.get("rows", [])
    except Exception as e:
        print(f"Error gathering power position data: {e}")

    # 6. Fetch Yesterday All India Demand Contribution & NLDC Regional Demand
    nldc_summary = {}
    all_india_contribution = {}
    try:
        # Search NLDC demand for yesterday (or latest)
        nldc_doc = db.nldc_psp_demand_collection.find_one(
            {"date": yesterday_str},
            {"_id": 0, "date": 1, "regions": 1}
        )
        if not nldc_doc:
            nldc_doc = db.nldc_psp_demand_collection.find_one(
                {"regions.ALL INDIA": {"$exists": True}},
                {"_id": 0, "date": 1, "regions": 1},
                sort=[("date", -1)]
            )
        
        if nldc_doc:
            nldc_date = nldc_doc.get("date") or yesterday_str
            regions = nldc_doc.get("regions") or {}
            
            def parse_reg(r_key):
                r = regions.get(r_key) or {}
                return {
                    "max_demand_met": r.get("max_demand_met"),
                    "time": r.get("max_demand_met_time") or "",
                    "solar": r.get("max_demand_met_solar"),
                    "solar_time": r.get("max_demand_met_solar_time") or "",
                    "non_solar": r.get("max_demand_met_non_solar"),
                    "non_solar_time": r.get("max_demand_met_non_solar_time") or "",
                }

            all_india_reg = parse_reg("ALL INDIA")
            nldc_summary = {
                "date": nldc_date,
                "date_formatted": datetime.strptime(nldc_date, "%Y-%m-%d").strftime("%d %b %Y") if nldc_date else "",
                "all_india": all_india_reg,
                "nr": parse_reg("NR"),
                "wr": parse_reg("WR"),
                "sr": parse_reg("SR"),
                "er": parse_reg("ER"),
                "ner": parse_reg("NER"),
            }

            # Fetch 15-min generation mix if available
            fifteen_min_doc = db.db["India_15_Min_Demand"].find_one(
                {"date": nldc_date},
                {"_id": 0, "raw_rows": 1}
            )
            if not fifteen_min_doc:
                fifteen_min_doc = db.db["India_15_Min_Demand"].find_one(
                    {"raw_rows": {"$exists": True, "$ne": []}},
                    {"_id": 0, "date": 1, "raw_rows": 1},
                    sort=[("date", -1)]
                )
            
            if fifteen_min_doc and fifteen_min_doc.get("raw_rows"):
                raw_rows = fifteen_min_doc["raw_rows"]
                tot_gen = 0.0
                tot_solar = 0.0
                max_gen = 0.0
                max_gen_time = ""
                for r in raw_rows:
                    g = float(r.get("AI_GENERATION") or r.get("TOTAL_GENERATION") or 0.0)
                    s = float(r.get("AI_SOLAR") or r.get("SOLAR_GENERATION") or 0.0)
                    tot_gen += g
                    tot_solar += s
                    if g > max_gen:
                        max_gen = g
                        max_gen_time = r.get("TIMESTAMP") or r.get("timestamp") or ""

                count = len(raw_rows)
                avg_gen = tot_gen / count if count else 0.0
                avg_solar = tot_solar / count if count else 0.0
                solar_share = (tot_solar / tot_gen * 100) if tot_gen else 0.0

                all_india_contribution = {
                    "has_mix": True,
                    "max_generation": max_gen,
                    "max_generation_time": max_gen_time,
                    "avg_generation": avg_gen,
                    "avg_solar": avg_solar,
                    "solar_share": solar_share,
                    "non_solar_share": 100.0 - solar_share if tot_gen else 0.0,
                }
    except Exception as e:
        print(f"Error gathering NLDC / All India demand data: {e}")

    return {
        "date": target_date,
        "date_formatted": target_dt.strftime("%d %b %Y"),
        "day_of_week": target_dt.strftime("%A"),
        "yesterday_date": yesterday_str,
        "yesterday_formatted": yesterday_dt.strftime("%d %b %Y"),
        "shift_timings": shift_timings,
        "crew_days": crew_days_data,
        "psp_energy_rows": psp_energy_rows,
        "psp_demand_rows": psp_demand_rows,
        "psp_mismatches": psp_mismatches,
        "gen_sources": gen_sources_data,
        "power_position": power_position_rows,
        "nldc_summary": nldc_summary,
        "all_india_contribution": all_india_contribution,
    }


def _format_emp_badge(person: dict) -> str:
    """Format employee name with leave strikethrough, replacement highlight or flashing R warning."""
    name = person.get("name") or "Staff"
    acting_sic = person.get("acting_sic", False)
    is_sic = person.get("is_sic", False)
    on_leave = person.get("on_leave", False)
    ltype = person.get("leave_type") or "Leave"
    rep_name = person.get("replacement_name")
    flashing_r = person.get("flashing_r", False)
    is_rep_duty = person.get("is_replacement_duty", False)

    if on_leave:
        crossed_name = f'<s style="color:#94A3B8; text-decoration:line-through;">{name}</s> <span style="font-size:9.5px; color:#DC2626; font-weight:700;">({ltype})</span>'
        if rep_name:
            rep_badge = f'<span style="background:#FEF3C7; color:#92400E; font-size:10px; font-weight:700; padding:1px 5px; border-radius:4px; border:1px solid #FCD34D; margin-left:3px;">[Rep: {rep_name}]</span>'
            return f"{crossed_name} {rep_badge}"
        elif flashing_r:
            r_badge = f'<span style="background:#FEE2E2; color:#B91C1C; font-size:10px; font-weight:800; padding:1px 5px; border-radius:4px; border:1px solid #FCA5A5; margin-left:3px;">[⚠ Flashing R / Replacement Needed]</span>'
            return f"{crossed_name} {r_badge}"
        else:
            return crossed_name

    # Normal working staff
    extra = ""
    if acting_sic:
        extra = ' <span style="font-size:10px; color:#D97706; font-weight:800;">(Acting SIC)</span>'
    elif is_rep_duty:
        extra = ' <span style="background:#FEF3C7; color:#92400E; font-size:10px; font-weight:800; padding:1px 5px; border-radius:4px; border:1px solid #FCD34D; margin-left:3px;">[Rep]</span>'
    elif is_sic:
        extra = ' <span style="font-size:10px; color:#0057B7; font-weight:800;">(SIC)</span>'
    return f"{name}{extra}"


def generate_mobile_briefing_html(data: dict) -> str:
    """Generate clean, responsive, mobile-first HTML email document."""
    rep_date = data.get("date_formatted") or data.get("date") or ""
    day_name = data.get("day_of_week") or ""
    shift_timings = data.get("shift_timings") or {
        "Morning": "08:30 - 14:30",
        "Evening": "14:30 - 20:30",
        "Night": "20:30 - 08:30 [Next day]",
    }
    crew_days = data.get("crew_days") or []
    energy_rows = data.get("psp_energy_rows") or []
    demand_rows = data.get("psp_demand_rows") or []
    gen_sources = data.get("gen_sources") or {}
    power_pos = data.get("power_position") or []
    nldc_summary = data.get("nldc_summary") or {}
    all_india_contrib = data.get("all_india_contribution") or {}
    
    composition = gen_sources.get("composition") or []
    states_gen = gen_sources.get("states") or []
    totals_gen = gen_sources.get("totals") or {}

    SOURCE_COLORS = {
        "thermal": "#E28743",
        "hydro": "#2563EB",
        "wind": "#14B8A6",
        "solar": "#FBBF24",
        "small_hydro": "#60A5FA",
        "others": "#8B5CF6",
    }

    DAY_THEMES = [
        {"bg": "#F0FDF4", "border": "#86EFAC", "badge_bg": "#15803D", "text": "#14532D"},
        {"bg": "#FFF7ED", "border": "#FED7AA", "badge_bg": "#C2410C", "text": "#7C2D12"},
        {"bg": "#EFF6FF", "border": "#BFDBFE", "badge_bg": "#1D4ED8", "text": "#1E3A8A"},
        {"bg": "#FAF5FF", "border": "#E9D5FF", "badge_bg": "#7E22CE", "text": "#581C87"},
    ]

    html_parts = []

    # 1. Boilerplate & Mobile Responsive Meta
    html_parts.append(f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daily Power System & Crew Briefing - {rep_date}</title>
  <style>
    body {{
      margin: 0;
      padding: 0;
      background-color: #F1F5F9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #0F172A;
      -webkit-font-smoothing: antialiased;
    }}
    .mobile-container {{
      max-width: 480px;
      margin: 0 auto;
      background-color: #FFFFFF;
      min-height: 100vh;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    }}
    .card {{
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 14px;
      margin-bottom: 12px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);
    }}
    @media only screen and (max-width: 480px) {{
      .mobile-container {{
        width: 100% !important;
        box-shadow: none !important;
      }}
    }}
  </style>
</head>
<body>
<div class="mobile-container">

  <!-- HERO HEADER -->
  <div style="background: linear-gradient(135deg, #0A192F 0%, #004DA8 60%, #0077D4 100%); padding: 22px 18px 18px; color: #FFFFFF; border-radius: 0 0 24px 24px; box-shadow: 0 6px 16px rgba(0,77,168,0.25);">
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
      <div style="font-size: 11px; font-weight: 900; letter-spacing: 1.2px; color: #93C5FD; text-transform: uppercase;">
        ⚡ COMPASS • GRID-INDIA
      </div>
      <span style="background: rgba(255,255,255,0.18); font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; color: #FFFFFF;">
        Mobile Edition
      </span>
    </div>
    <div style="font-size: 20px; font-weight: 900; line-height: 1.2; margin-bottom: 4px;">
      Daily Power System & Crew Briefing
    </div>
    <div style="font-size: 12.5px; color: #E2E8F0; display:flex; align-items:center; gap: 6px;">
      <span>📅 <b>{day_name}, {rep_date}</b></span>
      <span>•</span>
      <span>Eastern Regional Grid</span>
    </div>
  </div>

  <div style="padding: 16px 14px;">
""")

    # ─────────────────────────────────────────────────────────────
    html_parts.append(render_psp_mismatches_html(data.get("psp_mismatches")))
    # PART 1: CREW MANAGEMENT - DUTY OF NEXT 4 DAYS (IMAGE 2 STYLE)
    # Dynamic shift timings, leave strikethrough, replacement & flashing R
    # ─────────────────────────────────────────────────────────────
    html_parts.append("""
    <!-- SECTION 1: CREW ROSTER (NEXT 4 DAYS) -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 10px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>👥</span> Crew Duty Schedule (Next 4 Days)
        </div>
        <span style="font-size: 11px; font-weight: 700; color: #64748B;">M / E / N + Leaves</span>
      </div>
    """)

    for idx, day_info in enumerate(crew_days[:4]):
        theme = DAY_THEMES[idx % len(DAY_THEMES)]
        shifts = day_info.get("shifts") or {}
        leaves = day_info.get("leaves") or []
        
        html_parts.append(f"""
      <!-- Day Card: {day_info['day_label']} -->
      <div style="background:{theme['bg']}; border:1.5px solid {theme['border']}; border-radius: 16px; padding: 12px 14px; margin-bottom: 10px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 8px; border-bottom: 1px dashed {theme['border']}; padding-bottom: 6px;">
          <div style="font-size: 13.5px; font-weight: 900; color:{theme['text']};">
            📅 {day_info['day_label']}
          </div>
          <span style="background:{theme['badge_bg']}; color:#FFFFFF; font-size:10px; font-weight:800; padding:2px 8px; border-radius:999px;">
            {'Today' if idx == 0 else f'Day +{idx}'}
          </span>
        </div>

        <!-- Shift details -->
        <div style="display:flex; flex-direction:column; gap: 6px; font-size: 12px;">
        """)

        shift_configs = [
            ("Morning", "🌅", shift_timings.get("Morning", "08:30 - 14:30"), "#0284C7"),
            ("Evening", "☀️", shift_timings.get("Evening", "14:30 - 20:30"), "#D97706"),
            ("Night", "🌙", shift_timings.get("Night", "20:30 - 08:30 [Next day]"), "#4F46E5"),
        ]

        for s_name, s_icon, s_time, s_color in shift_configs:
            s_data = shifts.get(s_name) or {}
            sic_list = s_data.get("sic") or []
            eng_list = s_data.get("engineers") or []

            sic_label = ", ".join([_format_emp_badge(p) for p in sic_list]) or "<i>Vacant</i>"
            eng_label = ", ".join([_format_emp_badge(p) for p in eng_list]) or "-"

            html_parts.append(f"""
          <div style="background:#FFFFFF; border-radius:10px; padding:7px 9px; border:1px solid rgba(0,0,0,0.05);">
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:3px;">
              <span style="font-weight:800; color:{s_color}; font-size:11.5px;">
                {s_icon} {s_name} <span style="font-weight:600; font-size:10px; color:#64748B;">({s_time})</span>
              </span>
              <span style="font-size:11px; color:#0F172A; text-align:right;">{sic_label}</span>
            </div>
            <div style="font-size:11px; color:#475569; padding-left: 2px;">
              Staff: {eng_label}
            </div>
          </div>
            """)

        # Personnel on Leave on this day
        if leaves:
            leave_chips = []
            for l in leaves:
                name_crossed = f'<s style="text-decoration:line-through;">{l["name"]}</s>'
                ltype = l["leave_type"]
                if l.get("replacement_name"):
                    rep_str = f' → <span style="color:#92400E; font-weight:800;">[Rep: {l["replacement_name"]}]</span>'
                    bg_col = "#FEF3C7"
                    brd_col = "#FCD34D"
                    txt_col = "#78350F"
                elif l.get("flashing_r"):
                    rep_str = ' → <span style="color:#B91C1C; font-weight:900;">[⚠ R Flashing / Replacement Needed]</span>'
                    bg_col = "#FEE2E2"
                    brd_col = "#FCA5A5"
                    txt_col = "#991B1B"
                else:
                    rep_str = ""
                    bg_col = "#FEE2E2"
                    brd_col = "#FCA5A5"
                    txt_col = "#B91C1C"

                leave_chips.append(
                    f'<div style="background:{bg_col}; color:{txt_col}; border:1px solid {brd_col}; font-size:10.5px; font-weight:700; padding:3px 7px; border-radius:6px; margin:2px 0;">'
                    f'🌴 {name_crossed} ({ltype}){rep_str}'
                    f'</div>'
                )

            html_parts.append(f"""
          <div style="margin-top: 4px; padding-top: 5px; border-top: 1px dotted {theme['border']};">
            <div style="font-size:10.5px; font-weight:800; color:#B91C1C; margin-bottom:2px;">
              LEAVE STATUS & REPLACEMENTS:
            </div>
            <div>{" ".join(leave_chips)}</div>
          </div>
            """)

        html_parts.append("""
        </div>
      </div>
        """)

    html_parts.append("</div>")

    # ─────────────────────────────────────────────────────────────
    # PART 2: ALL INDIA DEMAND CONTRIBUTION & NLDC REGION MAXIMUM DEMAND (YESTERDAY)
    # Compact tiles & Regional comparison table
    # ─────────────────────────────────────────────────────────────
    if nldc_summary:
        y_label = nldc_summary.get("date_formatted") or data.get("yesterday_formatted") or "Yesterday"
        ai = nldc_summary.get("all_india") or {}
        
        html_parts.append(f"""
    <!-- SECTION 2: ALL INDIA DEMAND CONTRIBUTION & NLDC REGIONAL DEMAND -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>🌐</span> All India Demand & NLDC Regions
        </div>
        <span style="font-size: 10.5px; font-weight: 800; color: #0057B7; background:#E0F2FE; padding:2px 7px; border-radius:999px;">
          Yesterday: {y_label}
        </span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 10px;">
        Yesterday peak demand met across India and all 5 electrical regions from NLDC.
      </div>

      <!-- All India Highlight Card -->
      <div style="background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%); border:1.5px solid #86EFAC; border-radius:14px; padding:12px; margin-bottom:10px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 4px;">
          <span style="font-size:13px; font-weight:900; color:#14532D; text-transform:uppercase;">
            🇮🇳 All India Demand Contribution
          </span>
          <span style="font-size:11px; font-weight:800; color:#15803D;">
            {ai.get('time') or 'Peak'}
          </span>
        </div>
        <div style="display:flex; align-items:baseline; gap:6px; margin-bottom:6px;">
          <span style="font-size:26px; font-weight:950; color:#15803D; letter-spacing:-0.5px;">
            {_format_num(ai.get('max_demand_met'), 0)}
          </span>
          <span style="font-size:13px; font-weight:800; color:#166534;">MW (Peak Demand Met)</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px; font-size:11px;">
          <div style="background:rgba(255,255,255,0.7); border:1px solid #BBF7D0; border-radius:8px; padding:5px 7px;">
            <div style="color:#166534; font-size:9.5px; font-weight:700;">☀️ Solar Period Peak</div>
            <div style="font-weight:900; font-size:12px; color:#0F172A;">{_format_num(ai.get('solar'), 0)} MW</div>
            <div style="color:#64748B; font-size:9px;">at {ai.get('solar_time') or '-'}</div>
          </div>
          <div style="background:rgba(255,255,255,0.7); border:1px solid #BBF7D0; border-radius:8px; padding:5px 7px;">
            <div style="color:#166534; font-size:9.5px; font-weight:700;">🌙 Non-Solar Period Peak</div>
            <div style="font-weight:900; font-size:12px; color:#0F172A;">{_format_num(ai.get('non_solar'), 0)} MW</div>
            <div style="color:#64748B; font-size:9px;">at {ai.get('non_solar_time') or '-'}</div>
          </div>
        </div>
        """)

        if all_india_contrib.get("has_mix"):
            s_sh = all_india_contrib.get("solar_share", 0.0)
            ns_sh = all_india_contrib.get("non_solar_share", 0.0)
            html_parts.append(f"""
        <!-- Generation Mix Progress Bar -->
        <div style="margin-top:8px; padding-top:6px; border-top:1px dashed #86EFAC;">
          <div style="display:flex; justify-content:space-between; font-size:10.5px; font-weight:700; color:#166534; margin-bottom:3px;">
            <span>Generation Mix: Solar {s_sh:.1f}%</span>
            <span>Non-Solar {ns_sh:.1f}%</span>
          </div>
          <div style="width:100%; height:8px; background:#CBD5E1; border-radius:4px; overflow:hidden; display:flex;">
            <div style="width:{s_sh:.1f}%; background:#FBBF24; height:100%;"></div>
            <div style="width:{ns_sh:.1f}%; background:#2563EB; height:100%;"></div>
          </div>
        </div>
            """)

        html_parts.append("""
      </div>

      <!-- NLDC 5 Regional Maximum Demand Met Grid -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
        """)

        reg_configs = [
            ("Northern (NR)", nldc_summary.get("nr") or {}, "#0284C7"),
            ("Western (WR)", nldc_summary.get("wr") or {}, "#D97706"),
            ("Southern (SR)", nldc_summary.get("sr") or {}, "#7C3AED"),
            ("Eastern (ER)", nldc_summary.get("er") or {}, "#15803D"),
            ("North Eastern (NER)", nldc_summary.get("ner") or {}, "#0D9488"),
        ]

        for reg_title, reg_data, border_c in reg_configs:
            reg_val = reg_data.get("max_demand_met")
            reg_time = reg_data.get("time") or "-"
            html_parts.append(f"""
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-left:3.5px solid {border_c}; border-radius:10px; padding:6px 8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:11px; font-weight:800; color:#0F172A;">{reg_title}</span>
            <span style="font-size:9.5px; color:#64748B;">{reg_time}</span>
          </div>
          <div style="font-size:14px; font-weight:950; color:{border_c}; margin-top:1px;">
            {_format_num(reg_val, 0)} <span style="font-size:9.5px; font-weight:700; color:#64748B;">MW</span>
          </div>
        </div>
            """)

        html_parts.append("""
      </div>
    </div>
        """)

    # ─────────────────────────────────────────────────────────────
    # PART 3: PSP DATA PART - REPORT CHECKING
    # i. Energy Consumption Comparison (MU) (Image 1 Style)
    # ii. Demand Met (Maximum Demand - MW) (Image 1 Style)
    # ─────────────────────────────────────────────────────────────
    html_parts.append(f"""
    <!-- SECTION 3: PSP ENERGY CONSUMPTION COMPARISON -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>⚡</span> Energy Consumption Comparison (MU)
        </div>
        <span style="font-size: 10.5px; font-weight: 800; color: #0057B7; background:#E0F2FE; padding:2px 7px; border-radius:999px;">
          Report Checking
        </span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 10px;">
        Large primary figure shows <b>Operational Day ({rep_date})</b>, with brackets displaying change vs Yesterday, 7-Day Avg, and Last Year.
      </div>
    """)

    # Render Energy comparison tiles (Image 1 style)
    for row in energy_rows:
        state_name = row.get("state") or row.get("constituent") or "Constituent"
        op_day = row.get("operational_day")
        yesterday = row.get("yesterday")
        avg7 = row.get("average_last_7_days")
        last_year = row.get("same_day_last_year")

        is_er = (state_name.upper() == "ER")
        card_bg = "#F8FAFC" if not is_er else "#F0FDF4"
        border_color = "#CBD5E1" if not is_er else "#86EFAC"

        html_parts.append(f"""
      <!-- Energy Tile for {state_name} -->
      <div style="background:{card_bg}; border:1.5px solid {border_color}; border-radius: 16px; padding: 12px 14px; margin-bottom: 8px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 2px;">
          <div style="font-size: 14px; font-weight: 900; color:{'#15803D' if is_er else '#0F172A'};">
            {state_name}
          </div>
          <span style="font-size: 10px; font-weight: 800; color: #64748B; text-transform:uppercase;">
            Daily Energy
          </span>
        </div>

        <!-- Big Primary Number -->
        <div style="display:flex; align-items:baseline; gap: 6px; margin-bottom: 6px;">
          <span style="font-size: 25px; font-weight: 950; color:{'#15803D' if is_er else '#004DA8'}; letter-spacing:-0.5px;">
            {_format_num(op_day, 2)}
          </span>
          <span style="font-size: 13px; font-weight: 800; color: #64748B;">MU</span>
        </div>

        <!-- 3 Comparison Metric Chips (Side-by-Side Table for Email Clients) -->
        <table style="width:100%; border-collapse:separate; border-spacing:4px; table-layout:fixed; margin:4px 0 0 0; padding:0;">
          <tr>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">Yesterday</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(yesterday, 1)}</div>
              {_diff_badge(op_day, yesterday)}
            </td>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">7-Day Avg</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(avg7, 1)}</div>
              {_diff_badge(op_day, avg7)}
            </td>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">Last Year</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(last_year, 1)}</div>
              {_diff_badge(op_day, last_year)}
            </td>
          </tr>
        </table>
      </div>
        """)

    html_parts.append("</div>")

    # ─────────────────────────────────────────────────────────────
    # PART 3: ii. DEMAND MET (MAXIMUM DEMAND - MW) COMPARISON TILES
    # ─────────────────────────────────────────────────────────────
    if demand_rows:
        html_parts.append(f"""
    <!-- SECTION 4: PSP DEMAND MET (MAXIMUM DEMAND - MW) -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>📈</span> Demand Met Comparison (MW)
        </div>
        <span style="font-size: 10.5px; font-weight: 800; color: #0284C7; background:#E0F2FE; padding:2px 7px; border-radius:999px;">
          Maximum Demand
        </span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 10px;">
        Constituent peak demand met on <b>{rep_date}</b> with difference vs Yesterday, 7-Day Avg, and Last Year.
      </div>
    """)

        for row in demand_rows:
            state_name = row.get("state") or "Constituent"
            op_d = row.get("max_demand_operational")
            time_d = row.get("max_demand_time") or ""
            yest_d = row.get("max_demand_yesterday")
            avg7_d = row.get("max_demand_average_last_7_days")
            ly_d = row.get("max_demand_same_day_last_year")

            is_er = (state_name.upper() == "ER")
            card_bg = "#F8FAFC" if not is_er else "#F0FDF4"
            border_color = "#CBD5E1" if not is_er else "#86EFAC"

            time_badge = f'<span style="font-size:10px; color:#64748B; font-weight:700;">({time_d} hrs)</span>' if time_d else ""

            html_parts.append(f"""
      <!-- Demand Tile for {state_name} -->
      <div style="background:{card_bg}; border:1.5px solid {border_color}; border-radius: 16px; padding: 12px 14px; margin-bottom: 8px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 2px;">
          <div style="font-size: 14px; font-weight: 900; color:{'#15803D' if is_er else '#0F172A'};">
            {state_name}
          </div>
          <span style="font-size: 10px; font-weight: 800; color: #0284C7; text-transform:uppercase;">
            Peak Demand Met
          </span>
        </div>

        <!-- Big Primary Number -->
        <div style="display:flex; align-items:baseline; gap: 6px; margin-bottom: 6px;">
          <span style="font-size: 25px; font-weight: 950; color:{'#15803D' if is_er else '#0284C7'}; letter-spacing:-0.5px;">
            {_format_num(op_d, 0)}
          </span>
          <span style="font-size: 13px; font-weight: 800; color: #64748B;">MW</span>
          {time_badge}
        </div>

        <!-- 3 Comparison Metric Chips (Side-by-Side Table for Email Clients) -->
        <table style="width:100%; border-collapse:separate; border-spacing:4px; table-layout:fixed; margin:4px 0 0 0; padding:0;">
          <tr>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">Yesterday</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(yest_d, 0)}</div>
              {_diff_badge(op_d, yest_d, unit=" MW")}
            </td>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">7-Day Avg</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(avg7_d, 0)}</div>
              {_diff_badge(op_d, avg7_d, unit=" MW")}
            </td>
            <td style="width:33.33%; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:4px 2px; text-align:center; vertical-align:middle; box-sizing:border-box;">
              <div style="color:#64748B; font-size:8px; font-weight:700; text-transform:uppercase; line-height:1.1; margin-bottom:1px;">Last Year</div>
              <div style="font-weight:900; font-size:12px; color:#0F172A; line-height:1.1; margin-bottom:1px;">{_format_num(ly_d, 0)}</div>
              {_diff_badge(op_d, ly_d, unit=" MW")}
            </td>
          </tr>
        </table>
      </div>
        """)
        html_parts.append("</div>")

    # ─────────────────────────────────────────────────────────────
    # PART 4: REGIONAL ENERGY COMPOSITION (BY MAGNITUDE)
    # ─────────────────────────────────────────────────────────────
    html_parts.append(f"""
    <!-- SECTION 5: REGIONAL ENERGY COMPOSITION -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>🌱</span> Regional Energy Composition
        </div>
        <span style="font-size: 11px; font-weight: 800; color:#15803D;">
          Total: {_format_num(totals_gen.get('generation_total'), 1)} MU
        </span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 10px;">
        Regional source contribution sorted by magnitude on {rep_date}.
      </div>

      <!-- Visual Stacked Bar -->
      <div style="width:100%; height:20px; border-radius:10px; overflow:hidden; display:flex; background:#E2E8F0; margin-bottom:12px; box-shadow:inset 0 1px 3px rgba(0,0,0,0.1);">
    """)

    for item in composition:
        pct = float(item.get("percent") or 0.0)
        c_key = item.get("key") or "others"
        color = SOURCE_COLORS.get(c_key, "#64748B")
        if pct > 0:
            html_parts.append(f'<div style="width:{pct}%; background:{color}; height:100%;" title="{item.get("name")}: {pct:.1f}%"></div>')

    html_parts.append("""
      </div>

      <!-- Ranked magnitude source chips -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 8px;">
    """)

    for item in composition:
        s_name = item.get("name") or "Source"
        val = item.get("abs_value")
        pct = item.get("percent") or 0.0
        c_key = item.get("key") or "others"
        color = SOURCE_COLORS.get(c_key, "#64748B")

        html_parts.append(f"""
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding: 8px 10px; display:flex; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap: 6px;">
            <span style="width:10px; height:10px; border-radius:50%; background:{color}; display:inline-block; flex-shrink:0;"></span>
            <span style="font-size:12px; font-weight:800; color:#0F172A;">{s_name}</span>
          </div>
          <div style="text-align:right;">
            <div style="font-size:12px; font-weight:900; color:#004DA8;">{_format_num(val, 1)} <span style="font-size:9.5px; color:#64748B;">MU</span></div>
            <div style="font-size:10px; font-weight:700; color:#15803D;">{pct:.1f}%</div>
          </div>
        </div>
        """)

    html_parts.append("""
      </div>
    </div>
    """)

    # ─────────────────────────────────────────────────────────────
    # PART 5: STATE WISE GENERATION SOURCE MIX, DRAWAL & UI
    # ─────────────────────────────────────────────────────────────
    html_parts.append(f"""
    <!-- SECTION 6: STATE-WISE GENERATION SOURCES -->
    <div style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>🏛️</span> State Wise Generation & Drawal
        </div>
        <span style="font-size: 11px; font-weight: 700; color: #64748B;">Source Mix • UI</span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 10px;">
        State load details source mix, drawal schedule and UI for {rep_date}.
      </div>
    """)

    for s in states_gen:
        s_name = s.get("state") or "State"
        gen_tot = s.get("generation_total")
        sch = s.get("drawing_schedule")
        ui_val = s.get("ui")
        ui_num = float(ui_val or 0.0)
        ui_color = "#15803D" if ui_num >= 0 else "#DC2626"
        ui_bg = "#DCFCE7" if ui_num >= 0 else "#FEE2E2"

        breakdown_items = []
        for sk in ["thermal", "hydro", "wind", "solar", "small_hydro", "others"]:
            v = float(s.get(sk) or 0.0)
            if v != 0:
                s_lbl = sk.replace("_", " ").title()
                breakdown_items.append(f'<span style="color:{SOURCE_COLORS.get(sk, "#64748B")}; font-weight:700;">{s_lbl}: {v:.1f}</span>')

        breakdown_str = " • ".join(breakdown_items) if breakdown_items else "No internal state gen"

        html_parts.append(f"""
      <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:14px; padding: 11px 13px; margin-bottom: 8px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 4px;">
          <span style="font-size:13.5px; font-weight:900; color:#0F172A;">{s_name}</span>
          <span style="font-size:13px; font-weight:900; color:#15803D;">Gen: {_format_num(gen_tot, 2)} MU</span>
        </div>

        <div style="font-size:11px; color:#475569; margin-bottom: 6px;">
          {breakdown_str}
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; padding-top: 6px; border-top: 1px dotted #E2E8F0; font-size:11.5px;">
          <span style="background:#F1F5F9; color:#334155; font-weight:700; padding:2px 8px; border-radius:6px;">
            Schedule: <b>{_format_num(sch, 2)} MU</b>
          </span>
          <span style="background:{ui_bg}; color:{ui_color}; font-weight:800; padding:2px 8px; border-radius:6px;">
            UI / Dev: <b>{_format_num(ui_val, 2)} MU</b>
          </span>
        </div>
      </div>
        """)

    html_parts.append("</div>")

    # ─────────────────────────────────────────────────────────────
    # PART 6: STATE-WISE DEMAND & ENERGY COMPARISON (HIGHEST RECORD)
    # ─────────────────────────────────────────────────────────────
    html_parts.append(f"""
    <!-- SECTION 7: YESTERDAY VS HIGHEST RECORD COMPARISON -->
    <div style="margin-bottom: 24px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 6px;">
        <div style="font-size: 15px; font-weight: 900; color: #0F172A; display:flex; align-items:center; gap: 6px;">
          <span>📈</span> Yesterday vs All-Time Highest Record
        </div>
        <span style="font-size: 11px; font-weight: 700; color: #64748B;">Same-Line Plot</span>
      </div>
      <div style="font-size: 11.5px; color:#64748B; margin-bottom: 12px;">
        Progress fill shows Yesterday's figure vs 100% full bar representing the All-Time Record.
      </div>
    """)

    for r in power_pos:
        c_name = r.get("constituent") or "Constituent"
        
        # Demand (MW)
        daily_d = float(r.get("daily_demand") or 0.0)
        high_d = float(r.get("all_time_demand") or 0.0)
        pct_d = min(100.0, (daily_d / high_d * 100)) if high_d > 0 else 0.0
        
        # Energy (MU)
        daily_e = float(r.get("daily_energy") or 0.0)
        high_e = float(r.get("all_time_energy") or 0.0)
        pct_e = min(100.0, (daily_e / high_e * 100)) if high_e > 0 else 0.0

        html_parts.append(f"""
      <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:14px; padding: 12px; margin-bottom: 10px;">
        <div style="font-size: 13.5px; font-weight: 900; color: #0F172A; margin-bottom: 8px;">
          {c_name}
        </div>

        <!-- Demand Bar -->
        <div style="margin-bottom: 8px;">
          <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom: 3px;">
            <span style="font-weight:700; color:#0369A1;">Peak Demand (MW)</span>
            <span style="font-weight:800; color:#0F172A;">
              {_format_num(daily_d, 0)} / {_format_num(high_d, 0)} MW <span style="color:#0284C7; font-weight:900;">({pct_d:.1f}%)</span>
            </span>
          </div>
          <div style="width:100%; height:12px; background:#E2E8F0; border-radius:6px; overflow:hidden;">
            <div style="width:{pct_d:.1f}%; height:100%; background:linear-gradient(90deg, #38BDF8 0%, #0284C7 100%); border-radius:6px;"></div>
          </div>
        </div>

        <!-- Energy Bar -->
        <div>
          <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom: 3px;">
            <span style="font-weight:700; color:#15803D;">Energy Met (MU)</span>
            <span style="font-weight:800; color:#0F172A;">
              {_format_num(daily_e, 2)} / {_format_num(high_e, 2)} MU <span style="color:#15803D; font-weight:900;">({pct_e:.1f}%)</span>
            </span>
          </div>
          <div style="width:100%; height:12px; background:#E2E8F0; border-radius:6px; overflow:hidden;">
            <div style="width:{pct_e:.1f}%; height:100%; background:linear-gradient(90deg, #4ADE80 0%, #16A34A 100%); border-radius:6px;"></div>
          </div>
        </div>
      </div>
        """)

    html_parts.append("""
    </div>

    <!-- FOOTER -->
    <div style="margin-top: 24px; padding: 14px 10px; border-top: 1px solid #E2E8F0; text-align:center; font-size: 11px; color: #94A3B8;">
      <div>COMPASS • Eastern Regional Load Despatch Centre (ERLDC)</div>
      <div style="margin-top: 3px;">This mobile briefing is automatically compiled from live operational data.</div>
      <div style="margin-top: 6px;">Manage recipients in <b>Admin &gt; Mail Settings</b>.</div>
    </div>

  </div> <!-- /padding -->
</div> <!-- /mobile-container -->
</body>
</html>
    """)

    return "".join(html_parts)
