import { useEffect, useMemo, useState } from "react";
import ReactECharts from "echarts-for-react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { ChevronDown, Download, FileSpreadsheet, FileText } from "lucide-react";
import API from "../../../services/api";

const CRMS_COLORS = {
  alert: "#FACC15",
  emergency: "#F97316",
  "extreme emergency": "#EF4444",
  "non-compliance": "#2563EB",
};

const CRMS_SYMBOL =
  "path://M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z";

const crmsCategory = (m) => {
  const raw = Array.isArray(m?.category) ? m.category[0] : m?.category;
  return String(raw || m?.violation_type || "CRMS Message").trim();
};

const crmsColor = (m) => CRMS_COLORS[crmsCategory(m).toLowerCase()] || "#2563EB";

const formatDateDDMMYY = (iso) => {
  const m = String(iso || "").match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}-${m[2]}-${m[1].slice(2)}` : String(iso || "");
};

const formatTimeHHMM = (iso) => {
  const m = String(iso || "").match(/[T\s](\d{2}:\d{2})/);
  return m ? m[1] : String(iso || "").slice(0, 5);
};

const formatDateTimeDDMMYYHHMM = (iso) => {
  const s = String(iso || "").trim();
  if (!s) return "";
  const d = formatDateDDMMYY(s);
  const t = formatTimeHHMM(s);
  return t && t !== d ? `${d} ${t}` : d;
};

const isSingleDaySeries = (timestamps) => {
  if (!timestamps?.length) return true;
  const first = String(timestamps[0] || "").slice(0, 10);
  const last = String(timestamps[timestamps.length - 1] || "").slice(0, 10);
  return first === last;
};

function formatCrmsTooltip(m) {
  let html = `<div style="min-width:220px;font-size:12px;line-height:1.45"><div style="font-weight:900;color:${crmsColor(m)};margin-bottom:4px">CRMS: ${crmsCategory(m)}</div>`;
  const issued = m.timestamp || m.message_date || "";
  if (issued) html += `<div><span style="color:#64748B">Time:</span> <strong>${formatDateTimeDDMMYYHHMM(issued)}</strong></div>`;
  if (m.message_no) html += `<div><span style="color:#64748B">Msg No:</span> <strong>${m.message_no}</strong></div>`;
  if (m.remarks) html += `<div style="margin-top:3px;color:#334155">${m.remarks}</div>`;
  html += `</div>`;
  return html;
}

const buildCrmsPoints = (messages, timestamps, refSeries) => {
  const pts = [];
  (messages || []).forEach((m, idx) => {
    const mTs = String(m.timestamp || m.message_date || "").replace(" ", "T").slice(0, 16);
    const tIdx = timestamps.indexOf(mTs);
    if (tIdx >= 0) {
      const yVal = (refSeries[tIdx] ?? 0) + ((idx % 5) - 2) * 15;
      pts.push({
        value: [mTs, yVal],
        crms: m,
        itemStyle: { color: crmsColor(m), borderColor: "#FFFFFF", borderWidth: 1.5 },
      });
    }
  });
  return pts;
};

// Exact shading & color rules from Frequency Manual module
const getEventMeta = (eventType, isState) => {
  const high = eventType === "high";
  if (high && isState) {
    return {
      threshold: 50.05,
      isEvent: (f) => f > 50.05,
      isHelping: (d) => d > 0,
      helping: { color: "rgba(6,182,212,0.30)", label: "Helping Grid Overdrawal (Cyan Shade)" },
      adverse: { color: "rgba(234,179,8,0.30)", label: "Under Drawal (Gold Shade)" },
      adverseShort: "UD",
    };
  }
  if (high && !isState) {
    return {
      threshold: 50.05,
      isEvent: (f) => f > 50.05,
      isHelping: (d) => d < 0,
      helping: { color: "rgba(16,185,129,0.30)", label: "Under Injection - Helping Grid (Green Shade)" },
      adverse: { color: "rgba(249,115,22,0.32)", label: "Over Injection (Orange Shade)" },
      adverseShort: "OI",
    };
  }
  if (!high && isState) {
    return {
      threshold: 49.9,
      isEvent: (f) => f < 49.9,
      isHelping: (d) => d < 0,
      helping: { color: "rgba(6,182,212,0.30)", label: "Helping Grid (Cyan Shade)" },
      adverse: { color: "rgba(234,179,8,0.30)", label: "Over Drawal (Gold Shade)" },
      adverseShort: "OD",
    };
  }
  return {
    threshold: 49.9,
    isEvent: (f) => f < 49.9,
    isHelping: (d) => d > 0,
    helping: { color: "rgba(16,185,129,0.30)", label: "Over Injection - Helping Grid (Green Shade)" },
    adverse: { color: "rgba(249,115,22,0.32)", label: "Under Injection (Orange Shade)" },
    adverseShort: "UI",
  };
};

const buildDayMarkers = (timestamps) => {
  const segs = [];
  let cur = null;
  (timestamps || []).forEach((ts) => {
    const d = String(ts || "").slice(0, 10);
    if (!cur || cur.d !== d) {
      if (cur) segs.push(cur);
      cur = { d, label: formatDateDDMMYY(ts), start: ts, end: ts };
    } else {
      cur.end = ts;
    }
  });
  if (cur) segs.push(cur);

  const dayMarkLines = segs.flatMap((s) => [{ xAxis: s.start }, { xAxis: s.end }]);
  const dayMarkAreas = segs.map((s, idx) => [
    {
      xAxis: s.start,
      name: s.label,
      itemStyle: { color: idx % 2 === 0 ? "rgba(248,250,252,0.28)" : "rgba(226,232,240,0.22)" },
      label: {
        show: true,
        position: "insideBottom",
        formatter: s.label,
        fontWeight: 900,
        fontSize: 12,
        color: "#0F172A",
        backgroundColor: "rgba(241,245,249,0.92)",
        padding: [2, 8],
        borderRadius: 4,
      },
    },
    { xAxis: s.end },
  ]);
  return { dayMarkLines, dayMarkAreas };
};

function GeneratorDcActualChart({ title, timestamps, frequency, dc, dc55, actual, schedule, capacityOnBar }) {
  const { dayMarkLines, dayMarkAreas } = useMemo(() => buildDayMarkers(timestamps), [timestamps]);
  const option = useMemo(() => ({
    animation: false,
    backgroundColor: "#FFFFFF",
    title: { text: title, left: 8, top: 4, textStyle: { fontSize: 15, fontWeight: 900, color: "#0F172A" } },
    toolbox: {
      right: 10,
      top: 2,
      feature: {
        saveAsImage: {
          title: "Download HD PNG",
          name: title.replace(/[^a-zA-Z0-9_-]+/g, "_"),
          backgroundColor: "#FFFFFF",
          pixelRatio: 3,
        },
      },
      iconStyle: { borderColor: "#0F172A", borderWidth: 1.6 },
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "cross" },
      formatter: (params) => {
        const list = Array.isArray(params) ? params : [params];
        if (!list.length) return "";
        let html = `<div style="font-size:12px;font-weight:800;margin-bottom:4px">${formatDateTimeDDMMYYHHMM(list[0].axisValue)}</div>`;
        list.forEach((it) => {
          const v = Array.isArray(it.value) ? it.value[1] : it.value;
          if (v !== null && v !== undefined) {
            html += `<div style="font-size:12px">${it.marker} ${it.seriesName}: <strong>${Number(v).toFixed(it.seriesName.includes("Hz") ? 3 : 2)}</strong></div>`;
          }
        });
        return html;
      },
    },
    legend: {
      top: 30,
      left: 8,
      itemWidth: 16,
      itemHeight: 10,
      textStyle: { fontSize: 12, fontWeight: 700, color: "#0F172A" },
      selected: { "Schedule (MW)": false },
    },
    grid: { left: 68, right: 68, top: 88, bottom: 64 },
    dataZoom: [{ type: "inside" }, { type: "slider", height: 18, bottom: 6 }],
    xAxis: {
      type: "category",
      data: timestamps,
      axisLabel: {
        fontSize: 11.5,
        fontWeight: 700,
        color: "#1E293B",
        formatter: (v) => formatTimeHHMM(v),
      },
    },
    yAxis: [
      {
        type: "value",
        name: "MW",
        nameGap: 16,
        nameTextStyle: { fontWeight: 900, color: "#4F46E5", fontSize: 12.5 },
        axisLabel: { fontSize: 12, fontWeight: 700, color: "#1E293B" },
        splitLine: { lineStyle: { color: "#E2E8F0", type: "dashed" } },
      },
      {
        type: "value",
        name: "Hz",
        nameGap: 16,
        position: "right",
        scale: true,
        min: 49.4,
        max: 50.6,
        nameTextStyle: { fontWeight: 900, color: "#6D28D9", fontSize: 12.5 },
        axisLabel: { fontSize: 12, fontWeight: 700, color: "#6D28D9", formatter: (v) => Number(v).toFixed(2) },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: "DC (MW)",
        type: "line",
        data: dc,
        showSymbol: false,
        lineStyle: { width: 2.2, color: "#4F46E5" },
        itemStyle: { color: "#4F46E5" },
        markArea: { silent: true, data: dayMarkAreas },
        markLine: {
          silent: true,
          symbol: "none",
          lineStyle: { color: "#94A3B8", type: "dashed", width: 1.2 },
          label: { show: false },
          data: dayMarkLines,
        },
      },
      {
        name: "Actual (MW)",
        type: "line",
        data: actual,
        showSymbol: false,
        lineStyle: { width: 2.2, color: "#059669" },
        itemStyle: { color: "#059669" },
      },
      {
        name: "55% of DC (MW)",
        type: "line",
        data: dc55,
        showSymbol: false,
        lineStyle: { width: 1.8, type: "dashed", color: "#D97706" },
        itemStyle: { color: "#D97706" },
      },
      {
        name: "Capacity on Bar (MW)",
        type: "line",
        data: capacityOnBar,
        showSymbol: false,
        lineStyle: { width: 1.8, type: "dashed", color: "#64748B" },
        itemStyle: { color: "#64748B" },
      },
      {
        name: "Schedule (MW)",
        type: "line",
        data: schedule,
        showSymbol: false,
        lineStyle: { width: 2, type: "dotted", color: "#000000" },
        itemStyle: { color: "#000000" },
        z: 5,
      },
      {
        name: "Frequency (Hz)",
        type: "line",
        yAxisIndex: 1,
        data: frequency,
        showSymbol: false,
        connectNulls: false,
        lineStyle: { width: 1.8, type: "dotted", color: "#7C3AED" },
        itemStyle: { color: "#7C3AED" },
      },
    ],
  }), [title, timestamps, frequency, dc, dc55, actual, schedule, capacityOnBar, dayMarkLines, dayMarkAreas]);

  return <ReactECharts option={option} notMerge style={{ width: "100%", height: 360 }} />;
}

function DeviationFreqChart({ title, timestamps, frequency, deviation, crmsMessages, isState = false, eventType = "low" }) {
  const { dayMarkLines, dayMarkAreas } = useMemo(() => buildDayMarkers(timestamps), [timestamps]);
  const crmsPoints = useMemo(
    () => buildCrmsPoints(crmsMessages, timestamps, deviation),
    [crmsMessages, timestamps, deviation],
  );

  const meta = useMemo(() => getEventMeta(eventType, isState), [eventType, isState]);

  const { helpingData, adverseData, violationFreq, summaryText } = useMemo(() => {
    const h = [];
    const a = [];
    const vf = [];
    let validPairs = 0;
    let adverseCount = 0;
    let peakAdverse = null;
    let peakTs = "";
    let peakFreq = null;

    (deviation || []).forEach((d, i) => {
      const f = frequency[i];
      const inEv = f !== null && f !== undefined && meta.isEvent(f);
      vf.push(inEv ? f : null);

      if (f !== null && f !== undefined && d !== null && d !== undefined) {
        validPairs += 1;
      }

      if (!inEv || d === null || d === undefined) {
        h.push(0);
        a.push(0);
        return;
      }

      if (meta.isHelping(d)) {
        h.push(d);
        a.push(0);
      } else {
        h.push(0);
        a.push(d);
        adverseCount += 1;
        if (peakAdverse === null || Math.abs(d) > Math.abs(peakAdverse)) {
          peakAdverse = d;
          peakTs = formatDateTimeDDMMYYHHMM(timestamps[i] || "");
          peakFreq = f;
        }
      }
    });

    const pct = validPairs ? ((adverseCount / validPairs) * 100).toFixed(1) : "0.0";
    const cond = eventType === "high" ? "Freq>50.05" : "Freq<49.90";
    const peakLine =
      peakAdverse !== null
        ? `Max ${meta.adverseShort} = ${Math.round(peakAdverse)} MW (${peakTs} | ${peakFreq.toFixed(2)} Hz)`
        : `Max ${meta.adverseShort} = 0 MW`;

    return {
      helpingData: h,
      adverseData: a,
      violationFreq: vf,
      summaryText: `% ${meta.adverseShort} (${cond}): ${pct}%\n${peakLine}`,
    };
  }, [deviation, frequency, timestamps, meta, eventType]);

  const maxAbs = useMemo(() => {
    const vals = (deviation || []).filter((v) => v !== null && v !== undefined).map((v) => Math.abs(v));
    return Math.max(50, ...(vals.length ? vals : [50]));
  }, [deviation]);

  const freqLineColor = isState ? "#7C3AED" : "#1D4ED8";
  const devLineColor = isState ? "#059669" : "#DC2626";

  const option = useMemo(() => ({
    animation: false,
    backgroundColor: "#FFFFFF",
    title: {
      text: title,
      subtext: `${eventType === "high" ? "High" : "Low"} Frequency Operation (Threshold: ${meta.threshold.toFixed(2)} Hz)`,
      left: 8,
      top: 4,
      textStyle: { fontSize: isState ? 16 : 15, fontWeight: 900, color: "#0F172A" },
      subtextStyle: { fontSize: 12, fontWeight: 700, color: "#334155" },
    },
    toolbox: {
      right: 10,
      top: 4,
      feature: {
        saveAsImage: {
          title: "Download HD PNG",
          name: title.replace(/[^a-zA-Z0-9_-]+/g, "_"),
          backgroundColor: "#FFFFFF",
          pixelRatio: 3,
        },
      },
      iconStyle: { borderColor: "#0F172A", borderWidth: 1.6 },
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "cross" },
      formatter: (params) => {
        const list = Array.isArray(params) ? params : [params];
        if (!list.length) return "";
        const crmsItem = list.find((it) => it.data?.crms);
        let html = `<div style="font-size:12px;font-weight:800;margin-bottom:4px">${formatDateTimeDDMMYYHHMM(list[0].axisValue)}</div>`;
        if (crmsItem) html += formatCrmsTooltip(crmsItem.data.crms);
        list.forEach((it) => {
          if (it.data?.crms || it.seriesName === "Frequency violation area" || it.seriesName === meta.helping.label || it.seriesName === meta.adverse.label) return;
          const v = Array.isArray(it.value) ? it.value[1] : it.value;
          if (v !== null && v !== undefined) {
            html += `<div style="font-size:12px">${it.marker} ${it.seriesName}: <strong>${Number(v).toFixed(it.seriesName.includes("Hz") ? 3 : 2)}</strong></div>`;
          }
        });
        return html;
      },
    },
    legend: {
      top: 48,
      left: 8,
      type: "scroll",
      itemWidth: 16,
      itemHeight: 10,
      textStyle: { fontSize: 12, fontWeight: 700, color: "#0F172A" },
      data: [
        meta.helping.label,
        meta.adverse.label,
        "Deviation (MW)",
        "Frequency (Hz)",
        ...(crmsPoints.length ? ["CRMS Messages"] : []),
      ],
    },
    graphic: [
      {
        type: "group",
        right: 52,
        top: 6,
        children: [
          {
            type: "rect",
            shape: { width: 345, height: 40, r: 5 },
            style: { fill: "rgba(255,255,255,0.96)", stroke: "#94A3B8", lineWidth: 1.2 },
          },
          {
            type: "text",
            left: 10,
            top: 6,
            style: { text: summaryText, font: "800 12px Inter, sans-serif", fill: "#0F172A", lineHeight: 15 },
          },
        ],
      },
    ],
    grid: { left: 68, right: 68, top: 102, bottom: 64 },
    dataZoom: [{ type: "inside" }, { type: "slider", height: 18, bottom: 6 }],
    xAxis: {
      type: "category",
      data: timestamps,
      boundaryGap: false,
      axisLabel: {
        fontSize: 11.5,
        fontWeight: 700,
        color: "#1E293B",
        formatter: (v) => formatTimeHHMM(v),
      },
    },
    yAxis: [
      {
        type: "value",
        name: "MW",
        nameGap: 16,
        min: -maxAbs,
        max: maxAbs,
        nameTextStyle: { fontWeight: 900, color: devLineColor, fontSize: 12.5 },
        axisLabel: { fontSize: 12, fontWeight: 700, color: "#1E293B" },
        splitLine: { lineStyle: { color: "#E2E8F0", type: "dashed" } },
      },
      {
        type: "value",
        name: "Hz",
        nameGap: 16,
        position: "right",
        min: 49.4,
        max: 50.6,
        nameTextStyle: { fontWeight: 900, color: "#6D28D9", fontSize: 12.5 },
        axisLabel: { fontSize: 12, fontWeight: 700, color: "#6D28D9", formatter: (v) => Number(v).toFixed(2) },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: meta.helping.label,
        type: "line",
        data: helpingData,
        yAxisIndex: 0,
        symbol: "none",
        lineStyle: { width: 0 },
        itemStyle: { color: meta.helping.color },
        areaStyle: { color: meta.helping.color },
        emphasis: { disabled: true },
        markArea: { silent: true, data: dayMarkAreas },
        markLine: {
          silent: true,
          symbol: "none",
          lineStyle: { color: "#94A3B8", type: "dashed", width: 1.2 },
          label: { show: false },
          data: dayMarkLines,
        },
        z: 1,
      },
      {
        name: meta.adverse.label,
        type: "line",
        data: adverseData,
        yAxisIndex: 0,
        symbol: "none",
        lineStyle: { width: 0 },
        itemStyle: { color: meta.adverse.color },
        areaStyle: { color: meta.adverse.color },
        emphasis: { disabled: true },
        z: 1,
      },
      {
        name: "Deviation (MW)",
        type: "line",
        data: deviation,
        yAxisIndex: 0,
        showSymbol: false,
        lineStyle: { width: 2.2, color: devLineColor },
        itemStyle: { color: devLineColor },
        z: 3,
      },
      {
        name: "Frequency (Hz)",
        type: "line",
        yAxisIndex: 1,
        data: frequency,
        showSymbol: false,
        connectNulls: false,
        lineStyle: { width: 1.8, type: "dotted", color: freqLineColor },
        itemStyle: { color: freqLineColor },
        markLine: {
          silent: true,
          symbol: "none",
          data: [{ yAxis: meta.threshold }],
          lineStyle: { color: "#EF4444", type: "dashed", width: 1.3 },
          label: { formatter: `${meta.threshold} Hz`, color: "#DC2626", fontSize: 12, fontWeight: 900 },
        },
        z: 3,
      },
      {
        name: "Frequency violation area",
        type: "line",
        data: violationFreq,
        yAxisIndex: 1,
        symbol: "none",
        connectNulls: false,
        silent: true,
        lineStyle: { width: 0, opacity: 0 },
        itemStyle: { color: "rgba(239,68,68,0.18)" },
        areaStyle: { color: "rgba(239,68,68,0.18)", origin: meta.threshold },
        tooltip: { show: false },
        z: 2,
      },
      ...(crmsPoints.length
        ? [{
          name: "CRMS Messages",
          type: "scatter",
          data: crmsPoints,
          symbol: CRMS_SYMBOL,
          symbolSize: 16,
          z: 10,
        }]
        : []),
    ],
  }), [title, timestamps, frequency, deviation, helpingData, adverseData, violationFreq, meta, maxAbs, devLineColor, freqLineColor, crmsPoints, summaryText, eventType, isState, dayMarkLines, dayMarkAreas]);

  return <ReactECharts option={option} notMerge style={{ width: "100%", height: isState ? 460 : 360 }} />;
}

function GeneratorCard({ gen, timestamps, frequency, eventType, badge }) {
  const outages = gen.outages || [];
  const totalPts = timestamps.length;
  const actPts = gen.actual_points ?? (gen.actual || []).filter((v) => v !== null && v !== undefined).length;
  const genType = gen.gen_type || "Thermal";
  return (
    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, borderColor: "#CBD5E1" }}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 15, color: "#0F172A" }}>{gen.name}</Typography>
        <Chip
          size="small"
          label={genType}
          sx={{
            fontWeight: 800,
            bgcolor: genType === "Hydro" ? "#E0F2FE" : "#FEF3C7",
            color: genType === "Hydro" ? "#0369A1" : "#92400E",
          }}
        />
        {badge && <Chip size="small" label={badge} color={badge === "ISGS" ? "info" : "secondary"} />}
        <Chip size="small" label={`RTG: ${gen.rtg_plant_id || "—"}`} variant="outlined" />
        <Chip size="small" label={`SCADA: ${gen.scada_header || "—"}`} variant="outlined" />
        {gen.installed_capacity ? <Chip size="small" label={`IC: ${gen.installed_capacity} MW`} variant="outlined" /> : null}
        <Chip
          size="small"
          label={actPts > 0 ? `Actual: ${actPts}/${totalPts} pts` : "Actual: No SCADA Data"}
          sx={{
            fontWeight: 700,
            bgcolor: actPts > 0 ? "#ECFDF5" : "#FEF2F2",
            color: actPts > 0 ? "#047857" : "#B91C1C",
          }}
        />
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 1.5 }}>
        <GeneratorDcActualChart
          title="Plot 1: DC, Actual, 55% DC, Cap on Bar, Schedule & Frequency"
          timestamps={timestamps}
          frequency={frequency}
          dc={gen.dc}
          dc55={gen.dc55}
          actual={gen.actual}
          schedule={gen.schedule}
          capacityOnBar={gen.capacity_on_bar}
        />
        <DeviationFreqChart
          title="Plot 2: Frequency (Hz) vs Deviation (MW) & CRMS"
          timestamps={timestamps}
          frequency={frequency}
          deviation={gen.deviation}
          crmsMessages={gen.crms_messages}
          isState={false}
          eventType={eventType}
        />
      </Box>
      {outages.length > 0 && (
        <Box sx={{ mt: 1.5, p: 1.25, borderRadius: 1.5, bgcolor: "#FFFBEB", border: "1px solid #FCD34D" }}>
          <Typography sx={{ fontWeight: 900, fontSize: 12.5, color: "#92400E", mb: 0.75 }}>
            CRMS Unit Outage(s) During Selected Period ({outages.length})
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                {["Unit", "MW", "Type", "Outage Time", "Revival / Expected", "Reason"].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: 800, fontSize: 11.5, py: 0.5, bgcolor: "#FEF3C7" }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {outages.map((o, idx) => (
                <TableRow key={`${o.unit_name}-${idx}`}>
                  <TableCell sx={{ fontWeight: 800, fontSize: 12, py: 0.5 }}>{o.unit_name}</TableCell>
                  <TableCell sx={{ fontSize: 12, py: 0.5 }}>{o.capacity_mw ?? "—"}</TableCell>
                  <TableCell sx={{ fontSize: 12, py: 0.5 }}>{o.outage_type || "—"}</TableCell>
                  <TableCell sx={{ fontSize: 12, py: 0.5, whiteSpace: "nowrap" }}>{formatDateTimeDDMMYYHHMM(o.outage_time) || o.outage_time || "—"}</TableCell>
                  <TableCell sx={{ fontSize: 12, py: 0.5, whiteSpace: "nowrap" }}>{formatDateTimeDDMMYYHHMM(o.revival_time) || o.revival_time || "—"}</TableCell>
                  <TableCell sx={{ fontSize: 12, py: 0.5 }}>{o.reason || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}
    </Paper>
  );
}

function ClusteredGeneratorList({ generators, timestamps, frequency, eventType, badge }) {
  const clusters = useMemo(() => {
    const groups = { Thermal: [], Hydro: [], Other: [] };
    (generators || []).forEach((g) => {
      const t = g.gen_type || "Thermal";
      if (t === "Hydro") groups.Hydro.push(g);
      else if (t === "Thermal") groups.Thermal.push(g);
      else groups.Other.push(g);
    });
    return [
      { key: "Thermal", label: "Thermal Generators", color: "#92400E", bg: "#FEF3C7", list: groups.Thermal },
      { key: "Hydro", label: "Hydro Generators", color: "#0369A1", bg: "#E0F2FE", list: groups.Hydro },
      { key: "Other", label: "Other Generators", color: "#334155", bg: "#F1F5F9", list: groups.Other },
    ].filter((c) => c.list.length > 0);
  }, [generators]);

  return (
    <Stack spacing={2.5}>
      {clusters.map((cluster) => (
        <Box key={cluster.key}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1, pb: 0.5, borderBottom: `2px solid ${cluster.bg}` }}>
            <Chip size="small" label={`${cluster.label} (${cluster.list.length})`} sx={{ fontWeight: 900, bgcolor: cluster.bg, color: cluster.color }} />
          </Stack>
          <Stack spacing={2}>
            {cluster.list.map((gen) => (
              <GeneratorCard
                key={gen.id}
                gen={gen}
                timestamps={timestamps}
                frequency={frequency}
                eventType={eventType}
                badge={badge}
              />
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}

export default function LongPeriodPlotsView({ data, defaultEventType = "low" }) {
  const [section, setSection] = useState("states");
  const [eventType, setEventType] = useState(defaultEventType);
  const [search, setSearch] = useState("");
  const [exporting, setExporting] = useState("");

  useEffect(() => {
    setEventType(defaultEventType);
  }, [defaultEventType]);

  if (!data) return null;

  const handleExport = async (format) => {
    setExporting(format);
    try {
      const blob = await API.exportLongPeriodPlot({ format, event_type: eventType, data });
      const ext = format === "excel" ? "xlsx" : format === "word" ? "docx" : format === "pdf" ? "pdf" : "html";
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Frequency_Analysis_${data.start_date || "report"}_${data.end_date || ""}.${ext}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setExporting("");
    }
  };

  const q = search.trim().toLowerCase();
  const timestamps = data.timestamps || [];
  const frequency = data.frequency || [];

  const states = (data.states || []).filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      (s.generators || []).some((g) => g.name.toLowerCase().includes(q)),
  );
  const ipp = (data.ipp_generators || []).filter((g) => !q || g.name.toLowerCase().includes(q));
  const isgs = (data.isgs_generators || []).filter((g) => !q || g.name.toLowerCase().includes(q));

  const stateGenCount = (data.states || []).reduce((acc, s) => acc + (s.generators || []).length, 0);

  return (
    <Box sx={{ mt: 2 }}>
      <Paper elevation={0} sx={{ p: 1.5, mb: 2, borderRadius: 2.5, border: "1px solid #CBD5E1", bgcolor: "#F8FAFC" }}>
        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} gap={1.5}>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Chip size="small" label={`1-min Interval (${timestamps.length.toLocaleString()} pts)`} color="primary" sx={{ fontWeight: 800 }} />
            <Chip size="small" label={`Range: ${formatDateTimeDDMMYYHHMM(data.start_time)} → ${formatDateTimeDDMMYYHHMM(data.end_time)}`} sx={{ fontWeight: 700 }} />
            <Chip size="small" label={`CRMS Messages: ${(data.crms_messages || []).length}`} sx={{ fontWeight: 700, bgcolor: "#FEF3C7", color: "#92400E" }} />
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <TextField
              select
              size="small"
              label="Shade / Threshold Mode"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              sx={{ minWidth: 195, bgcolor: "#fff" }}
            >
              <MenuItem value="low">Low Frequency (&lt; 49.90 Hz)</MenuItem>
              <MenuItem value="high">High Frequency (&gt; 50.05 Hz)</MenuItem>
            </TextField>
            <TextField
              size="small"
              placeholder="Filter state or generator..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: 200, bgcolor: "#fff" }}
            />
            <Button
              size="small"
              variant="outlined"
              startIcon={<FileSpreadsheet size={15} />}
              disabled={Boolean(exporting)}
              onClick={() => handleExport("excel")}
              sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#fff" }}
            >
              {exporting === "excel" ? "Exporting..." : "Excel (.xlsx)"}
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<Download size={15} />}
              disabled={Boolean(exporting)}
              onClick={() => handleExport("html")}
              sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#fff" }}
            >
              {exporting === "html" ? "Exporting..." : "HTML"}
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<FileText size={15} />}
              disabled={Boolean(exporting)}
              onClick={() => handleExport("word")}
              sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#fff" }}
            >
              {exporting === "word" ? "Exporting..." : "Word (.docx)"}
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<Download size={15} />}
              disabled={Boolean(exporting)}
              onClick={() => handleExport("pdf")}
              sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#fff" }}
            >
              {exporting === "pdf" ? "Exporting..." : "PDF"}
            </Button>
          </Stack>
        </Stack>

        <Tabs
          value={section}
          onChange={(_, v) => setSection(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mt: 1, borderTop: "1px solid #E2E8F0" }}
        >
          <Tab value="states" label={`States & State Generators (${states.length} States · ${stateGenCount} Gen)`} sx={{ textTransform: "none", fontWeight: 800 }} />
          <Tab value="ipp" label={`IPP Generators (${ipp.length})`} sx={{ textTransform: "none", fontWeight: 800 }} />
          <Tab value="isgs" label={`ISGS Generators (${isgs.length})`} sx={{ textTransform: "none", fontWeight: 800 }} />
        </Tabs>
      </Paper>

      {section === "states" && (
        <Stack spacing={2}>
          {states.map((st) => (
            <Paper key={st.id} elevation={0} sx={{ p: 2, borderRadius: 2.5, border: "1px solid #CBD5E1" }}>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mb: 1 }}>
                <Typography sx={{ fontWeight: 900, fontSize: 16, color: "#0F172A" }}>{st.name}</Typography>
                <Chip size="small" label={`WBES: ${st.wbes_name || "—"}`} variant="outlined" />
                <Chip size="small" label={`Curve Actual: ${st.curve_actual || "—"}`} variant="outlined" />
                <Chip size="small" label={`CRMS: ${(st.crms_messages || []).length}`} sx={{ bgcolor: "#FEF3C7", color: "#92400E", fontWeight: 700 }} />
              </Stack>

              <DeviationFreqChart
                title={`${st.name}: Frequency (Hz) vs Deviation (MW)`}
                timestamps={timestamps}
                frequency={frequency}
                deviation={st.deviation}
                crmsMessages={st.crms_messages}
                isState
                eventType={eventType}
              />

              {(st.generators || []).length > 0 && (
                <Accordion defaultExpanded={false} elevation={0} sx={{ mt: 1.5, border: "1px solid #E2E8F0", borderRadius: 2 }}>
                  <AccordionSummary expandIcon={<ChevronDown size={18} />}>
                    <Typography sx={{ fontWeight: 800, fontSize: 13.5, color: "#03624C" }}>
                      {st.name} State Generators ({st.generators.length})
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <ClusteredGeneratorList
                      generators={st.generators}
                      timestamps={timestamps}
                      frequency={frequency}
                      eventType={eventType}
                    />
                  </AccordionDetails>
                </Accordion>
              )}
            </Paper>
          ))}
        </Stack>
      )}

      {section === "ipp" && (
        <ClusteredGeneratorList
          generators={ipp}
          timestamps={timestamps}
          frequency={frequency}
          eventType={eventType}
          badge="IPP"
        />
      )}

      {section === "isgs" && (
        <ClusteredGeneratorList
          generators={isgs}
          timestamps={timestamps}
          frequency={frequency}
          eventType={eventType}
          badge="ISGS"
        />
      )}
    </Box>
  );
}
