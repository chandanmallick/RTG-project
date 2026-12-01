import { Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, g as RefreshCw, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { n as ArrowDown, t as ArrowUp } from "./arrow-up-BE0P9Jn6.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Users } from "./users-B1f1gJvY.js";
// src/pages/crew/MorningPresentationRoster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var monthValue = () => {
	const today = /* @__PURE__ */ new Date();
	return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
};
var unitTypeLabel = {
	department: "Department",
	vertical: "Vertical",
	function: "Function"
};
var groupEntries = (entries = []) => {
	const groups = [];
	const byId = /* @__PURE__ */ new Map();
	entries.forEach((entry, index) => {
		const key = entry.slotId || `manual-${index}`;
		if (!byId.has(key)) {
			const block = {
				slotId: key,
				dates: [],
				employeeId: entry.employeeId || "",
				employeeName: entry.employeeName || "",
				designation: entry.designation || "",
				department: entry.department || "",
				manual: Boolean(entry.manual)
			};
			byId.set(key, block);
			groups.push(block);
		}
		byId.get(key).dates.push({
			date: entry.date,
			day: entry.day
		});
	});
	return groups;
};
function MorningPresentationRoster() {
	const [setup, setSetup] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [month, setMonth] = (0, import_react.useState)(monthValue());
	const [blocks, setBlocks] = (0, import_react.useState)([]);
	const [cycleStateAfter, setCycleStateAfter] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [working, setWorking] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [holidays, setHolidays] = (0, import_react.useState)([]);
	const snapshotRef = (0, import_react.useRef)(null);
	const employees = setup?.employees || [];
	const employeeById = (0, import_react.useMemo)(() => Object.fromEntries(employees.map((item) => [item.id, item])), [employees]);
	const cutoff = (setup?.designations || []).find((item) => item.id === draft?.cutoffDesignationId);
	const organizationUnitOptions = setup?.organizationUnitOptions || [];
	const selectedOrganizationUnits = (0, import_react.useMemo)(() => {
		const selected = new Set(draft?.organizationUnitIds || []);
		return organizationUnitOptions.filter((item) => selected.has(item.id));
	}, [draft?.organizationUnitIds, organizationUnitOptions]);
	const visibleOrganizationUnitOptions = (0, import_react.useMemo)(() => {
		const selected = new Set(draft?.organizationUnitIds || []);
		return organizationUnitOptions.filter((item) => selected.has(item.id) || !(item.ancestorIds || []).some((ancestorId) => selected.has(ancestorId)));
	}, [draft?.organizationUnitIds, organizationUnitOptions]);
	const eligibleEmployees = (0, import_react.useMemo)(() => {
		if (!draft) return [];
		const selectedUnits = new Set(draft.organizationUnitIds || []);
		return employees.filter((employee) => {
			if (employee.isShiftGroupMember) return false;
			const organizationMatch = !selectedUnits.size || (employee.organizationUnitIds || []).some((item) => selectedUnits.has(item));
			const designationMatch = !cutoff?.seniorityOrder || employee.designationSeniority && employee.designationSeniority > cutoff.seniorityOrder;
			return organizationMatch && designationMatch;
		});
	}, [
		cutoff,
		draft,
		employees
	]);
	const setOrganizationUnits = (_, values) => {
		const selectedIds = new Set(values.map((item) => item.id));
		const canonicalIds = values.filter((item) => !(item.ancestorIds || []).some((ancestorId) => selectedIds.has(ancestorId))).map((item) => item.id);
		setDraft((current) => ({
			...current,
			organizationUnitIds: canonicalIds
		}));
	};
	const loadSetup = async () => {
		setLoading(true);
		try {
			const response = await api.get("/presentation-roster/setup");
			setSetup(response.data);
			setDraft(response.data.config);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Presentation setup could not be loaded."
			});
		} finally {
			setLoading(false);
		}
	};
	const loadRoster = async (selectedMonth) => {
		try {
			const roster = (await api.get(`/presentation-roster/${selectedMonth}`)).data?.roster;
			setBlocks(groupEntries(roster?.entries || []));
			setCycleStateAfter(roster?.cycleStateAfter || {});
			setStatus(roster?.status || "");
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Saved roster could not be loaded."
			});
		}
	};
	(0, import_react.useEffect)(() => {
		loadSetup();
	}, []);
	(0, import_react.useEffect)(() => {
		loadRoster(month);
	}, [month]);
	(0, import_react.useEffect)(() => {
		const year = Number(month.split("-")[0]);
		api.get(`/Training_holiday/holiday/${year}`).then(({ data }) => setHolidays(data || [])).catch(() => setHolidays([]));
	}, [month]);
	const participantIds = draft?.participantIds || [];
	const excluded = new Set(draft?.excludedIds || []);
	const participants = participantIds.map((id) => employeeById[id]).filter(Boolean);
	const calendarRows = (0, import_react.useMemo)(() => {
		const [year, monthNumber] = month.split("-").map(Number);
		if (!year || !monthNumber) return [];
		const assignmentByDate = new Map(blocks.flatMap((block) => block.dates.map((item) => [item.date, block])));
		const holidayByDate = new Map(holidays.map((item) => [item.date, item.holidayName || "Holiday"]));
		const numberOfDays = new Date(year, monthNumber, 0).getDate();
		return Array.from({ length: numberOfDays }, (_, index) => {
			const dayNumber = index + 1;
			const dateValue = `${year}-${String(monthNumber).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;
			const currentDate = new Date(year, monthNumber - 1, dayNumber);
			return {
				date: dateValue,
				shortDate: `${String(dayNumber).padStart(2, "0")}.${String(monthNumber).padStart(2, "0")}.${String(year).slice(-2)}`,
				displayDate: currentDate.toLocaleDateString("en-IN", {
					weekday: "long",
					day: "2-digit",
					month: "long",
					year: "numeric"
				}),
				employeeName: assignmentByDate.get(dateValue)?.employeeName || "",
				holidayName: holidayByDate.get(dateValue) || ""
			};
		});
	}, [
		blocks,
		holidays,
		month
	]);
	const useEligiblePool = () => {
		setDraft((current) => ({
			...current,
			participantIds: eligibleEmployees.map((item) => item.id),
			excludedIds: (current.excludedIds || []).filter((id) => eligibleEmployees.some((item) => item.id === id))
		}));
	};
	const moveParticipant = (index, direction) => {
		setDraft((current) => {
			const next = [...current.participantIds || []];
			const target = index + direction;
			if (target < 0 || target >= next.length) return current;
			[next[index], next[target]] = [next[target], next[index]];
			return {
				...current,
				participantIds: next
			};
		});
	};
	const toggleExcluded = (employeeId) => {
		setDraft((current) => {
			const values = new Set(current.excludedIds || []);
			if (values.has(employeeId)) values.delete(employeeId);
			else values.add(employeeId);
			return {
				...current,
				excludedIds: [...values]
			};
		});
	};
	const saveCycle = async () => {
		setWorking(true);
		try {
			const response = await api.put("/presentation-roster/setup", draft);
			setDraft(response.data.config);
			setSetup((current) => ({
				...current,
				config: response.data.config
			}));
			setNotice({
				severity: "success",
				text: "Cycle, filters, exclusions and order saved."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Cycle could not be saved."
			});
		} finally {
			setWorking(false);
		}
	};
	const generate = async () => {
		setWorking(true);
		try {
			const response = await api.post("/presentation-roster/generate", {
				month,
				participantIds: draft.participantIds,
				excludedIds: draft.excludedIds,
				skipHolidays: draft.skipHolidays
			});
			setBlocks(groupEntries(response.data.entries));
			setCycleStateAfter(response.data.cycleStateAfter || {});
			setStatus("DRAFT");
			setNotice({
				severity: "success",
				text: "Monthly two-working-day cycle generated. You can now shift any block manually."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Roster could not be generated."
			});
		} finally {
			setWorking(false);
		}
	};
	const setBlockEmployee = (index, employeeId) => {
		const employee = employeeById[employeeId];
		if (!employee) return;
		setBlocks((current) => current.map((block, blockIndex) => blockIndex === index ? {
			...block,
			employeeId,
			employeeName: employee.name,
			designation: employee.designation,
			department: (employee.departments || []).join(", "),
			manual: true
		} : block));
	};
	const shiftBlock = (index, direction) => {
		setBlocks((current) => {
			const next = current.map((item) => ({
				...item,
				manual: true
			}));
			const target = index + direction;
			if (target < 0 || target >= next.length) return current;
			const first = {
				employeeId: next[index].employeeId,
				employeeName: next[index].employeeName,
				designation: next[index].designation,
				department: next[index].department
			};
			const second = {
				employeeId: next[target].employeeId,
				employeeName: next[target].employeeName,
				designation: next[target].designation,
				department: next[target].department
			};
			Object.assign(next[index], second);
			Object.assign(next[target], first);
			return next;
		});
	};
	const flattenEntries = () => blocks.flatMap((block) => block.dates.map((item) => ({
		...item,
		slotId: block.slotId,
		employeeId: block.employeeId,
		employeeName: block.employeeName,
		designation: block.designation,
		department: block.department,
		manual: block.manual
	})));
	const captureSnapshot = async ({ download = false } = {}) => {
		if (!snapshotRef.current || !blocks.length) return "";
		const dataUrl = (await (0, import_html2canvas.default)(snapshotRef.current, {
			backgroundColor: "#FFFFFF",
			scale: 2,
			useCORS: true,
			logging: false
		})).toDataURL("image/png");
		if (download) {
			const link = document.createElement("a");
			link.href = dataUrl;
			link.download = `Morning_Presentation_Roster_${month}.png`;
			link.click();
		}
		return dataUrl;
	};
	const downloadSnapshot = async () => {
		try {
			await captureSnapshot({ download: true });
			setNotice({
				severity: "success",
				text: "Morning Presentation roster snapshot downloaded."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.message || "Snapshot could not be generated."
			});
		}
	};
	const saveRoster = async (publish = false) => {
		setWorking(true);
		try {
			const snapshotDataUrl = publish ? await captureSnapshot() : "";
			const response = await api.put(`/presentation-roster/${month}`, {
				status: publish ? "PUBLISHED" : "DRAFT",
				entries: flattenEntries(),
				participantIds: draft.participantIds,
				cycleStateAfter,
				snapshotDataUrl
			});
			setStatus(response.data.roster?.status || (publish ? "PUBLISHED" : "DRAFT"));
			const mail = response.data.mail;
			const mailSummary = mail?.status === "sent" ? ` Mail sent to ${mail.recipientCount} employee(s)${mail.snapshotAttached ? " with the roster snapshot" : ""}.` : publish && mail ? ` Mail status: ${mail.status}${mail.error ? ` (${mail.error})` : ""}.` : "";
			setNotice({
				severity: "success",
				text: publish ? `Monthly roster published and the next cycle position was saved.${mailSummary}` : "Draft roster saved."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Roster could not be saved."
			});
		} finally {
			setWorking(false);
		}
	};
	if (loading || !draft) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			py: 10,
			display: "grid",
			placeItems: "center"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 2
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				sx: {
					p: 2.5,
					color: "#fff",
					borderRadius: 3,
					background: "linear-gradient(105deg,#08103A 0%,#0057B7 72%,#0F8EDB 100%)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					justifyContent: "space-between",
					alignItems: { md: "center" },
					gap: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: "CREW DEVELOPMENT",
							size: "small",
							sx: {
								mb: 1,
								color: "#fff",
								border: "1px solid rgba(255,255,255,.5)",
								background: "rgba(255,255,255,.12)",
								fontWeight: 900
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 25,
								fontWeight: 950
							},
							children: "Morning Presentation Roster"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .4,
								fontSize: 13,
								opacity: .9
							},
							children: "Monthly cyclic presentation duty with consecutive two-working-day assignments."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							type: "month",
							size: "small",
							value: month,
							onChange: (event) => setMonth(event.target.value),
							sx: {
								background: "#fff",
								borderRadius: 2,
								minWidth: 170
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: status || "NOT SAVED",
							sx: {
								color: "#fff",
								fontWeight: 900,
								border: "1px solid rgba(255,255,255,.55)"
							},
							variant: "outlined"
						})]
					})]
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				children: notice.text
			}),
			(setup.unmatchedHistoricalNames || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "warning",
				children: [
					"Historical names not found in Employee Master: ",
					setup.unmatchedHistoricalNames.join(", "),
					". Add or correct these employees before including them in the cycle."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: {
					p: 2.2,
					border: "1px solid #CFE8DE"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						alignItems: "center",
						spacing: 1,
						mb: 1.8,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							size: 19,
							color: "#03624C"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: { fontWeight: 950 },
							children: "Cycle eligibility and order"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12
							},
							children: "Choose departments, verticals or functions and a designation boundary. Active shift-group members and the boundary designation itself are excluded."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								lg: "1.4fr .8fr auto"
							},
							gap: 1.5,
							alignItems: "start"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
								multiple: true,
								options: visibleOrganizationUnitOptions,
								value: selectedOrganizationUnits,
								onChange: setOrganizationUnits,
								getOptionLabel: (option) => option.name || "",
								isOptionEqualToValue: (option, value) => option.id === value.id,
								groupBy: (option) => unitTypeLabel[option.unitType] || option.unitType,
								renderOption: (props, option) => /* @__PURE__ */ (0, import_react.createElement)("li", {
									...props,
									key: option.id
								}, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800
									},
									children: option.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: unitTypeLabel[option.unitType] || option.unitType
								})] })),
								renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									...params,
									size: "small",
									label: "Eligible organization units"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								size: "small",
								fullWidth: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Eligible below designation" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									label: "Eligible below designation",
									value: draft.cutoffDesignationId || "",
									onChange: (event) => setDraft((current) => ({
										...current,
										cutoffDesignationId: event.target.value
									})),
									children: (setup.designations || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: item.id,
										children: [
											item.seniorityOrder || "-",
											" · ",
											item.name
										]
									}, item.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: useEligiblePool,
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
								sx: {
									minHeight: 40,
									fontWeight: 900
								},
								children: "Apply filters"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						alignItems: "center",
						mt: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							size: "small",
							checked: draft.skipHolidays !== false,
							onChange: (event) => setDraft((current) => ({
								...current,
								skipHolidays: event.target.checked
							}))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 800
							},
							children: "Skip active holidays from Holiday Master"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							mt: 2,
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								lg: "repeat(2,minmax(0,1fr))"
							},
							gap: 1
						},
						children: participants.map((employee, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: "42px minmax(0,1fr) auto auto auto",
								alignItems: "center",
								gap: .7,
								p: .8,
								border: "1px solid #D7E9E3",
								borderRadius: 2,
								background: excluded.has(employee.id) ? "#F8FAFC" : "#F1FBF7",
								opacity: excluded.has(employee.id) ? .65 : 1
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									label: index + 1,
									size: "small",
									sx: {
										fontWeight: 900,
										color: "#0057B7"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { minWidth: 0 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										noWrap: true,
										sx: {
											fontSize: 12.5,
											fontWeight: 900
										},
										children: employee.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										noWrap: true,
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: [
											employee.designation,
											" · ",
											(employee.departments || []).join(", ") || "Department not mapped"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									size: "small",
									onClick: () => moveParticipant(index, -1),
									disabled: index === 0,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 15 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									size: "small",
									onClick: () => moveParticipant(index, 1),
									disabled: index === participants.length - 1,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 15 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									spacing: .2,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: excluded.has(employee.id),
										onChange: () => toggleExcluded(employee.id)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10.5,
											fontWeight: 800
										},
										children: "Exclude"
									})]
								})
							]
						}, employee.id))
					}),
					!participants.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "warning",
						sx: { mt: 2 },
						children: "No employee is in the cycle. Apply the filters or review employee department/designation mappings."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						justifyContent: "flex-end",
						mt: 2,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: saveCycle,
							disabled: working,
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
							sx: { fontWeight: 900 },
							children: "Save cycle"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: {
					overflow: "hidden",
					border: "1px solid #C7DDF8"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 2,
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							gap: 1.5,
							flexWrap: "wrap",
							background: "#F4F8FE"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: 1,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
								size: 18,
								color: "#0057B7"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontWeight: 950 },
								children: "Monthly assignments"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .3,
								color: "#64748B",
								fontSize: 11.5
							},
							children: "Use arrows to shift complete two-day blocks, or select a different employee for a requested manual change."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: generate,
									disabled: working || !participants.length,
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }),
									sx: { fontWeight: 900 },
									children: "Generate month"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: downloadSnapshot,
									disabled: working || !blocks.length,
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									sx: { fontWeight: 900 },
									children: "Download snapshot"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => saveRoster(false),
									disabled: working || !blocks.length,
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
									sx: { fontWeight: 900 },
									children: "Save draft"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => saveRoster(true),
									disabled: working || !blocks.length,
									variant: "contained",
									color: "success",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 16 }),
									sx: { fontWeight: 900 },
									children: "Publish"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						"data-crew-table-tools": "off",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							sx: { background: "#EAF2FF" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Order" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Presentation dates" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Designation / Department" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									children: "Shift block"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [blocks.map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: index + 1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: block.dates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${item.date} · ${item.day.slice(0, 3)}`,
									sx: {
										mr: .5,
										my: .2,
										fontWeight: 800,
										background: "#EEF6FF",
										color: "#0057B7"
									}
								}, item.date)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 260 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										size: "small",
										fullWidth: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
											value: block.employeeId,
											onChange: (event) => setBlockEmployee(index, event.target.value),
											children: participants.filter((item) => !excluded.has(item.id)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
												value: item.id,
												children: [
													item.name,
													" · ",
													item.designation
												]
											}, item.id))
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 800
									},
									children: block.designation || "-"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: [block.department || "Department not mapped", block.manual ? " · Manually changed" : ""]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									align: "right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										onClick: () => shiftBlock(index, -1),
										disabled: index === 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 16 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										onClick: () => shiftBlock(index, 1),
										disabled: index === blocks.length - 1,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 16 })
									})]
								})
							]
						}, block.slotId)), !blocks.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 5,
							align: "center",
							sx: {
								py: 6,
								color: "#64748B"
							},
							children: "Select the month and generate the presentation cycle."
						}) })] })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							p: 2,
							background: "#EEF4FA",
							borderTop: "1px solid #C7DDF8"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							ref: snapshotRef,
							sx: {
								width: "100%",
								maxWidth: 980,
								mx: "auto",
								p: 2.2,
								background: "#FFFFFF",
								border: "1px solid #B9D5F7",
								borderRadius: 2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mb: 1.5,
									textAlign: "center",
									color: "#0B2A6F",
									fontSize: 18,
									fontWeight: 950
								},
								children: [
									"Morning Presentation Roster from ",
									calendarRows[0]?.shortDate || "-",
									"-",
									calendarRows[calendarRows.length - 1]?.shortDate || "-"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								"data-crew-table-tools": "off",
								sx: { border: "1px solid #C7DDF8" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { background: "#EAF2FF" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 950 },
										children: "Employee"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 950 },
										children: "Presentation date"
									})]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: calendarRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									title: row.holidayName || void 0,
									sx: {
										background: row.holidayName ? "#E9D5FF" : row.employeeName ? "#FFFFFF" : "#F8FAFC",
										borderLeft: row.holidayName ? "4px solid #A855F7" : void 0
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: {
											py: .55,
											fontWeight: row.employeeName ? 800 : 500
										},
										children: [row.employeeName, row.holidayName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: "Holiday",
											sx: {
												ml: 1,
												height: 19,
												background: "#F3E8FF",
												color: "#6B21A8",
												border: "1px solid #A855F7",
												fontWeight: 900
											}
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: {
											py: .55,
											color: row.holidayName ? "#6B21A8" : void 0,
											fontWeight: row.holidayName ? 800 : void 0
										},
										children: [row.displayDate, row.holidayName ? ` · ${row.holidayName}` : ""]
									})]
								}, row.date)) })]
							})]
						})
					})
				]
			})
		]
	});
}
export { MorningPresentationRoster as default };
