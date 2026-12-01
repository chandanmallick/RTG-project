import { Jn as __toESM, Jt as Paper, Nt as Chip, St as Box, T as Database, Un as require_react, V as axios, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _t as Checkbox, k as ChevronDown, m as Search, n as AppShell, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { n as AccordionDetails, r as Accordion, t as AccordionSummary } from "./AccordionSummary-DJ-YVOnS.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { t as Copy } from "./copy-W7Ke-NNm.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as Users } from "./users-B1f1gJvY.js";
// src/pages/UserAccessControl.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BASE_URL = "/api";
var authHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem("portalToken") || ""}` });
var ACCESS_GROUPS = [
	{
		key: "home",
		label: "Homepage & dashboards",
		note: "Landing dashboards and PSP operational views",
		pages: [
			"rtg_dashboard",
			"psp_dashboard",
			"psp_report_checking"
		]
	},
	{
		key: "analytics",
		label: "Analytics & data",
		note: "Analysis, validation, schedules and system data",
		pages: [
			"frequency_report",
			"data_validation",
			"outage_analysis",
			"mis_report",
			"nldc_plots",
			"schedule_data"
		]
	},
	{
		key: "reports",
		label: "Report preparation",
		note: "Operational, reliability and historical reports",
		pages: [
			"dso_evening_report",
			"sri_report",
			"dso_morning_report",
			"psp_highlights_report",
			"plant_deviation_report",
			"old_logbook"
		]
	},
	{
		key: "crew",
		label: "Crew management",
		note: "Calendar, roster, leave, replacement and team workflows",
		pages: [
			"crew_dashboard",
			"crew_calendar",
			"crew_compact_matrix",
			"crew_roster",
			"crew_presentation",
			"crew_leave",
			"crew_sports",
			"crew_replacement",
			"crew_training",
			"crew_threads",
			"crew_reports"
		]
	},
	{
		key: "crew_admin",
		label: "Crew administration",
		note: "Sensitive crew masters, setup and special permissions",
		pages: [
			"leave_calendar_all",
			"leave_master_delete",
			"crew_setup",
			"crew_employees",
			"crew_admin"
		]
	},
	{
		key: "portal_admin",
		label: "Portal administration",
		note: "Database, configuration, access and audit controls",
		pages: [
			"database_sync",
			"psp_admin",
			"user_access",
			"mail_settings",
			"audit_trail",
			"admin_leave_duty_report"
		]
	},
	{
		key: "account",
		label: "Personal account",
		note: "Employee self-service profile",
		pages: ["profile"]
	}
];
function UserAccessControl() {
	const [data, setData] = (0, import_react.useState)({
		pages: [],
		users: []
	});
	const [selectedId, setSelectedId] = (0, import_react.useState)("50041");
	const [draft, setDraft] = (0, import_react.useState)({});
	const [query, setQuery] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [copySourceId, setCopySourceId] = (0, import_react.useState)("");
	const [copiedFrom, setCopiedFrom] = (0, import_react.useState)(null);
	const [profileFields, setProfileFields] = (0, import_react.useState)({
		availableFields: [],
		enabledFields: []
	});
	const [savingProfileFields, setSavingProfileFields] = (0, import_react.useState)(false);
	const [grantingScheduleData, setGrantingScheduleData] = (0, import_react.useState)(false);
	const profileFieldLabels = {
		name: "Name",
		nameHindi: "Name (Hindi)",
		designation: "Designation",
		designationHindi: "Designation (Hindi)",
		phone: "Mobile number",
		gmail: "Mail ID",
		profilePhoto: "Profile photo",
		password: "Change password"
	};
	const load = async () => {
		setLoading(true);
		try {
			const [{ data: payload }, { data: fieldSettings }] = await Promise.all([axios.get(`${BASE_URL}/crew/auth/admin/access`, { headers: authHeaders() }), axios.get(`${BASE_URL}/crew/profile/edit-settings`, { headers: authHeaders() })]);
			setData(payload);
			setProfileFields(fieldSettings || {
				availableFields: [],
				enabledFields: []
			});
			const first = payload.users.find((item) => item.userId === selectedId) || payload.users[0];
			if (first) {
				setSelectedId(first.userId);
				setDraft(first.permissions || {});
			}
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const selected = data.users.find((item) => item.userId === selectedId);
	const filteredUsers = (0, import_react.useMemo)(() => data.users.filter((item) => `${item.userId} ${item.name || ""} ${item.designation || ""}`.toLowerCase().includes(query.toLowerCase())), [data.users, query]);
	const copySource = data.users.find((item) => item.userId === copySourceId) || null;
	const copyOptions = (0, import_react.useMemo)(() => data.users.filter((item) => item.userId !== selectedId), [data.users, selectedId]);
	const groupedPages = (0, import_react.useMemo)(() => ACCESS_GROUPS.map((group) => ({
		...group,
		items: group.pages.map((key) => data.pages.find((page) => page.key === key)).filter(Boolean)
	})).filter((group) => group.items.length), [data.pages]);
	const accessSummary = (0, import_react.useMemo)(() => data.pages.reduce((summary, page) => {
		const access = draft[page.key] || {};
		if (access.view) summary.view += 1;
		if (access.write) summary.write += 1;
		if (access.approve) summary.approve += 1;
		return summary;
	}, {
		view: 0,
		write: 0,
		approve: 0
	}), [data.pages, draft]);
	const chooseUser = (item) => {
		setSelectedId(item.userId);
		setDraft(item.permissions || {});
		setMessage("");
		setCopySourceId("");
		setCopiedFrom(null);
	};
	const copyAccess = () => {
		if (!copySource || selectedId === "50041") return;
		const permissions = Object.fromEntries(data.pages.map((page) => {
			const sourceAccess = copySource.permissions?.[page.key] || {};
			const write = Boolean(sourceAccess.write);
			const hasApprovalRight = [
				"crew_threads",
				"crew_training",
				"crew_sports"
			].includes(page.key);
			const approve = hasApprovalRight && Boolean(sourceAccess.approve);
			return [page.key, {
				view: Boolean(sourceAccess.view) || write || approve,
				write,
				...hasApprovalRight ? { approve } : {}
			}];
		}));
		setDraft(permissions);
		setCopiedFrom(copySource);
		setMessage("");
	};
	const toggle = (key, field) => {
		if (selectedId === "50041") return;
		setDraft((current) => {
			const next = { ...current[key] || {
				view: false,
				write: false
			} };
			next[field] = !next[field];
			if (field === "write" && next.write) next.view = true;
			if (field === "approve" && next.approve) next.view = true;
			if (field === "view" && !next.view) next.write = false;
			if (field === "view" && !next.view) next.approve = false;
			return {
				...current,
				[key]: next
			};
		});
	};
	const setGroupAccess = (pages, field, enabled) => {
		if (selectedId === "50041") return;
		setDraft((current) => {
			const next = { ...current };
			pages.forEach((page) => {
				const access = { ...next[page.key] || {
					view: false,
					write: false
				} };
				access[field] = enabled;
				if (field === "write" && enabled) access.view = true;
				if (field === "view" && !enabled) {
					access.write = false;
					access.approve = false;
				}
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
				users: current.users.map((item) => item.userId === selectedId ? {
					...item,
					permissions: saved.permissions
				} : item)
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
			setProfileFields((current) => ({
				...current,
				...saved
			}));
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
			const { data: result } = await axios.put(`${BASE_URL}/crew/auth/admin/access/page/schedule_data/all`, { view: true }, { headers: authHeaders() });
			setData((current) => ({
				...current,
				users: current.users.map((item) => ({
					...item,
					permissions: {
						...item.permissions || {},
						schedule_data: {
							view: true,
							write: Boolean(item.permissions?.schedule_data?.write) || item.userId === "50041"
						}
					}
				}))
			}));
			setDraft((current) => ({
				...current,
				schedule_data: {
					view: true,
					write: Boolean(current.schedule_data?.write) || selectedId === "50041"
				}
			}));
			setMessage(`Schedule Data access granted to ${result.updatedUsers || 0} active users.`);
		} catch (error) {
			setErrorMessage(error.response?.data?.detail || "Schedule Data access could not be granted.");
		} finally {
			setGrantingScheduleData(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		className: "ui-kit-page",
		sx: {
			display: "grid",
			gap: 2.5
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: {
					p: 3,
					display: "flex",
					alignItems: "center",
					gap: 2
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: 46,
							height: 46,
							borderRadius: 2,
							display: "grid",
							placeItems: "center",
							color: "#0057B7",
							background: "#E8F1FB"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 24 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "h5",
							sx: { fontWeight: 800 },
							children: "User Access Control"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 13
							},
							children: "Assign page-level access. Crew Notices has separate Read, Upload and Approve document rights."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: "50041 - Full administrator",
						color: "success",
						variant: "outlined"
					})
				]
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "success",
				children: message
			}),
			errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				onClose: () => setErrorMessage(""),
				children: errorMessage
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				sx: {
					p: 2.3,
					border: "1px solid #CFE0F5"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					alignItems: { md: "center" },
					justifyContent: "space-between",
					spacing: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1.2,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								width: 38,
								height: 38,
								borderRadius: 2,
								display: "grid",
								placeItems: "center",
								color: "#0057B7",
								bgcolor: "#EAF2FF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 19 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: { fontWeight: 900 },
							children: "Data section · Schedule Data / RTG Data"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12
							},
							children: "Grant every active employee permission to open the page, preview data and download files. Other access rights are not changed."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: grantingScheduleData ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 16 }),
						onClick: grantScheduleDataToAll,
						disabled: grantingScheduleData,
						sx: { whiteSpace: "nowrap" },
						children: grantingScheduleData ? "Granting…" : "Grant to all users"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				sx: { p: 2.3 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					alignItems: {
						xs: "stretch",
						md: "center"
					},
					gap: 1.5,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { minWidth: 220 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontWeight: 900 },
								children: "Profile editing control"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 11.5
								},
								children: "Choose which database fields employees may edit in their own Profile. Organization and reporting fields remain master-controlled."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							useFlexGap: true,
							flexWrap: "wrap",
							sx: { flex: 1 },
							children: (profileFields.availableFields || []).map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
								control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									size: "small",
									checked: (profileFields.enabledFields || []).includes(field),
									onChange: (event) => setProfileFields((current) => ({
										...current,
										enabledFields: event.target.checked ? [...current.enabledFields || [], field] : (current.enabledFields || []).filter((value) => value !== field)
									}))
								}),
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 750
									},
									children: profileFieldLabels[field] || field
								})
							}, field))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							onClick: saveProfileFields,
							disabled: savingProfileFields || !(profileFields.availableFields || []).length,
							sx: { whiteSpace: "nowrap" },
							children: savingProfileFields ? "Saving…" : "Save profile fields"
						})
					]
				})
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					placeItems: "center",
					p: 8
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { sx: { color: "#0057B7" } })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						lg: "310px minmax(0,1fr)"
					},
					gap: 2.5
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					sx: {
						p: 2,
						maxHeight: "70vh",
						overflow: "auto"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							size: "small",
							fullWidth: true,
							label: "Search user",
							placeholder: "Name, user ID or designation",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
								position: "start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 })
							}) }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: 1,
								px: .5,
								color: "#64748B",
								fontSize: 11,
								fontWeight: 700
							},
							children: [
								filteredUsers.length,
								" of ",
								data.users.length,
								" users"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: .7,
							mt: 1.5,
							children: [filteredUsers.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => chooseUser(item),
								sx: {
									justifyContent: "flex-start",
									textAlign: "left",
									p: 1.2,
									color: "#0F172A",
									background: item.userId === selectedId ? "#E8F1FB" : "transparent"
								},
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800
									},
									children: item.name || item.userId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B"
									},
									children: [
										item.userId,
										" - ",
										item.designation || "Employee"
									]
								})] })
							}, item.userId)), filteredUsers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									py: 4,
									px: 1,
									textAlign: "center",
									color: "#94A3B8",
									fontSize: 12
								},
								children: [
									"No user matches \"",
									query,
									"\"."
								]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					sx: { overflow: "hidden" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 2.5,
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								gap: 2,
								borderBottom: "1px solid #E2E8F0"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontWeight: 800 },
									children: selected?.name || selectedId
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										color: "#64748B",
										fontSize: 12
									},
									children: ["User ID ", selectedId]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .7,
									sx: { mt: 1 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `${accessSummary.view}/${data.pages.length} view`,
											color: "primary",
											variant: "outlined"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `${accessSummary.write} write`,
											color: "success",
											variant: "outlined"
										}),
										!!accessSummary.approve && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `${accessSummary.approve} approve`,
											color: "warning",
											variant: "outlined"
										})
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
								onClick: save,
								disabled: saving || selectedId === "50041",
								children: saving ? "Saving…" : "Save access"
							})]
						}),
						selectedId === "50041" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "info",
							sx: { borderRadius: 0 },
							children: "The initial administrator always retains View and Write access to every page."
						}),
						selectedId !== "50041" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 2,
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									md: "minmax(260px, 1fr) auto"
								},
								gap: 1.2,
								alignItems: "center",
								borderBottom: "1px solid #E2E8F0",
								background: "#F8FAFC"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
								size: "small",
								options: copyOptions,
								value: copySource,
								onChange: (_, value) => {
									setCopySourceId(value?.userId || "");
									setCopiedFrom(null);
								},
								getOptionLabel: (option) => `${option.name || "Unnamed user"} (${option.userId})`,
								isOptionEqualToValue: (option, value) => option.userId === value.userId,
								renderOption: (props, option) => /* @__PURE__ */ (0, import_react.createElement)(Box, {
									component: "li",
									...props,
									key: option.userId,
									sx: {
										display: "flex",
										flexDirection: "column",
										alignItems: "flex-start !important"
									}
								}, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800
									},
									children: option.name || option.userId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B"
									},
									children: [
										option.userId,
										" · ",
										option.designation || "Employee"
									]
								})),
								renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									...params,
									label: "Copy rights from user",
									placeholder: "Search source user",
									InputProps: {
										...params.InputProps,
										startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
											position: "start",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 })
										}), params.InputProps?.startAdornment] })
									}
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 }),
								onClick: copyAccess,
								disabled: !copySource,
								sx: {
									minHeight: 40,
									whiteSpace: "nowrap"
								},
								children: "Copy rights"
							})]
						}),
						copiedFrom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "info",
							sx: { borderRadius: 0 },
							children: [
								"Rights from ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									copiedFrom.name || copiedFrom.userId,
									" (",
									copiedFrom.userId,
									")"
								] }),
								" have been copied into this draft. Review the View/Write selections, then click ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Save access" }),
								" to apply them to ",
								selected?.name || selectedId,
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.5,
								overflow: "auto",
								maxHeight: "62vh",
								background: "#F8FAFC"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								spacing: 1.2,
								children: groupedPages.map((group, groupIndex) => {
									const viewCount = group.items.filter((page) => draft[page.key]?.view).length;
									const writeCount = group.items.filter((page) => draft[page.key]?.write).length;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
										defaultExpanded: groupIndex === 0 || group.key === "crew",
										disableGutters: true,
										elevation: 0,
										sx: {
											border: "1px solid #DCE6F2",
											borderRadius: "12px !important",
											overflow: "hidden",
											"&:before": { display: "none" }
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionSummary, {
											expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 }),
											sx: {
												px: 2,
												py: .5,
												background: "#FFFFFF",
												"& .MuiAccordionSummary-content": {
													alignItems: "center",
													gap: 1.5
												}
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														width: 38,
														height: 38,
														borderRadius: 2,
														display: "grid",
														placeItems: "center",
														color: "#0057B7",
														background: "#EAF2FF",
														flexShrink: 0
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 18 })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														minWidth: 0,
														flex: 1
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontWeight: 900,
															color: "#0F172A"
														},
														children: group.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 11.5,
															color: "#64748B"
														},
														children: group.note
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .6,
													sx: { mr: 1 },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: `${viewCount}/${group.items.length} view`,
														color: viewCount ? "primary" : "default",
														variant: "outlined"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: `${writeCount} write`,
														color: writeCount ? "success" : "default",
														variant: "outlined"
													})]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionDetails, {
											sx: {
												p: 0,
												borderTop: "1px solid #E2E8F0"
											},
											children: [selectedId !== "50041" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: 1,
												useFlexGap: true,
												flexWrap: "wrap",
												sx: {
													px: 2,
													py: 1.2,
													background: "#F8FAFC",
													borderBottom: "1px solid #E2E8F0"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "outlined",
														onClick: () => setGroupAccess(group.items, "view", true),
														children: "View all"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "outlined",
														color: "success",
														onClick: () => setGroupAccess(group.items, "write", true),
														children: "View + write all"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "text",
														color: "inherit",
														onClick: () => setGroupAccess(group.items, "view", false),
														children: "Clear group"
													})
												]
											}), group.items.map((page) => {
												const access = draft[page.key] || {};
												const supportsApproval = [
													"crew_threads",
													"crew_training",
													"crew_sports"
												].includes(page.key);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														px: 2,
														py: 1.35,
														display: "grid",
														gridTemplateColumns: {
															xs: "1fr",
															sm: "minmax(220px,1fr) repeat(3, 105px)"
														},
														gap: 1,
														alignItems: "center",
														borderBottom: "1px solid #EDF2F7",
														"&:last-child": { borderBottom: 0 },
														background: access.view ? "#FCFEFF" : "#FFFFFF"
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 13,
																	fontWeight: 850,
																	color: "#0F172A"
																},
																children: page.label
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 10.5,
																	color: "#94A3B8"
																},
																children: page.path
															}),
															page.key === "leave_calendar_all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 10.5,
																	color: "#B45309",
																	mt: .25
																},
																children: "Sensitive: permits viewing every employee's leave calendar."
															}),
															page.key === "crew_training" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 10.5,
																	color: "#B45309",
																	mt: .25
																},
																children: "Write controls nomination; Approve grants HR final approval."
															}),
															page.key === "crew_sports" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 10.5,
																	color: "#B45309",
																	mt: .25
																},
																children: "Write controls event creation; Approve grants workflow approval authority."
															}),
															page.key === "user_access" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 10.5,
																	color: "#B91C1C",
																	mt: .25
																},
																children: "Write permits managing other users' portal access."
															})
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
															sx: { m: 0 },
															control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																checked: Boolean(access.view),
																disabled: selectedId === "50041",
																onChange: () => toggle(page.key, "view")
															}),
															label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 11.5,
																	fontWeight: 750
																},
																children: "View"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
															sx: { m: 0 },
															control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																checked: Boolean(access.write),
																disabled: selectedId === "50041",
																onChange: () => toggle(page.key, "write"),
																color: "success"
															}),
															label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 11.5,
																	fontWeight: 750
																},
																children: "Write"
															})
														}),
														supportsApproval ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
															sx: { m: 0 },
															control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																checked: Boolean(access.approve),
																disabled: selectedId === "50041",
																onChange: () => toggle(page.key, "approve"),
																color: "warning"
															}),
															label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 11.5,
																	fontWeight: 750
																},
																children: "Approve"
															})
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																pl: 1.2,
																fontSize: 11,
																color: "#CBD5E1"
															},
															children: "No approval role"
														})
													]
												}, page.key);
											})]
										})]
									}, group.key);
								})
							}), false]
						})
					]
				})]
			})
		]
	}) });
}
export { UserAccessControl as default };
