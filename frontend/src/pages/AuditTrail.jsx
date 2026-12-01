import { useEffect, useMemo, useState } from "react";
import { Alert, Box, Button, Chip, FormControlLabel, MenuItem, Paper, Stack, Switch, Tab, Tabs, TextField, Typography } from "@mui/material";
import { Activity, ClipboardList, RefreshCw, Server } from "lucide-react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import AppShell from "../components/layout/AppShell";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
const headers = () => {
  const h = { Authorization: `Bearer ${localStorage.getItem("portalToken") || ""}` };
  const empId = localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId");
  if (empId) h["X-Crew-Employee-ID"] = empId;
  return h;
};
const formatTime = (value) => value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "-";

const formatUptime = (seconds = 0) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${m}m ${s}s`;
};

export default function AuditTrail() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("tab") === "api-hits" ? 1 : 0);
  const [data, setData] = useState({ items: [], sections: [], actors: [] });
  const [filters, setFilters] = useState({ section: searchParams.get("section") || "", actorId: "", startDate: "", endDate: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState("");

  // Live API hits state
  const [apiHitsData, setApiHitsData] = useState({ server: null, hits: [] });
  const [hitsLoading, setHitsLoading] = useState(false);
  const [hitsError, setHitsError] = useState("");
  const [hitSearch, setHitSearch] = useState("");
  const [hitMethod, setHitMethod] = useState("ALL");
  const [autoRefresh, setAutoRefresh] = useState(false);

  const load = async () => {
    setLoading(true); setError("");
    try {
      const { data: response } = await axios.get(`${BASE_URL}/crew/audit-trail`, { headers: headers(), params: filters });
      setData(response || { items: [], sections: [], actors: [] });
    } catch (requestError) {
      setError(requestError.response?.data?.detail || "Audit trail could not be loaded.");
    } finally { setLoading(false); }
  };

  const loadApiHits = async () => {
    setHitsLoading(true); setHitsError("");
    try {
      const { data: response } = await axios.get(`${BASE_URL}/crew/audit-trail/api-hits`, { headers: headers(), params: { limit: 250 } });
      setApiHitsData(response || { server: null, hits: [] });
    } catch (requestError) {
      setHitsError(requestError.response?.data?.detail || "Live API hits could not be loaded.");
    } finally { setHitsLoading(false); }
  };

  useEffect(() => { load(); loadApiHits(); }, []);

  useEffect(() => {
    if (!autoRefresh || tab !== 1) return;
    const id = setInterval(() => { loadApiHits(); }, 4000);
    return () => clearInterval(id);
  }, [autoRefresh, tab]);

  const hasItems = useMemo(() => data.items?.length > 0, [data.items]);
  const filteredHits = useMemo(() => {
    const q = hitSearch.trim().toLowerCase();
    return (apiHitsData.hits || []).filter((h) => {
      if (hitMethod !== "ALL" && h.method !== hitMethod) return false;
      if (!q) return true;
      return `${h.path || ""} ${h.query || ""} ${h.employeeId || ""} ${h.clientIp || ""} ${h.status || ""}`.toLowerCase().includes(q);
    });
  }, [apiHitsData.hits, hitSearch, hitMethod]);

  return <AppShell><Box className="ui-kit-page" sx={{ display: "grid", gap: 2 }}>
    <Box sx={{ px: 3, py: 2.4, borderRadius: 3, color: "#fff", background: "linear-gradient(105deg,#081D52,#0675D8)" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={2}>
        <Box>
          <Typography sx={{ fontSize: 24, fontWeight: 950 }}>Portal Audit Trail &amp; Live API Monitor</Typography>
          <Typography sx={{ fontSize: 12, opacity: .9 }}>User-wise approvals, data changes, active server status, and real-time API hits in one place.</Typography>
        </Box>
        <ClipboardList size={30} />
      </Stack>
    </Box>

    <Paper sx={{ px: 2 }}>
      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab icon={<ClipboardList size={16} />} iconPosition="start" label="Audit Events" sx={{ fontWeight: 900, textTransform: "none" }} />
        <Tab icon={<Activity size={16} />} iconPosition="start" label={`Live API Hits & Server (${apiHitsData.hits?.length || 0})`} sx={{ fontWeight: 900, textTransform: "none" }} />
      </Tabs>
    </Paper>

    {tab === 0 && <>
      <Paper sx={{ p: 1.5 }}><Stack direction={{ xs: "column", md: "row" }} spacing={1} alignItems={{ md: "center" }}>
        <TextField select size="small" label="Section" value={filters.section} onChange={(e) => setFilters((old) => ({ ...old, section: e.target.value }))} sx={{ minWidth: 190 }}><MenuItem value="">All sections</MenuItem>{(data.sections || []).map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select size="small" label="User" value={filters.actorId} onChange={(e) => setFilters((old) => ({ ...old, actorId: e.target.value }))} sx={{ minWidth: 210 }}><MenuItem value="">All users</MenuItem>{(data.actors || []).map((item) => <MenuItem key={item.employeeId} value={item.employeeId}>{item.name} · {item.employeeId}</MenuItem>)}</TextField>
        <TextField size="small" type="date" label="From" value={filters.startDate} onChange={(e) => setFilters((old) => ({ ...old, startDate: e.target.value }))} InputLabelProps={{ shrink: true }} />
        <TextField size="small" type="date" label="To" value={filters.endDate} onChange={(e) => setFilters((old) => ({ ...old, endDate: e.target.value }))} InputLabelProps={{ shrink: true }} />
        <Button variant="contained" startIcon={<RefreshCw size={15} />} onClick={load} disabled={loading}>{loading ? "Loading…" : "Load audit trail"}</Button>
      </Stack></Paper>
      {error && <Alert severity="error">{error}</Alert>}
      <Paper sx={{ overflow: "hidden" }}><Box sx={{ p: 1.5, borderBottom: "1px solid #E2E8F0" }}><Typography sx={{ fontWeight: 950 }}>{data.items?.length || 0} audit events</Typography></Box>
        <Box sx={{ overflow: "auto", maxHeight: "68vh" }}><table className="table theme-table mb-0"><thead><tr><th>Time</th><th>Section</th><th>User</th><th>Action</th><th>Details</th></tr></thead><tbody>
          {(data.items || []).map((item) => <tr key={item.id}><td style={{ whiteSpace: "nowrap" }}>{formatTime(item.createdOn)}</td><td><Chip size="small" label={item.section} sx={{ fontWeight: 800 }} /></td><td><strong>{item.actorName}</strong><div style={{ color: "#64748B", fontSize: 11 }}>{item.actorId}</div></td><td>{item.action}</td><td><Button size="small" variant="text" onClick={() => setExpanded(expanded === item.id ? "" : item.id)}>{expanded === item.id ? "Hide" : "View"}</Button>{expanded === item.id && <pre style={{ margin: "8px 0 0", maxWidth: 460, whiteSpace: "pre-wrap", fontSize: 11, color: "#334155" }}>{JSON.stringify({ changes: item.changes, query: item.query }, null, 2)}</pre>}</td></tr>)}
          {!hasItems && <tr><td colSpan="5" style={{ textAlign: "center", padding: 40, color: "#64748B" }}>No audit events match the selected filters.</td></tr>}
        </tbody></table></Box>
      </Paper>
    </>}

    {tab === 1 && <>
      {apiHitsData.server && (
        <Paper sx={{ p: 2, border: "1px solid #BFDBFE", bgcolor: "#F0F9FF" }}>
          <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} gap={1.5}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Server size={22} color="#0369A1" />
              <Box>
                <Typography sx={{ fontWeight: 950, color: "#0C4A6E", fontSize: 15 }}>
                  Operating Server: {apiHitsData.server.mode}
                </Typography>
                <Typography sx={{ fontSize: 12, color: "#0369A1" }}>
                  Entry URL: <strong>{window.location.origin}</strong> &middot; Backend PID: <strong>{apiHitsData.server.backendPid}</strong> &middot; Started: {apiHitsData.server.startedAt} &middot; Uptime: <strong>{formatUptime(apiHitsData.server.uptimeSeconds)}</strong>
                </Typography>
              </Box>
            </Stack>
            <Chip label="ACTIVE" color="success" size="small" sx={{ fontWeight: 900 }} />
          </Stack>
        </Paper>
      )}
      <Paper sx={{ p: 1.5 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={1} alignItems={{ md: "center" }}>
          <TextField size="small" label="Search API path, query, employee ID or status" value={hitSearch} onChange={(e) => setHitSearch(e.target.value)} sx={{ minWidth: 280, flex: 1 }} />
          <TextField select size="small" label="Method" value={hitMethod} onChange={(e) => setHitMethod(e.target.value)} sx={{ minWidth: 130 }}>
            {["ALL", "GET", "POST", "PUT", "DELETE", "PATCH"].map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
          </TextField>
          <FormControlLabel control={<Switch checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />} label={<Typography sx={{ fontSize: 13, fontWeight: 800 }}>Auto-refresh (4s)</Typography>} />
          <Button variant="contained" startIcon={<RefreshCw size={15} />} onClick={loadApiHits} disabled={hitsLoading}>{hitsLoading ? "Refreshing…" : "Refresh"}</Button>
        </Stack>
      </Paper>
      {hitsError && <Alert severity="error">{hitsError}</Alert>}
      <Paper sx={{ overflow: "hidden" }}>
        <Box sx={{ p: 1.5, borderBottom: "1px solid #E2E8F0" }}>
          <Typography sx={{ fontWeight: 950 }}>{filteredHits.length} recent API hit(s)</Typography>
        </Box>
        <Box sx={{ overflow: "auto", maxHeight: "65vh" }}>
          <table className="table theme-table mb-0">
            <thead><tr><th>Time</th><th>Method</th><th>API Endpoint</th><th>Status</th><th>Time (ms)</th><th>User / IP</th></tr></thead>
            <tbody>
              {filteredHits.map((h, i) => (
                <tr key={`${h.timestamp}-${i}`}>
                  <td style={{ whiteSpace: "nowrap", fontSize: 12 }}>{h.timestamp}</td>
                  <td><Chip size="small" label={h.method} color={h.method === "GET" ? "info" : h.method === "DELETE" ? "error" : "warning"} sx={{ fontWeight: 900 }} /></td>
                  <td style={{ fontFamily: "monospace", fontSize: 12, wordBreak: "break-all" }}>
                    {h.path}{h.query ? <span style={{ color: "#64748B" }}>?{h.query}</span> : ""}
                  </td>
                  <td><Chip size="small" label={h.status} color={h.status < 400 ? "success" : "error"} variant="outlined" sx={{ fontWeight: 900 }} /></td>
                  <td style={{ whiteSpace: "nowrap", fontSize: 12 }}>{h.durationMs} ms</td>
                  <td style={{ fontSize: 12 }}>{h.employeeId || "-"}<div style={{ color: "#64748B", fontSize: 11 }}>{h.clientIp}</div></td>
                </tr>
              ))}
              {!filteredHits.length && <tr><td colSpan="6" style={{ textAlign: "center", padding: 40, color: "#64748B" }}>No API hits match the filter.</td></tr>}
            </tbody>
          </table>
        </Box>
      </Paper>
    </>}
  </Box></AppShell>;
}
