import React, { useState, useEffect } from "react";
import api from "./api";

import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  Autocomplete,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  MenuItem
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ShiftTimeline from "./ShiftTimeline";
import HistoricalBackfillCard from "./HistoricalBackfillCard";

export default function ShiftHistoryAdmin() {

  const [data, setData] = useState([]);
  const [timelineData, setTimelineData] = useState([]);
  const [file, setFile] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [totalDays, setTotalDays] = useState(0);
  const [allEmployees, setAllEmployees] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("combined");

  useEffect(() => {
    fetchAll();
    api.get("/leave/employees")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : (res.data?.employees || []);
        setAllEmployees(
          list
            .map((e) => ({
              employeeId: String(e.employeeId || e.userId || "").trim(),
              name: String(e.name || e.employeeId || "").trim(),
              department: String(e.department || "").trim(),
              groupName: String(e.groupName || "").trim(),
            }))
            .filter((e) => e.employeeId)
        );
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    updateTimeline();
  }, [selectedEmp, data]);

  const updateTimeline = () => {

    if (!selectedEmp) {
      setTimelineData([]);
      setTotalDays(0);
      return;
    }

    const filtered = data.filter(
      d => d.employeeId === selectedEmp.employeeId
    );

    // âœ… CLEAN CALL
    setTotalDays(calculateTotalDays(filtered));

    const formatted = filtered.map(r => ({
      group: r.groupName,
      start: new Date(r.startDate).getTime(),
      end: r.endDate
        ? new Date(r.endDate).getTime()
        : new Date().getTime(),
      startDate: r.startDate,
      endDate: r.endDate || "Present"
    }));

    setTimelineData(formatted);
  };

  // ================= FETCH =================
  const fetchAll = async () => {
    try {
      const res = await api.get("/roster/shift-history/all");
      setData(res.data);

      let filtered = [];

      if (selectedEmp) {
        filtered = res.data.filter(
          d => d.employeeId === selectedEmp.employeeId
        );
      }

      const formatted = filtered.map(r => ({
        group: r.groupName,
        start: new Date(r.startDate).getTime(),
        end: r.endDate
          ? new Date(r.endDate).getTime()
          : new Date().getTime(),
        startDate: r.startDate,
        endDate: r.endDate || "Present"
      }));

      setTimelineData(formatted);

    } catch (err) {
      console.error(err);
    }
  };

  // ================= HANDLE CHANGE =================
  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    setData(updated);
  };

  // ================= SAVE =================
  const handleSave = async () => {
    try {
      await api.post("/roster/shift-history/upload", data);
      alert("Saved successfully");
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  // ================= UPLOAD =================
  const handleUpload = async () => {
    if (!file) {
      alert("Select file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post("/roster/shift-history/upload-excel", formData);
      alert("Uploaded successfully");
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (index) => {
    try {
      const row = data[index];

      await api.delete(`/roster/shift-history/${row._id}`);

      fetchAll(); // reload
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const employeeList = [
    ...new Map(
      data.map(item => [
        item.employeeId,
        {
          employeeId: item.employeeId,
          name: item.name
        }
      ])
    ).values()
  ];

  // ================= Total day claculation =================

  const calculateTotalDays = (records) => {

    let total = 0;

    records.forEach(r => {

      if (!r.startDate) return;

      const start = new Date(r.startDate);
      const end = r.endDate
        ? new Date(r.endDate)
        : new Date(); // ongoing

      const diff = Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
      ) + 1;

      if (diff > 0) total += diff;
    });

    return total;
  };

  const formatDuration = (days) => {
    if (!days || days <= 0) return "0 Days";

    const years = Math.floor(days / 365);
    const remainingDaysAfterYears = days % 365;

    const months = Math.floor(remainingDaysAfterYears / 30);
    const remainingDays = remainingDaysAfterYears % 30;

    let result = "";

    if (years > 0) result += `${years} Yr `;
    if (months > 0) result += `${months} Mo `;
    if (remainingDays > 0) result += `${remainingDays} Days`;

    return result.trim();
  };

  const normQuery = searchQuery.trim().toLowerCase();
  const indexedRows = data
    .map((row, origIndex) => ({ row, origIndex }))
    .filter(({ row }) => {
      if (!normQuery) return true;
      return (
        String(row.employeeId || "").toLowerCase().includes(normQuery) ||
        String(row.name || "").toLowerCase().includes(normQuery) ||
        String(row.groupName || "").toLowerCase().includes(normQuery)
      );
    });

  const handleExportExcel = async () => {
    try {
      const res = await api.get("/roster/shift-history/export-excel", {
        params: { search: searchQuery || "" },
        responseType: "blob",
      });
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Shift_History_Combined_and_Spans.xlsx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Excel export failed");
    }
  };

  const combinedRows = (() => {
    const map = new Map();
    // Seed all employees so 0-day employees are included
    allEmployees.forEach((emp) => {
      map.set(emp.employeeId, {
        employeeId: emp.employeeId,
        name: emp.name,
        spans: [],
        isActive: false,
        latestGroup: emp.groupName || "",
        latestStart: "",
      });
    });
    data.forEach((row) => {
      const eid = String(row.employeeId || "").trim() || String(row.name || "").trim();
      if (!eid) return;
      if (!map.has(eid)) {
        map.set(eid, {
          employeeId: row.employeeId,
          name: row.name,
          spans: [],
          isActive: false,
          latestGroup: row.groupName || "",
          latestStart: row.startDate || "",
        });
      }
      const entry = map.get(eid);
      entry.spans.push(row);
      if (row.isActive || !row.endDate) entry.isActive = true;
      if (String(row.startDate || "") >= String(entry.latestStart || "")) {
        entry.latestStart = row.startDate || "";
        entry.latestGroup = row.groupName || entry.latestGroup;
      }
    });
    return Array.from(map.values())
      .filter((entry) => {
        if (!normQuery) return true;
        return (
          String(entry.employeeId || "").toLowerCase().includes(normQuery) ||
          String(entry.name || "").toLowerCase().includes(normQuery) ||
          String(entry.latestGroup || "").toLowerCase().includes(normQuery)
        );
      })
      .map((entry) => {
        entry.spans.sort((a, b) => String(a.startDate || "").localeCompare(String(b.startDate || "")));
        const days = calculateTotalDays(entry.spans);
        return { ...entry, totalDays: days };
      })
      .sort((a, b) => b.totalDays - a.totalDays || String(a.name || "").localeCompare(String(b.name || "")));
  })();

  return (
    <Box sx={{ p: 3 }}>

      {/* HEADER */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
          color: "white"
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Shift History Management
        </Typography>
      </Paper>

      {/* ================= UPLOAD ================= */}
      <Accordion defaultExpanded sx={{ mb: 3, borderRadius: 3 }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            background: "linear-gradient(90deg,#1565c0,#42a5f5)",
            color: "white"
          }}
        >
          <Typography fontWeight="bold">Upload Shift History</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>

            <Button variant="contained" component="label">
              Upload Excel
              <input
                type="file"
                hidden
                accept=".xlsx,.xls"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </Button>

            <Button variant="contained" color="success" onClick={handleUpload}>
              Upload & Process
            </Button>

            <Button
              variant="outlined"
              onClick={() =>
                setData(prev => [
                  ...prev,
                  {
                    employeeId: "",
                    name: "",
                    groupName: "",
                    startDate: "",
                    endDate: "",
                    isActive: true
                  }
                ])
              }
            >
              Add Row
            </Button>

            <Button variant="contained" onClick={handleSave}>
              Save All
            </Button>

          </Box>
        </AccordionDetails>
      </Accordion>

      {/* ================= TABLE ================= */}
      <Accordion defaultExpanded sx={{ mb: 3, borderRadius: 3 }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            background: "linear-gradient(90deg,#2e7d32,#66bb6a)",
            color: "white"
          }}
        >
          <Typography fontWeight="bold">Shift History Table</Typography>
        </AccordionSummary>

        <AccordionDetails>

          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ md: "center" }}
            spacing={1.5}
            sx={{ mb: 2 }}
          >
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
              <TextField
                size="small"
                label="Search Name / Emp ID / Group"
                value={searchInput}
                onChange={(e) => {
                  const v = e.target.value;
                  setSearchInput(v);
                  if (!v.trim()) setSearchQuery("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSearchQuery(searchInput);
                }}
                sx={{ width: { xs: "100%", sm: 280 } }}
              />
              <Button variant="contained" size="small" onClick={() => setSearchQuery(searchInput)}>
                Search
              </Button>
              {searchQuery && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setSearchInput("");
                    setSearchQuery("");
                  }}
                >
                  Clear
                </Button>
              )}
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
              <Button variant="outlined" color="success" size="small" onClick={handleExportExcel}>
                Download Excel (2 Sheets)
              </Button>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={viewMode}
                onChange={(_, val) => val && setViewMode(val)}
              >
                <ToggleButton value="combined">Combined Total ({combinedRows.length})</ToggleButton>
                <ToggleButton value="spans">All Spans ({indexedRows.length})</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
          </Stack>

          {viewMode === "combined" ? (
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                  <TableCell sx={{ fontWeight: 700 }}>Emp ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Current Group</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Shift Spans</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Total Days</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Total Duration</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>In Shift</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Timeline</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {combinedRows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 3, color: "text.secondary" }}>
                      No matching shift records found.
                    </TableCell>
                  </TableRow>
                ) : (
                  combinedRows.map((entry) => (
                    <TableRow key={entry.employeeId} hover>
                      <TableCell>{entry.employeeId}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{entry.name}</TableCell>
                      <TableCell>{entry.latestGroup || "-"}</TableCell>
                      <TableCell>
                        {entry.spans.length === 0 ? (
                          <Typography variant="caption" color="text.secondary">-</Typography>
                        ) : (
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                          {entry.spans.map((sp, si) => (
                            <Chip
                              key={si}
                              size="small"
                              variant="outlined"
                              color={sp.isActive || !sp.endDate ? "success" : "default"}
                              label={`${sp.startDate} → ${sp.endDate || "Present"}`}
                              sx={{ fontSize: 11 }}
                            />
                          ))}
                        </Stack>
                        )}
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>{entry.totalDays}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#1B5E20" }}>
                        {formatDuration(entry.totalDays)}
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={entry.isActive ? "Yes" : "No"}
                          color={entry.isActive ? "success" : "default"}
                          variant={entry.isActive ? "filled" : "outlined"}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          variant="text"
                          onClick={() =>
                            setSelectedEmp({ employeeId: entry.employeeId, name: entry.name })
                          }
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                  <TableCell sx={{ fontWeight: 700 }}>Emp ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Group</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Start</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>End</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Active</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {indexedRows.map(({ row, origIndex: i }) => (
                  <TableRow key={row._id || i} hover>

                    {/* EMP ID */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          value={row.employeeId}
                          onChange={(e) =>
                            handleChange(i, "employeeId", e.target.value)
                          }
                          size="small"
                        />
                      ) : row.employeeId}
                    </TableCell>

                    {/* NAME */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          value={row.name}
                          onChange={(e) =>
                            handleChange(i, "name", e.target.value)
                          }
                          size="small"
                        />
                      ) : row.name}
                    </TableCell>

                    {/* GROUP */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          value={row.groupName}
                          onChange={(e) =>
                            handleChange(i, "groupName", e.target.value)
                          }
                          size="small"
                        />
                      ) : row.groupName}
                    </TableCell>

                    {/* START */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          type="date"
                          value={row.startDate}
                          onChange={(e) =>
                            handleChange(i, "startDate", e.target.value)
                          }
                          size="small"
                        />
                      ) : row.startDate}
                    </TableCell>

                    {/* END */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          type="date"
                          value={row.endDate || ""}
                          onChange={(e) =>
                            handleChange(i, "endDate", e.target.value)
                          }
                          size="small"
                        />
                      ) : row.endDate || "Present"}
                    </TableCell>

                    {/* ACTIVE */}
                    <TableCell>
                      {editIndex === i ? (
                        <TextField
                          select
                          value={row.isActive}
                          onChange={(e) =>
                            handleChange(i, "isActive", e.target.value === "true")
                          }
                          size="small"
                        >
                          <MenuItem value="true">Yes</MenuItem>
                          <MenuItem value="false">No</MenuItem>
                        </TextField>
                      ) : row.isActive ? "Yes" : "No"}
                    </TableCell>

                    {/* ACTION */}
                    <TableCell>
                      {editIndex === i ? (
                        <Button
                          onClick={async () => {
                            try {
                              const target = data[i];

                              await api.put(`/roster/shift-history/${target._id}`, target);

                              setEditIndex(null);
                              fetchAll();
                            } catch (err) {
                              console.error(err);
                              alert("Update failed");
                            }
                          }}
                          color="success"
                        >
                          Save
                        </Button>
                      ) : (
                        <Button onClick={() => setEditIndex(i)}>
                          Edit
                        </Button>
                      )}

                      <Button color="error" onClick={() => handleDelete(i)}>
                        Delete
                      </Button>
                    </TableCell>

                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

        </AccordionDetails>
      </Accordion>

      {/* ================= TIMELINE ================= */}
      <Accordion defaultExpanded sx={{ borderRadius: 3 }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            background: "linear-gradient(90deg,#6a1b9a,#ab47bc)",
            color: "white"
          }}
        >
          <Typography fontWeight="bold">
            Employee Shift Timeline
          </Typography>
        </AccordionSummary>

        <AccordionDetails>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 3 }}>

            <Autocomplete
              options={employeeList}
              getOptionLabel={(o) => `${o.name} (${o.employeeId})`}
              onChange={(e, val) => setSelectedEmp(val)}
              renderInput={(params) => (
                <TextField {...params} label="Select Employee" />
              )}
              sx={{ width: 300 }}
            />

            {selectedEmp && (
              <Paper
                sx={{
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  background: "#f5f5f5"
                }}
              >
                <Typography variant="subtitle2" color="text.secondary">
                  Total Shift Duration
                </Typography>

                <Typography variant="h6" fontWeight="bold">
                  {formatDuration(totalDays)}
                </Typography>
              </Paper>
            )}

          </Box>

          {selectedEmp ? (
            <ShiftTimeline
              data={timelineData}
              height={350}
              chartId="adminTimeline"
            />
          ) : (
            <Typography color="text.secondary">
              Select an employee to view timeline
            </Typography>
          )}

        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ mt: 2 }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography fontWeight="bold">
            Historical Roster / Leave / Training / Replacement Backfill (Excel Upload)
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <HistoricalBackfillCard />
        </AccordionDetails>
      </Accordion>

    </Box>
  );
}
