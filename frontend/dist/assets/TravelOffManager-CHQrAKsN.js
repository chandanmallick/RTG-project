import { H as require_dayjs_min, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, ft as DialogTitle, ht as Dialog, mt as DialogActions, pt as DialogContent, u as UserCheck, ut as FormControlLabel, v as Medal, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { n as Card, t as Clock } from "./clock-CqMKOJlD.js";
import { t as CardContent } from "./CardContent-poyB6U_e.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
// node_modules/lucide-react/dist/esm/icons/graduation-cap.js
/**
* lucide-react v0.284.0 - ISC
*/
var GraduationCap = createLucideIcon("GraduationCap", [["path", {
	d: "M22 10v6M2 10l10-5 10 5-10 5z",
	key: "1ef52a"
}], ["path", {
	d: "M6 12v5c3 3 9 3 12 0v-5",
	key: "1f75yj"
}]]);
// node_modules/lucide-react/dist/esm/icons/plane.js
/**
* lucide-react v0.284.0 - ISC
*/
var Plane = createLucideIcon("Plane", [["path", {
	d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
	key: "1v9wt8"
}]]);
// node_modules/lucide-react/dist/esm/icons/x-circle.js
/**
* lucide-react v0.284.0 - ISC
*/
var XCircle = createLucideIcon("XCircle", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]);
// src/components/crew/TravelOffManager.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
var import_jsx_runtime = require_jsx_runtime();
var fmtDate = (d) => d ? (0, import_dayjs_min.default)(d).format("DD MMM YYYY") : "—";
var fmtDay = (d) => d ? (0, import_dayjs_min.default)(d).format("DD MMM YYYY (ddd)") : "—";
function TravelOffManager({ defaultScope = "all", onChanged }) {
	const [scope, setScope] = (0, import_react.useState)(defaultScope);
	const [trainingList, setTrainingList] = (0, import_react.useState)([]);
	const [sportsList, setSportsList] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [submittingId, setSubmittingId] = (0, import_react.useState)("");
	const [choices, setChoices] = (0, import_react.useState)({});
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [trackingModal, setTrackingModal] = (0, import_react.useState)({
		open: false,
		item: null,
		type: "training"
	});
	const [repDialog, setRepDialog] = (0, import_react.useState)({
		open: false,
		item: null,
		req: null,
		type: "training",
		dates: [],
		requiredDates: [],
		replacementEmployeeId: "",
		mode: "normal",
		submitting: false,
		error: ""
	});
	const [employeesList, setEmployeesList] = (0, import_react.useState)([]);
	const [loadingEmployees, setLoadingEmployees] = (0, import_react.useState)(false);
	const fetchEmployees = async () => {
		if (employeesList.length > 0) return;
		setLoadingEmployees(true);
		try {
			const list = ((await api.get("/admin/employees")).data || []).filter((e) => e.isActive !== false).map((e) => ({
				employeeId: e.userId || e.employeeId,
				name: e.name || e.employeeId,
				designation: e.designation || "",
				department: e.department || ""
			})).sort((a, b) => a.name.localeCompare(b.name));
			setEmployeesList(list);
		} catch {} finally {
			setLoadingEmployees(false);
		}
	};
	const openReplacementDialog = (item, req) => {
		fetchEmployees();
		const beforeDate = item.startDate ? (0, import_dayjs_min.default)(item.startDate).subtract(1, "day").format("YYYY-MM-DD") : null;
		const afterDate = item.endDate ? (0, import_dayjs_min.default)(item.endDate).add(1, "day").format("YYYY-MM-DD") : null;
		const targetDates = [req.adjacentOff?.before && beforeDate, req.adjacentOff?.after && afterDate].filter(Boolean);
		const initReqDates = req.replacementRequiredDates?.length ? req.replacementRequiredDates.filter((d) => targetDates.includes(d)) : req.replacementRequired ? targetDates : [];
		setRepDialog({
			open: true,
			item,
			req,
			type: item._type,
			dates: targetDates,
			requiredDates: initReqDates,
			replacementEmployeeId: req.replacementEmployee?.employeeId || "",
			mode: req.replacementMode || "normal",
			submitting: false,
			error: ""
		});
	};
	const saveReplacement = async () => {
		const { item, req, type, requiredDates, replacementEmployeeId, mode } = repDialog;
		if (!req) return;
		setRepDialog((prev) => ({
			...prev,
			submitting: true,
			error: ""
		}));
		try {
			const reqId = req.id || req._id;
			const isRepRequired = requiredDates.length > 0;
			const endpointSet = type === "sports" ? `/sports/applications/${reqId}/set-replacement-required` : `/training-assign/set-replacement-required/${reqId}`;
			await api.put(endpointSet, {
				replacementRequired: isRepRequired,
				replacementRequiredDates: requiredDates,
				replacementEmployeeId: isRepRequired ? replacementEmployeeId : "",
				mode
			});
			if (isRepRequired && replacementEmployeeId) {
				const endpointAssign = type === "sports" ? `/sports/applications/${reqId}/assign-replacement` : `/training-assign/assign-replacement/${reqId}`;
				await (type === "sports" ? api.put : api.post)(endpointAssign, {
					replacementEmployeeId,
					mode
				});
			}
			setNotice({
				severity: "success",
				text: `Travel OFF replacement requirement updated successfully.`
			});
			setRepDialog((prev) => ({
				...prev,
				open: false,
				submitting: false
			}));
			await loadData();
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			onChanged?.();
		} catch (err) {
			setRepDialog((prev) => ({
				...prev,
				submitting: false,
				error: err.response?.data?.detail || err.message || "Failed to save replacement settings."
			}));
		}
	};
	const loadData = async () => {
		setLoading(true);
		setNotice(null);
		try {
			const [trRes, spRes] = await Promise.all([api.get("/training-assign/my-approved").catch(() => ({ data: [] })), api.get("/sports/my-approved").catch(() => ({ data: [] }))]);
			setTrainingList(trRes.data || []);
			setSportsList(spRes.data || []);
		} catch (e) {
			setNotice({
				severity: "error",
				text: "Could not load travel OFF programs."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, []);
	const handleApply = async (item, type) => {
		const choice = choices[item.id] || {
			before: false,
			after: false
		};
		if (!choice.before && !choice.after) {
			setNotice({
				severity: "warning",
				text: "Please select at least one travel day (Day Before, Day After, or Both)."
			});
			return;
		}
		setSubmittingId(item.id);
		setNotice(null);
		try {
			const endpoint = type === "sports" ? `/sports/applications/${item.id}/request-adjacent-off` : `/training-assign/request-adjacent-off/${item.id}`;
			const { data } = await api.post(endpoint, choice);
			setNotice({
				severity: "success",
				text: data.message || "Travel OFF request submitted for approval."
			});
			setChoices((curr) => ({
				...curr,
				[item.id]: {
					before: false,
					after: false
				}
			}));
			await loadData();
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			onChanged?.();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err.response?.data?.detail || err.message || "Could not submit travel OFF request."
			});
		} finally {
			setSubmittingId("");
		}
	};
	const combinedItems = (0, import_react.useMemo)(() => {
		const list = [];
		if (scope === "all" || scope === "training") trainingList.forEach((tr) => {
			list.push({
				...tr,
				_type: "training"
			});
		});
		if (scope === "all" || scope === "sports") sportsList.forEach((sp) => {
			list.push({
				...sp,
				_type: "sports"
			});
		});
		return list.sort((a, b) => (b.startDate || "").localeCompare(a.startDate || ""));
	}, [
		trainingList,
		sportsList,
		scope
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { width: "100%" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2,
					mb: 2,
					borderRadius: 2.5,
					border: "1px solid #C7D2FE",
					bgcolor: "#EEF2FF"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1.5,
					alignItems: "flex-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								width: 38,
								height: 38,
								borderRadius: 2,
								bgcolor: "#4F46E5",
								color: "#FFF",
								display: "grid",
								placeItems: "center",
								flexShrink: 0
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { size: 20 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { flex: 1 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 14.5,
									fontWeight: 900,
									color: "#1E1B4B"
								},
								children: "Travel / Journey OFF for Training & Sports"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 11.5,
									color: "#3730A3",
									mt: .3
								},
								children: [
									"When participating in approved Training programs or Sports events, you can request roster OFF for the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "day before" }),
									" (journey to event) and the",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "day after" }),
									" (return journey). These requests follow the reporting hierarchy for approval and ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "do not consume your leave balance" }),
									"."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							onClick: loadData,
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 13 }),
							sx: {
								textTransform: "none",
								fontSize: 11,
								fontWeight: 800,
								borderRadius: 1.8,
								bgcolor: "#FFF"
							},
							children: "Refresh"
						})
					]
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				sx: {
					mb: 2,
					fontSize: 12
				},
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					mb: 2,
					borderBottom: 1,
					borderColor: "divider"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: scope,
					onChange: (_, val) => setScope(val),
					sx: {
						minHeight: 36,
						"& .MuiTab-root": {
							minHeight: 36,
							py: .5,
							fontSize: 12,
							fontWeight: 850,
							textTransform: "none"
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "all",
							label: `All Events (${trainingList.length + sportsList.length})`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "training",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 14 }),
							iconPosition: "start",
							label: `Training (${trainingList.length})`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "sports",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 14 }),
							iconPosition: "start",
							label: `Sports (${sportsList.length})`
						})
					]
				})
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					py: 6,
					textAlign: "center"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1,
						fontSize: 12,
						color: "#64748B"
					},
					children: "Loading approved programs..."
				})]
			}) : combinedItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: 4,
					textAlign: "center",
					borderRadius: 3,
					bgcolor: "#F8FAFC"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#94A3B8",
						fontSize: 13,
						fontWeight: 700
					},
					children: "No approved training or sports events found for your employee profile."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#94A3B8",
						fontSize: 11,
						mt: .5
					},
					children: "Travel OFF can be requested once your training nomination or sports application is approved."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				spacing: 1.5,
				children: combinedItems.map((item) => {
					const isSports = item._type === "sports";
					const req = item.adjacentOffRequest;
					const choice = choices[item.id] || {
						before: false,
						after: false
					};
					const isSubmitting = submittingId === item.id;
					const beforeDate = item.startDate ? (0, import_dayjs_min.default)(item.startDate).subtract(1, "day").format("YYYY-MM-DD") : null;
					const afterDate = item.endDate ? (0, import_dayjs_min.default)(item.endDate).add(1, "day").format("YYYY-MM-DD") : null;
					const canApply = !req || req.status === "Rejected" || req.status === "Cancelled";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						variant: "outlined",
						sx: {
							borderRadius: 2.8,
							borderColor: req?.status === "Approved" ? "#BBF7D0" : req ? "#FED7AA" : "#E2E8F0",
							bgcolor: req?.status === "Approved" ? "#F0FDF4" : "#FFF",
							boxShadow: "0 1px 3px rgba(0,0,0,0.03)"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							sx: {
								p: 2,
								"&:last-child": { pb: 2 }
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									md: "row"
								},
								justifyContent: "space-between",
								alignItems: { md: "flex-start" },
								spacing: 1.5,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { flex: 1 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .8,
											alignItems: "center",
											sx: { mb: .6 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												icon: isSports ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, {
													size: 12,
													color: "#059669"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
													size: 12,
													color: "#7C3AED"
												}),
												label: isSports ? "Sports Event" : "Training Program",
												sx: {
													height: 22,
													fontSize: 10.5,
													fontWeight: 900,
													bgcolor: isSports ? "#ECFDF5" : "#F5F3FF",
													color: isSports ? "#047857" : "#6D28D9"
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 13.5,
													fontWeight: 900,
													color: "#0F172A"
												},
												children: item.eventName || item.trainingName
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: "#475569"
											},
											children: [
												"Event Period: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmtDate(item.startDate) }),
												" to",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmtDate(item.endDate) }),
												item.venue || item.trainingLocation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · Venue: ", item.venue || item.trainingLocation] }) : null
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											alignItems: "center",
											flexWrap: "wrap",
											sx: { mt: 1 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													px: 1,
													py: .4,
													borderRadius: 1.5,
													bgcolor: "#F1F5F9",
													border: "1px solid #E2E8F0",
													fontSize: 11
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													component: "span",
													sx: {
														fontSize: 10,
														color: "#64748B",
														fontWeight: 700
													},
													children: ["Travel To (Day Before):", " "]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmtDay(beforeDate) })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													px: 1,
													py: .4,
													borderRadius: 1.5,
													bgcolor: "#F1F5F9",
													border: "1px solid #E2E8F0",
													fontSize: 11
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													component: "span",
													sx: {
														fontSize: 10,
														color: "#64748B",
														fontWeight: 700
													},
													children: ["Travel Return (Day After):", " "]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmtDay(afterDate) })]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										minWidth: { md: 280 },
										textAlign: { md: "right" }
									},
									children: req ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .8,
										alignItems: {
											xs: "flex-start",
											md: "flex-end"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: .8,
												alignItems: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: req.status === "Approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
														size: 13,
														color: "#166534"
													}) : req.status === "Rejected" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XCircle, {
														size: 13,
														color: "#991B1B"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														size: 13,
														color: "#9A3412"
													}),
													label: req.status === "Approved" ? "Travel OFF Approved" : req.status === "Rejected" ? "Travel OFF Rejected" : "Approval Pending",
													color: req.status === "Approved" ? "success" : req.status === "Rejected" ? "error" : "warning",
													sx: {
														fontWeight: 850,
														fontSize: 11
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													onClick: () => setTrackingModal({
														open: true,
														item,
														type: item._type
													}),
													sx: {
														textTransform: "none",
														fontSize: 11,
														fontWeight: 850,
														borderRadius: 1.8
													},
													children: "Track Approval"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 10.5,
													color: "#64748B"
												},
												children: [
													"Requested:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: [req.adjacentOff?.before && "Day Before", req.adjacentOff?.after && "Day After"].filter(Boolean).join(" & ") }),
													req.currentApproverName && req.status === "Pending Approval" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · Awaiting ", req.currentApproverName] }) : null
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: .8,
												alignItems: "center",
												flexWrap: "wrap",
												sx: { mt: .5 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { size: 12 }),
													label: req.replacementEmployee?.name ? `Cover: ${req.replacementEmployee.name}` : req.replacementRequired || req.replacementRequiredDates && req.replacementRequiredDates.length > 0 ? "Cover Required" : "No Cover Needed",
													color: req.replacementEmployee?.name ? "success" : req.replacementRequired || req.replacementRequiredDates && req.replacementRequiredDates.length > 0 ? "warning" : "default",
													sx: {
														height: 22,
														fontSize: 10.5,
														fontWeight: 800
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													color: "secondary",
													onClick: () => openReplacementDialog(item, req),
													startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 11 }),
													sx: {
														height: 22,
														fontSize: 10.5,
														fontWeight: 850,
														textTransform: "none",
														borderRadius: 1.5,
														px: 1
													},
													children: "Review / Assign Replacement"
												})]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: "Travel OFF Not Applied",
										variant: "outlined",
										sx: {
											fontSize: 10.5,
											color: "#64748B",
											fontWeight: 700
										}
									})
								})]
							}), canApply && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									mt: 1.5,
									pt: 1.2,
									borderTop: "1px dashed #E2E8F0",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									flexWrap: "wrap",
									gap: 1
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									flexWrap: "wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11.5,
												fontWeight: 800,
												color: "#334155"
											},
											children: "Apply Travel OFF:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
											control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												size: "small",
												checked: choice.before,
												onChange: (e) => setChoices((c) => ({
													...c,
													[item.id]: {
														before: e.target.checked,
														after: choice.after
													}
												}))
											}),
											label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: { fontSize: 11.5 },
												children: [
													"Day Before (",
													fmtDate(beforeDate),
													")"
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
											control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												size: "small",
												checked: choice.after,
												onChange: (e) => setChoices((c) => ({
													...c,
													[item.id]: {
														before: choice.before,
														after: e.target.checked
													}
												}))
											}),
											label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: { fontSize: 11.5 },
												children: [
													"Day After (",
													fmtDate(afterDate),
													")"
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "text",
											onClick: () => setChoices((c) => ({
												...c,
												[item.id]: {
													before: true,
													after: true
												}
											})),
											sx: {
												fontSize: 10.5,
												textTransform: "none",
												fontWeight: 800,
												color: "#4F46E5"
											},
											children: "Select Both"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "contained",
									color: "success",
									disabled: isSubmitting || !choice.before && !choice.after,
									onClick: () => handleApply(item, item._type),
									sx: {
										textTransform: "none",
										fontSize: 11,
										fontWeight: 850,
										borderRadius: 1.8
									},
									children: isSubmitting ? "Submitting..." : "Submit for Approval"
								})]
							})]
						})
					}, `${item._type}-${item.id}`);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: trackingModal.open,
				onClose: () => setTrackingModal({
					open: false,
					item: null,
					type: "training"
				}),
				fullWidth: true,
				maxWidth: "sm",
				slotProps: { paper: { sx: {
					borderRadius: 3,
					p: 1
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 950,
							fontSize: 16
						},
						children: ["Travel OFF Approval Tracking", trackingModal.item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								mt: .3
							},
							children: [
								trackingModal.item.eventName || trackingModal.item.trainingName,
								" ·",
								" ",
								trackingModal.item.startDate,
								" to ",
								trackingModal.item.endDate
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						sx: { py: 2 },
						children: trackingModal.item?.adjacentOffRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.5,
										bgcolor: "#F8FAFC",
										borderRadius: 2,
										border: "1px solid #E2E8F0"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 800,
											color: "#0F172A",
											mb: .5
										},
										children: "Requested Travel Days:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										flexWrap: "wrap",
										children: [trackingModal.item.adjacentOffRequest.adjacentOff?.before && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											color: "primary",
											variant: "outlined",
											label: `Day Before: ${fmtDay((0, import_dayjs_min.default)(trackingModal.item.startDate).subtract(1, "day"))}`,
											sx: { fontWeight: 800 }
										}), trackingModal.item.adjacentOffRequest.adjacentOff?.after && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											color: "primary",
											variant: "outlined",
											label: `Day After: ${fmtDay((0, import_dayjs_min.default)(trackingModal.item.endDate).add(1, "day"))}`,
											sx: { fontWeight: 800 }
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										p: 1.5,
										bgcolor: "#FFFBEB",
										borderRadius: 2,
										border: "1px solid #FDE68A"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										justifyContent: "space-between",
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 850,
												color: "#92400E"
											},
											children: "Replacement Requirement Option:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#B45309",
												mt: .2
											},
											children: trackingModal.item.adjacentOffRequest.replacementEmployee?.name ? `Cover assigned: ${trackingModal.item.adjacentOffRequest.replacementEmployee.name} (${trackingModal.item.adjacentOffRequest.replacementEmployee.employeeId})` : trackingModal.item.adjacentOffRequest.replacementRequired || trackingModal.item.adjacentOffRequest.replacementRequiredDates && trackingModal.item.adjacentOffRequest.replacementRequiredDates.length > 0 ? "Replacement Cover is REQUIRED for travel days" : "No replacement cover needed for travel days"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											color: "warning",
											onClick: () => {
												const curItem = trackingModal.item;
												const curReq = trackingModal.item?.adjacentOffRequest;
												setTrackingModal({
													open: false,
													item: null,
													type: "training"
												});
												openReplacementDialog(curItem, curReq);
											},
											sx: {
												textTransform: "none",
												fontSize: 11,
												fontWeight: 850,
												borderRadius: 1.8,
												bgcolor: "#FFF"
											},
											children: "Change Option"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 850,
										color: "#1E293B",
										mb: 1
									},
									children: "Approval Workflow Hierarchy:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									spacing: 1,
									children: [(trackingModal.item.adjacentOffRequest.approvalChain || []).map((step, idx) => {
										const isApproved = step.status === "Approved";
										const isRejected = step.status === "Rejected";
										const isCurrent = trackingModal.item.adjacentOffRequest.status === "Pending Approval" && trackingModal.item.adjacentOffRequest.currentApproverId === step.employeeId;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
											variant: "outlined",
											sx: {
												p: 1.2,
												borderRadius: 2,
												borderColor: isApproved ? "#86EFAC" : isCurrent ? "#FDBA74" : "#E2E8F0",
												bgcolor: isApproved ? "#F0FDF4" : isCurrent ? "#FFF7ED" : "#FFF",
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: 1,
												alignItems: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														width: 22,
														height: 22,
														borderRadius: "50%",
														display: "grid",
														placeItems: "center",
														fontSize: 10,
														fontWeight: 900,
														bgcolor: isApproved ? "#16A34A" : isCurrent ? "#EA580C" : "#94A3B8",
														color: "#FFF"
													},
													children: idx + 1
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 850
													},
													children: step.name || step.employeeId
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 10.5,
														color: "#64748B"
													},
													children: [step.level || "Approving Authority", step.designation ? ` · ${step.designation}` : ""]
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: { textAlign: "right" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: isApproved ? "Approved" : isRejected ? "Rejected" : isCurrent ? "Awaiting Action" : "Pending",
													color: isApproved ? "success" : isRejected ? "error" : isCurrent ? "warning" : "default",
													sx: {
														height: 20,
														fontSize: 10,
														fontWeight: 850
													}
												}), step.actedOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#64748B",
														mt: .2
													},
													children: (0, import_dayjs_min.default)(step.actedOn).format("DD/MM/YYYY, hh:mm A")
												})]
											})]
										}, idx);
									}), !(trackingModal.item.adjacentOffRequest.approvalChain || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											color: "#94A3B8",
											py: 1
										},
										children: "No approval hierarchy recorded."
									})]
								})] })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								py: 2,
								textAlign: "center",
								color: "#94A3B8"
							},
							children: "No travel OFF request details found."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							px: 2.5,
							pb: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setTrackingModal({
								open: false,
								item: null,
								type: "training"
							}),
							children: "Close"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: repDialog.open,
				onClose: () => !repDialog.submitting && setRepDialog((prev) => ({
					...prev,
					open: false
				})),
				fullWidth: true,
				maxWidth: "xs",
				slotProps: { paper: { sx: {
					borderRadius: 3,
					p: 1
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 950,
							fontSize: 16
						},
						children: ["Review / Assign Replacement", repDialog.item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 11.5,
								color: "#64748B",
								mt: .3
							},
							children: [
								repDialog.item.eventName || repDialog.item.trainingName,
								" (",
								repDialog.type === "sports" ? "Sports Travel OFF" : "Training Travel OFF",
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: { py: 2 },
						children: [repDialog.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							sx: {
								mb: 2,
								fontSize: 11.5
							},
							children: repDialog.error
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								sx: { mb: .8 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 850,
										color: "#1E293B"
									},
									children: "Select Travel Date(s) Requiring Replacement:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => setRepDialog((prev) => ({
												...prev,
												requiredDates: [...prev.dates]
											})),
											sx: {
												fontSize: 10.5,
												p: 0,
												minWidth: 0,
												textTransform: "none",
												fontWeight: 800
											},
											children: "Select All"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#94A3B8"
											},
											children: "|"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => setRepDialog((prev) => ({
												...prev,
												requiredDates: []
											})),
											sx: {
												fontSize: 10.5,
												p: 0,
												minWidth: 0,
												textTransform: "none",
												fontWeight: 800
											},
											children: "Clear All"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								spacing: .5,
								sx: {
									border: "1px solid #E2E8F0",
									borderRadius: 2,
									p: 1,
									bgcolor: "#F8FAFC"
								},
								children: repDialog.dates.map((dateStr) => {
									const isChecked = repDialog.requiredDates.includes(dateStr);
									const isBefore = dateStr === (repDialog.item?.startDate ? (0, import_dayjs_min.default)(repDialog.item.startDate).subtract(1, "day").format("YYYY-MM-DD") : null);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: isChecked,
											onChange: (e) => {
												const checked = e.target.checked;
												setRepDialog((prev) => ({
													...prev,
													requiredDates: checked ? [...prev.requiredDates, dateStr] : prev.requiredDates.filter((d) => d !== dateStr)
												}));
											}
										}),
										label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: isChecked ? 850 : 500,
												color: isChecked ? "#0F172A" : "#64748B"
											},
											children: [
												fmtDay(dateStr),
												" (",
												isBefore ? "Day Before" : "Day After",
												") · ",
												isChecked ? "Cover Required" : "No Cover Needed"
											]
										})
									}, dateStr);
								})
							})] }), repDialog.requiredDates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 850,
										color: "#1E293B",
										mb: .8
									},
									children: "Assign Replacement Employee:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
									fullWidth: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Replacement Person" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: repDialog.replacementEmployeeId,
										label: "Replacement Person",
										onChange: (e) => setRepDialog((prev) => ({
											...prev,
											replacementEmployeeId: e.target.value
										})),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "None (Mark Requirement Only)" })
										}), employeesList.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: emp.employeeId,
											children: [
												emp.name,
												" (",
												emp.employeeId,
												") ",
												emp.designation ? `· ${emp.designation}` : ""
											]
										}, emp.employeeId))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B",
										mt: .5
									},
									children: "Leave empty if sequential auto-allocation or later manual assignment will be used."
								})
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 2.5,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: repDialog.submitting,
							onClick: () => setRepDialog((prev) => ({
								...prev,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							color: "primary",
							disabled: repDialog.submitting,
							onClick: saveReplacement,
							sx: { fontWeight: 850 },
							children: repDialog.submitting ? "Saving..." : "Save Replacement"
						})]
					})
				]
			})
		]
	});
}
export { Plane as n, GraduationCap as r, TravelOffManager as t };
