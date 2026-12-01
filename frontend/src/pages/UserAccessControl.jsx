import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Accordion, AccordionDetails, AccordionSummary, Alert, Autocomplete, Box, Button, Checkbox, Chip, CircularProgress, FormControlLabel, InputAdornment, Paper, Stack, TextField, Typography } from "@mui/material";
import { ChevronDown, Copy, Database, Save, Search, ShieldCheck, Users } from "lucide-react";
import AppShell from "../components/layout/AppShell";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
const authHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem("portalToken") || ""}` });

const ACCESS_GROUPS = [
  { key: "home", label: "Homepage & dashboards", note: "Landing dashboards and PSP operational views", pages: ["rtg_dashboard", "psp_dashboard", "psp_report_checking"] },
  { key: "analytics", label: "Analytics & data", note: "Analysis, validation, schedules and system data", pages: ["frequency_report", "data_validation", "outage_analysis", "mis_report", "nldc_plots", "schedule_data"] },
  { key: "reports", label: "Report preparation", note: "Operational, reliability and historical reports", pages: ["dso_evening_report", "sri_report", "dso_morning_report", "psp_highlights_report", "plant_deviation_report", "old_logbook"] },
  { key: "crew", label: "Crew management", note: "Calendar, roster, leave, replacement and team workflows", pages: ["crew_dashboard", "crew_calendar", "crew_compact_matrix", "crew_roster", "crew_presentation", "crew_leave", "crew_sports", "crew_replacement", "crew_training", "crew_threads", "crew_reports"] },
  { key: "crew_admin", label: "Crew administration", note: "Sensitive crew masters, setup and special permissions", pages: ["leave_calendar_all", "leave_master_delete", "crew_setup", "crew_employees", "crew_admin"] },
  { key: "portal_admin", label: "Portal administration", note: "Database, configuration, access and audit controls", pages: ["database_sync", "psp_admin", "user_access", "mail_settings", "audit_trail", "admin_leave_duty_report"] },
  { key: "account", label: "Personal account", note: "Employee self-service profile", pages: ["profile"] },
];

export default function UserAccessControl() {
  const [data, setData] = useState({ pages: [], users: [] });
  const [selectedId, setSelectedId] = useState("50041");
  const [draft, setDraft] = useState({});
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [copySourceId, setCopySourceId] = useState("");
  const [copiedFrom, setCopiedFrom] = useState(null);
  const [profileFields, setProfileFields] = useState({ availableFields: [], enabledFields: [] });
  const [savingProfileFields, setSavingProfileFields] = useState(false);
  const [grantingScheduleData, setGrantingScheduleData] = useState(false);

  const profileFieldLabels = {
    name: "Name", nameHindi: "Name (Hindi)", designation: "Designation",
    designationHindi: "Designation (Hindi)", phone: "Mobile number",
    gmail: "Mail ID", profilePhoto: "Profile photo", password: "Change password",
  };

  const load = async () => {
    setLoading(true);
    try {
      const [{ data: payload }, { data: fieldSettings }] = await Promise.all([
        axios.get(`${BASE_URL}/crew/auth/admin/access`, { headers: authHeaders() }),
        axios.get(`${BASE_URL}/crew/profile/edit-settings`, { headers: authHeaders() }),
      ]);
      setData(payload);
      setProfileFields(fieldSettings || { availableFields: [], enabledFields: [] });
      const first = payload.users.find((item) => item.userId === selectedId) || payload.users[0];
      if (first) {
        setSelectedId(first.userId);
        setDraft(first.permissions || {});
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const selected = data.users.find((item) => item.userId === selectedId);
  const filteredUsers = useMemo(
    () => data.users.filter((item) => `${item.userId} ${item.name || ""} ${item.designation || ""}`.toLowerCase().includes(query.toLowerCase())),
    [data.users, query],
  );
  const copySource = data.users.find((item) => item.userId === copySourceId) || null;
  const copyOptions = useMemo(
    () => data.users.filter((item) => item.userId !== selectedId),
    [data.users, selectedId],
  );
  const groupedPages = useMemo(() => ACCESS_GROUPS.map((group) => ({
    ...group,
    items: group.pages.map((key) => data.pages.find((page) => page.key === key)).filter(Boolean),
  })).filter((group) => group.items.length), [data.pages]);
  const accessSummary = useMemo(() => data.pages.reduce((summary, page) => {
    const access = draft[page.key] || {};
    if (access.view) summary.view += 1;
    if (access.write) summary.write += 1;
    if (access.approve) summary.approve += 1;
    return summary;
  }, { view: 0, write: 0, approve: 0 }), [data.pages, draft]);

  const chooseUser = (item) => {
    setSelectedId(item.userId);
    setDraft(item.permissions || {});
    setMessage("");
    setCopySourceId("");
    setCopiedFrom(null);
  };

  const copyAccess = () => {
    if (!copySource || selectedId === "50041") return;
    const permissions = Object.fromEntries(
      data.pages.map((page) => {
        const sourceAccess = copySource.permissions?.[page.key] || {};
        const write = Boolean(sourceAccess.write);
        const hasApprovalRight = ["crew_threads", "crew_training", "crew_sports"].includes(page.key);
        const approve = hasApprovalRight && Boolean(sourceAccess.approve);
        return [page.key, { view: Boolean(sourceAccess.view) || write || approve, write, ...(hasApprovalRight ? { approve } : {}) }];
      }),
    );
    setDraft(permissions);
    setCopiedFrom(copySource);
    setMessage("");
  };

  const toggle = (key, field) => {
    if (selectedId === "50041") return;
    setDraft((current) => {
      const next = { ...(current[key] || { view: false, write: false }) };
      next[field] = !next[field];
      if (field === "write" && next.write) next.view = true;
      if (field === "approve" && next.approve) next.view = true;
      if (field === "view" && !next.view) next.write = false;
      if (field === "view" && !next.view) next.approve = false;
      return { ...current, [key]: next };
    });
  };

  const setGroupAccess = (pages, field, enabled) => {
    if (selectedId === "50041") return;
    setDraft((current) => {
      const next = { ...current };
      pages.forEach((page) => {
        const access = { ...(next[page.key] || { view: false, write: false }) };
        access[field] = enabled;
        if (field === "write" && enabled) access.view = true;
        if (field === "view" && !enabled) { access.write = false; access.approve = false; }
        next[page.key] = access;
      });
      return next;
    });
  };

  const save = async () => {
    setSaving(true);
    setMessage("");
    try {
      const { data: saved } = await axios.put(`${BASE_URL}/crew/auth/admin/access/${selectedId}`, { permissions: draft }, { headers: authHeaders() });
      setDraft(saved.permissions);
      setData((current) => ({
        ...current,
        users: current.users.map((item) => (item.userId === selectedId ? { ...item, permissions: saved.permissions } : item)),
      }));
      setMessage(`Access updated for ${selected?.name || selectedId}.`);
      setCopiedFrom(null);
      setCopySourceId("");
    } finally {
      setSaving(false);
    }
  };

  const saveProfileFields = async () => {
    setSavingProfileFields(true);
    setMessage("");
    try {
      const { data: saved } = await axios.put(`${BASE_URL}/crew/profile/edit-settings`, { enabledFields: profileFields.enabledFields }, { headers: authHeaders() });
      setProfileFields((current) => ({ ...current, ...saved }));
      setMessage("Profile editable fields updated for portal users.");
    } finally {
      setSavingProfileFields(false);
    }
  };

  const grantScheduleDataToAll = async () => {
    if (!window.confirm("Grant Schedule Data and RTG Data view/download access to every active employee? Existing permissions will remain unchanged.")) return;
    setGrantingScheduleData(true);
    setMessage("");
    setErrorMessage("");
    try {
      const { data: result } = await axios.put(
        `${BASE_URL}/crew/auth/admin/access/page/schedule_data/all`,
        { view: true },
        { headers: authHeaders() },
      );
      setData((current) => ({
        ...current,
        users: current.users.map((item) => ({
          ...item,
          permissions: {
            ...(item.permissions || {}),
            schedule_data: {
              view: true,
              write: Boolean(item.permissions?.schedule_data?.write) || item.userId === "50041",
            },
          },
        })),
      }));
      setDraft((current) => ({
        ...current,
        schedule_data: {
          view: true,
          write: Boolean(current.schedule_data?.write) || selectedId === "50041",
        },
      }));
      setMessage(`Schedule Data access granted to ${result.updatedUsers || 0} active users.`);
    } catch (error) {
      setErrorMessage(error.response?.data?.detail || "Schedule Data access could not be granted.");
    } finally {
      setGrantingScheduleData(false);
    }
  };

  return (
    <AppShell>
      <Box className="ui-kit-page" sx={{ display: "grid", gap: 2.5 }}>
        <Paper sx={{ p: 3, display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ width: 46, height: 46, borderRadius: 2, display: "grid", placeItems: "center", color: "#0057B7", background: "#E8F1FB" }}>
            <ShieldCheck size={24} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>User Access Control</Typography>
            <Typography sx={{ color: "#64748B", fontSize: 13 }}>Assign page-level access. Crew Notices has separate Read, Upload and Approve document rights.</Typography>
          </Box>
          <Chip label="50041 - Full administrator" color="success" variant="outlined" />
        </Paper>

        {message && <Alert severity="success">{message}</Alert>}
        {errorMessage && <Alert severity="error" onClose={() => setErrorMessage("")}>{errorMessage}</Alert>}

        <Paper sx={{ p: 2.3, border: "1px solid #CFE0F5" }}>
          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" spacing={1.5}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <Box sx={{ width: 38, height: 38, borderRadius: 2, display: "grid", placeItems: "center", color: "#0057B7", bgcolor: "#EAF2FF" }}>
                <Database size={19} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 900 }}>Data section · Schedule Data / RTG Data</Typography>
                <Typography sx={{ color: "#64748B", fontSize: 12 }}>Grant every active employee permission to open the page, preview data and download files. Other access rights are not changed.</Typography>
              </Box>
            </Stack>
            <Button variant="contained" startIcon={grantingScheduleData ? <CircularProgress size={15} color="inherit" /> : <Users size={16} />} onClick={grantScheduleDataToAll} disabled={grantingScheduleData} sx={{ whiteSpace: "nowrap" }}>
              {grantingScheduleData ? "Granting…" : "Grant to all users"}
            </Button>
          </Stack>
        </Paper>

        <Paper sx={{ p: 2.3 }}>
          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "stretch", md: "center" }} gap={1.5}>
            <Box sx={{ minWidth: 220 }}>
              <Typography sx={{ fontWeight: 900 }}>Profile editing control</Typography>
              <Typography sx={{ color: "#64748B", fontSize: 11.5 }}>Choose which database fields employees may edit in their own Profile. Organization and reporting fields remain master-controlled.</Typography>
            </Box>
            <Stack direction="row" useFlexGap flexWrap="wrap" sx={{ flex: 1 }}>
              {(profileFields.availableFields || []).map((field) => (
                <FormControlLabel
                  key={field}
                  control={<Checkbox size="small" checked={(profileFields.enabledFields || []).includes(field)} onChange={(event) => setProfileFields((current) => ({ ...current, enabledFields: event.target.checked ? [...(current.enabledFields || []), field] : (current.enabledFields || []).filter((value) => value !== field) }))} />}
                  label={<Typography sx={{ fontSize: 12, fontWeight: 750 }}>{profileFieldLabels[field] || field}</Typography>}
                />
              ))}
            </Stack>
            <Button variant="contained" onClick={saveProfileFields} disabled={savingProfileFields || !(profileFields.availableFields || []).length} sx={{ whiteSpace: "nowrap" }}>
              {savingProfileFields ? "Saving…" : "Save profile fields"}
            </Button>
          </Stack>
        </Paper>

        {loading ? (
          <Box sx={{ display: "grid", placeItems: "center", p: 8 }}>
            <CircularProgress sx={{ color: "#0057B7" }} />
          </Box>
        ) : (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "310px minmax(0,1fr)" }, gap: 2.5 }}>
            <Paper sx={{ p: 2, maxHeight: "70vh", overflow: "auto" }}>
              <TextField
                size="small"
                fullWidth
                label="Search user"
                placeholder="Name, user ID or designation"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><Search size={16} /></InputAdornment> }}
              />
              <Typography sx={{ mt: 1, px: 0.5, color: "#64748B", fontSize: 11, fontWeight: 700 }}>
                {filteredUsers.length} of {data.users.length} users
              </Typography>
              <Stack spacing={0.7} mt={1.5}>
                {filteredUsers.map((item) => (
                  <Button
                    key={item.userId}
                    onClick={() => chooseUser(item)}
                    sx={{
                      justifyContent: "flex-start",
                      textAlign: "left",
                      p: 1.2,
                      color: "#0F172A",
                      background: item.userId === selectedId ? "#E8F1FB" : "transparent",
                    }}
                    startIcon={<Users size={17} />}
                  >
                    <Box>
                      <Typography sx={{ fontSize: 13, fontWeight: 800 }}>{item.name || item.userId}</Typography>
                      <Typography sx={{ fontSize: 11, color: "#64748B" }}>{item.userId} - {item.designation || "Employee"}</Typography>
                    </Box>
                  </Button>
                ))}
                {filteredUsers.length === 0 && (
                  <Box sx={{ py: 4, px: 1, textAlign: "center", color: "#94A3B8", fontSize: 12 }}>
                    No user matches "{query}".
                  </Box>
                )}
              </Stack>
            </Paper>

            <Paper sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  borderBottom: "1px solid #E2E8F0",
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 800 }}>{selected?.name || selectedId}</Typography>
                  <Typography sx={{ color: "#64748B", fontSize: 12 }}>User ID {selectedId}</Typography>
                  <Stack direction="row" spacing={0.7} sx={{ mt: 1 }}>
                    <Chip size="small" label={`${accessSummary.view}/${data.pages.length} view`} color="primary" variant="outlined" />
                    <Chip size="small" label={`${accessSummary.write} write`} color="success" variant="outlined" />
                    {!!accessSummary.approve && <Chip size="small" label={`${accessSummary.approve} approve`} color="warning" variant="outlined" />}
                  </Stack>
                </Box>
                <Button variant="contained" startIcon={<Save size={16} />} onClick={save} disabled={saving || selectedId === "50041"}>
                  {saving ? "Saving…" : "Save access"}
                </Button>
              </Box>

              {selectedId === "50041" && (
                <Alert severity="info" sx={{ borderRadius: 0 }}>
                  The initial administrator always retains View and Write access to every page.
                </Alert>
              )}

              {selectedId !== "50041" && (
                <Box sx={{ p: 2, display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(260px, 1fr) auto" }, gap: 1.2, alignItems: "center", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" }}>
                  <Autocomplete
                    size="small"
                    options={copyOptions}
                    value={copySource}
                    onChange={(_, value) => {
                      setCopySourceId(value?.userId || "");
                      setCopiedFrom(null);
                    }}
                    getOptionLabel={(option) => `${option.name || "Unnamed user"} (${option.userId})`}
                    isOptionEqualToValue={(option, value) => option.userId === value.userId}
                    renderOption={(props, option) => (
                      <Box component="li" {...props} key={option.userId} sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start !important" }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 800 }}>{option.name || option.userId}</Typography>
                        <Typography sx={{ fontSize: 11, color: "#64748B" }}>{option.userId} · {option.designation || "Employee"}</Typography>
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Copy rights from user"
                        placeholder="Search source user"
                        InputProps={{
                          ...params.InputProps,
                          startAdornment: (
                            <>
                              <InputAdornment position="start">
                                <Search size={15} />
                              </InputAdornment>
                              {params.InputProps?.startAdornment}
                            </>
                          ),
                        }}
                      />
                    )}
                  />
                  <Button variant="outlined" startIcon={<Copy size={16} />} onClick={copyAccess} disabled={!copySource} sx={{ minHeight: 40, whiteSpace: "nowrap" }}>
                    Copy rights
                  </Button>
                </Box>
              )}

              {copiedFrom && (
                <Alert severity="info" sx={{ borderRadius: 0 }}>
                  Rights from <strong>{copiedFrom.name || copiedFrom.userId} ({copiedFrom.userId})</strong> have been copied into this draft. Review the View/Write selections, then click <strong>Save access</strong> to apply them to {selected?.name || selectedId}.
                </Alert>
              )}

              <Box sx={{ p: 1.5, overflow: "auto", maxHeight: "62vh", background: "#F8FAFC" }}>
                <Stack spacing={1.2}>
                  {groupedPages.map((group, groupIndex) => {
                    const viewCount = group.items.filter((page) => draft[page.key]?.view).length;
                    const writeCount = group.items.filter((page) => draft[page.key]?.write).length;
                    return <Accordion key={group.key} defaultExpanded={groupIndex === 0 || group.key === "crew"} disableGutters elevation={0} sx={{ border: "1px solid #DCE6F2", borderRadius: "12px !important", overflow: "hidden", "&:before": { display: "none" } }}>
                      <AccordionSummary expandIcon={<ChevronDown size={18} />} sx={{ px: 2, py: .5, background: "#FFFFFF", "& .MuiAccordionSummary-content": { alignItems: "center", gap: 1.5 } }}>
                        <Box sx={{ width: 38, height: 38, borderRadius: 2, display: "grid", placeItems: "center", color: "#0057B7", background: "#EAF2FF", flexShrink: 0 }}><ShieldCheck size={18} /></Box>
                        <Box sx={{ minWidth: 0, flex: 1 }}><Typography sx={{ fontWeight: 900, color: "#0F172A" }}>{group.label}</Typography><Typography sx={{ fontSize: 11.5, color: "#64748B" }}>{group.note}</Typography></Box>
                        <Stack direction="row" spacing={.6} sx={{ mr: 1 }}><Chip size="small" label={`${viewCount}/${group.items.length} view`} color={viewCount ? "primary" : "default"} variant="outlined" /><Chip size="small" label={`${writeCount} write`} color={writeCount ? "success" : "default"} variant="outlined" /></Stack>
                      </AccordionSummary>
                      <AccordionDetails sx={{ p: 0, borderTop: "1px solid #E2E8F0" }}>
                        {selectedId !== "50041" && <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ px: 2, py: 1.2, background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                          <Button size="small" variant="outlined" onClick={() => setGroupAccess(group.items, "view", true)}>View all</Button>
                          <Button size="small" variant="outlined" color="success" onClick={() => setGroupAccess(group.items, "write", true)}>View + write all</Button>
                          <Button size="small" variant="text" color="inherit" onClick={() => setGroupAccess(group.items, "view", false)}>Clear group</Button>
                        </Stack>}
                        {group.items.map((page) => {
                          const access = draft[page.key] || {};
                          const supportsApproval = ["crew_threads", "crew_training", "crew_sports"].includes(page.key);
                          return <Box key={page.key} sx={{ px: 2, py: 1.35, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "minmax(220px,1fr) repeat(3, 105px)" }, gap: 1, alignItems: "center", borderBottom: "1px solid #EDF2F7", "&:last-child": { borderBottom: 0 }, background: access.view ? "#FCFEFF" : "#FFFFFF" }}>
                            <Box><Typography sx={{ fontSize: 13, fontWeight: 850, color: "#0F172A" }}>{page.label}</Typography><Typography sx={{ fontSize: 10.5, color: "#94A3B8" }}>{page.path}</Typography>{page.key === "leave_calendar_all" && <Typography sx={{ fontSize: 10.5, color: "#B45309", mt: .25 }}>Sensitive: permits viewing every employee's leave calendar.</Typography>}{page.key === "crew_training" && <Typography sx={{ fontSize: 10.5, color: "#B45309", mt: .25 }}>Write controls nomination; Approve grants HR final approval.</Typography>}{page.key === "crew_sports" && <Typography sx={{ fontSize: 10.5, color: "#B45309", mt: .25 }}>Write controls event creation; Approve grants workflow approval authority.</Typography>}{page.key === "user_access" && <Typography sx={{ fontSize: 10.5, color: "#B91C1C", mt: .25 }}>Write permits managing other users' portal access.</Typography>}</Box>
                            <FormControlLabel sx={{ m: 0 }} control={<Checkbox checked={Boolean(access.view)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "view")} />} label={<Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>View</Typography>} />
                            <FormControlLabel sx={{ m: 0 }} control={<Checkbox checked={Boolean(access.write)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "write")} color="success" />} label={<Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>Write</Typography>} />
                            {supportsApproval ? <FormControlLabel sx={{ m: 0 }} control={<Checkbox checked={Boolean(access.approve)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "approve")} color="warning" />} label={<Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>Approve</Typography>} /> : <Typography sx={{ pl: 1.2, fontSize: 11, color: "#CBD5E1" }}>No approval role</Typography>}
                          </Box>;
                        })}
                      </AccordionDetails>
                    </Accordion>;
                  })}
                </Stack>
                {false && <table className="table theme-table mb-0">
                  <thead>
                    <tr>
                      <th>Page / Module</th>
                      <th style={{ width: 110, textAlign: "center" }}>Read / View</th>
                      <th style={{ width: 110, textAlign: "center" }}>Write / Upload</th>
                      <th style={{ width: 110, textAlign: "center" }}>Approve</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.pages.map((page) => {
                      const access = draft[page.key] || {};
                      return (
                        <tr key={page.key}>
                          <td>
                            <Typography sx={{ fontSize: 13, fontWeight: 700 }}>{page.label}</Typography>
                            <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>{page.path}</Typography>
                            {page.key === "leave_calendar_all" && <Typography sx={{ fontSize: 10.5, color: "#B45309", mt: .25 }}>Keep this disabled for normal officers. 50041 has it permanently; enabled users can view every employee's leave calendar.</Typography>}
                            {page.key === "crew_training" && <Typography sx={{ fontSize: 10.5, color: "#B45309", mt: .25 }}>Write = HOD/delegated nomination authority within the reporting department. Approve = HR final approval across every department.</Typography>}
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <Checkbox checked={Boolean(access.view)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "view")} />
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <Checkbox checked={Boolean(access.write)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "write")} color="success" />
                          </td>
                          <td style={{ textAlign: "center" }}>
                            {["crew_threads", "crew_training"].includes(page.key) ? <Checkbox checked={Boolean(access.approve)} disabled={selectedId === "50041"} onChange={() => toggle(page.key, "approve")} color="warning" /> : <Typography sx={{ color: "#CBD5E1" }}>—</Typography>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>}
              </Box>
            </Paper>
          </Box>
        )}
      </Box>
    </AppShell>
  );
}
