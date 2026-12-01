import { useEffect, useState } from "react";
import axios from "axios";
import { Download, RefreshCw } from "lucide-react";
import CalendarInput from "./ui/CalendarInput";

const todayIso = () => new Date().toISOString().slice(0, 10);
const addDays = (dateStr, days) => {
  const dt = new Date(`${dateStr}T00:00:00`);
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().slice(0, 10);
};
const formatDisplayDate = (dateStr) => {
  const dt = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

export default function CrmsDeviationMatrix() {
  const [startDate, setStartDate] = useState(() => addDays(todayIso(), -6));
  const [endDate, setEndDate] = useState(todayIso);
  const [violationType, setViolationType] = useState("Deviation");
  const [data, setData] = useState({ entities: [], rows: [], entityTotals: {}, grandTotal: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadMatrix = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("portalToken");
      const res = await axios.get("/api/frequency/crms-deviation-matrix", {
        params: {
          start_date: startDate,
          end_date: endDate,
          violation_type: violationType,
        },
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setData(res.data || { entities: [], rows: [], entityTotals: {}, grandTotal: 0 });
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "Failed to load CRMS deviation matrix.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatrix();
  }, []);

  const exportCsv = () => {
    const entities = data.entities || [];
    const rows = data.rows || [];
    const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
    const header = ["Date", ...entities, "Daily Total"];
    const lines = [
      header.map(esc).join(","),
      ...rows.map((r) => [r.date, ...entities.map((e) => r.counts?.[e] || 0), r.dailyTotal || 0].map(esc).join(",")),
      ["Entity Total", ...entities.map((e) => data.entityTotals?.[e] || 0), data.grandTotal || 0].map(esc).join(","),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `crms_${violationType.toLowerCase()}_matrix_${startDate}_to_${endDate}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const entities = data.entities || [];
  const rows = data.rows || [];

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={styles.toolbar}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Date Range</label>
          <CalendarInput
            mode="range"
            value={startDate}
            endValue={endDate}
            onRangeChange={(start, end) => {
              setStartDate(start || "");
              setEndDate(end || "");
            }}
            placeholder="Select date range"
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Message Type</label>
          <select
            value={violationType}
            onChange={(e) => setViolationType(e.target.value)}
            style={styles.select}
          >
            <option value="Deviation">Deviation</option>
            <option value="Frequency">Frequency</option>
            <option value="All">All (Deviation + Frequency)</option>
          </select>
        </div>
        <button type="button" onClick={loadMatrix} disabled={loading} style={styles.primaryBtn}>
          <RefreshCw size={15} />
          {loading ? "Loading..." : "Load Matrix"}
        </button>
        <button type="button" onClick={exportCsv} disabled={loading || !rows.length} style={styles.secondaryBtn}>
          <Download size={15} />
          Export CSV
        </button>
        <div style={styles.summaryPill}>
          Total Messages: <strong>{data.grandTotal || 0}</strong> · Entities: <strong>{entities.length}</strong> · Days: <strong>{rows.length}</strong>
        </div>
      </div>

      {error && <div style={styles.errorBox}>{error}</div>}

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={{ ...styles.th, ...styles.stickyCol, textAlign: "left" }}>Date</th>
              {entities.map((ent) => (
                <th key={ent} style={styles.th}>{ent}</th>
              ))}
              <th style={{ ...styles.th, background: "#0F172A", color: "#FDE68A" }}>Daily Total</th>
            </tr>
          </thead>
          <tbody>
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={entities.length + 2} style={styles.emptyCell}>
                  No CRMS {violationType.toLowerCase()} messages found for the selected date range.
                </td>
              </tr>
            )}
            {rows.map((row, idx) => (
              <tr key={row.date} style={{ background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC" }}>
                <td style={{ ...styles.td, ...styles.stickyCol, fontWeight: 700, textAlign: "left", background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC" }}>
                  {formatDisplayDate(row.date)}
                </td>
                {entities.map((ent) => {
                  const val = row.counts?.[ent] || 0;
                  return (
                    <td
                      key={ent}
                      style={{
                        ...styles.td,
                        fontWeight: val > 0 ? 700 : 400,
                        color: val > 0 ? "#0F172A" : "#94A3B8",
                        background: val > 0 ? "#EFF6FF" : "transparent",
                      }}
                    >
                      {val || "-"}
                    </td>
                  );
                })}
                <td style={{ ...styles.td, fontWeight: 800, background: "#FEF3C7", color: "#92400E" }}>
                  {row.dailyTotal || 0}
                </td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr style={{ background: "#E2E8F0" }}>
                <td style={{ ...styles.td, ...styles.stickyCol, fontWeight: 900, textAlign: "left", background: "#E2E8F0" }}>
                  Entity Total
                </td>
                {entities.map((ent) => (
                  <td key={ent} style={{ ...styles.td, fontWeight: 800, color: "#0F172A" }}>
                    {data.entityTotals?.[ent] || 0}
                  </td>
                ))}
                <td style={{ ...styles.td, fontWeight: 900, background: "#0F172A", color: "#FFFFFF" }}>
                  {data.grandTotal || 0}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

const styles = {
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    alignItems: "flex-end",
    padding: 14,
    borderRadius: 12,
    background: "#FFFFFF",
    border: "1px solid #E2E8F0",
  },
  fieldGroup: {
    display: "grid",
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: 800,
    color: "#475569",
    textTransform: "uppercase",
  },
  select: {
    height: 36,
    padding: "0 10px",
    borderRadius: 8,
    border: "1px solid #CBD5E1",
    fontSize: 13,
    fontWeight: 600,
    background: "#FFFFFF",
  },
  primaryBtn: {
    height: 36,
    padding: "0 14px",
    borderRadius: 8,
    border: "none",
    background: "#0057B7",
    color: "#FFFFFF",
    fontWeight: 700,
    fontSize: 13,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    cursor: "pointer",
  },
  secondaryBtn: {
    height: 36,
    padding: "0 14px",
    borderRadius: 8,
    border: "1px solid #CBD5E1",
    background: "#FFFFFF",
    color: "#0F172A",
    fontWeight: 700,
    fontSize: 13,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    cursor: "pointer",
  },
  summaryPill: {
    marginLeft: "auto",
    padding: "7px 12px",
    borderRadius: 8,
    background: "#F1F5F9",
    color: "#334155",
    fontSize: 12.5,
  },
  errorBox: {
    padding: 12,
    borderRadius: 10,
    background: "#FEE2E2",
    color: "#991B1B",
    fontWeight: 600,
    fontSize: 13,
  },
  tableWrap: {
    overflowX: "auto",
    maxHeight: "65vh",
    borderRadius: 12,
    border: "1px solid #CBD5E1",
    background: "#FFFFFF",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 12.5,
  },
  th: {
    position: "sticky",
    top: 0,
    zIndex: 2,
    padding: "10px 12px",
    background: "#1E293B",
    color: "#FFFFFF",
    fontWeight: 800,
    textAlign: "center",
    whiteSpace: "nowrap",
    borderBottom: "2px solid #0F172A",
  },
  td: {
    padding: "8px 12px",
    textAlign: "center",
    whiteSpace: "nowrap",
    borderBottom: "1px solid #E2E8F0",
  },
  stickyCol: {
    position: "sticky",
    left: 0,
    zIndex: 1,
    borderRight: "1px solid #CBD5E1",
  },
  emptyCell: {
    padding: 32,
    textAlign: "center",
    color: "#64748B",
  },
};

