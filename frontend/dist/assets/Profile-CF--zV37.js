import { Ct as Avatar, D as Clock3, I as createLucideIcon, Jn as __toESM, Jt as Paper, K as useNavigate, Nt as Chip, R as api, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ft as DialogTitle, ht as Dialog, pt as DialogContent, s as useAuth, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Award } from "./award-DhqQG6JN.js";
import { t as Briefcase } from "./briefcase-DtRrdcE6.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as User } from "./user-DKUdlAxW.js";
import { t as availableLandingPages } from "./landingPages---UDMiMD.js";
// node_modules/lucide-react/dist/esm/icons/camera.js
/**
* lucide-react v0.284.0 - ISC
*/
var Camera = createLucideIcon("Camera", [["path", {
	d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
	key: "1tc9qg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
// node_modules/lucide-react/dist/esm/icons/phone.js
/**
* lucide-react v0.284.0 - ISC
*/
var Phone = createLucideIcon("Phone", [["path", {
	d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
	key: "foiqr5"
}]]);
// src/crewLegacy/Profile.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var currentEmployeeId = () => localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId") || "";
var shortDate = (value) => {
	if (!value) return "-";
	const parsed = new Date(value);
	if (Number.isNaN(parsed.getTime())) return String(value);
	return parsed.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
var numberText = (value) => Number(value || 0).toLocaleString("en-IN");
function InfoLine({ icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gridTemplateColumns: "22px 92px 1fr",
			gap: 1,
			alignItems: "center"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					color: "#5B55B2",
					display: "flex"
				},
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#7B7F9E",
					fontSize: 12,
					fontWeight: 800
				},
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#24213F",
					fontSize: 13,
					fontWeight: 900,
					overflowWrap: "anywhere"
				},
				children: value || "-"
			})
		]
	});
}
function StatPill({ label, value, detail = "", tone = "blue" }) {
	const palette = {
		blue: ["#EEF2FF", "#4F46E5"],
		green: ["#E9FBF2", "#039855"],
		pink: ["#FFF0F7", "#C11574"],
		amber: ["#FFF7E8", "#B54708"]
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: 1.4,
			borderRadius: 3,
			background: palette[0],
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 11,
					color: "#72789A",
					fontWeight: 850
				},
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .4,
					color: palette[1],
					fontSize: 24,
					fontWeight: 950,
					lineHeight: 1
				},
				children: numberText(value)
			}),
			detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .45,
					fontSize: 10.5,
					color: "#64748B",
					fontWeight: 800
				},
				children: detail
			})
		]
	});
}
function MiniListCard({ title, items, emptyText, renderItem, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2.4,
			borderRadius: 5,
			background: "#FFFFFF",
			boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			gap: 1,
			mb: 1.5,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 16,
					color: "#24213F",
					fontWeight: 950
				},
				children: title
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
			spacing: 1.1,
			children: items?.length ? items.map(renderItem) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#8A91AD",
					fontSize: 13,
					fontWeight: 700
				},
				children: emptyText
			})
		})]
	});
}
function Profile() {
	const { user, refreshSession } = useAuth();
	const navigate = useNavigate();
	const [canDelegate, setCanDelegate] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		api.get("/operations/summary").then(({ data }) => {
			if (active) setCanDelegate(Boolean(data.actions?.delegate?.enabled));
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, []);
	const employeeId = currentEmployeeId();
	const [profile, setProfile] = (0, import_react.useState)({});
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [loadingProfile, setLoadingProfile] = (0, import_react.useState)(true);
	const [loadingSecondary, setLoadingSecondary] = (0, import_react.useState)(false);
	const [dutyStats, setDutyStats] = (0, import_react.useState)([]);
	const [leaveStats, setLeaveStats] = (0, import_react.useState)([]);
	const [trainingStats, setTrainingStats] = (0, import_react.useState)([]);
	const [month, setMonth] = (0, import_react.useState)((/* @__PURE__ */ new Date()).getMonth() + 1);
	const [year, setYear] = (0, import_react.useState)((/* @__PURE__ */ new Date()).getFullYear());
	const [leaveYear, setLeaveYear] = (0, import_react.useState)((/* @__PURE__ */ new Date()).getFullYear());
	const [fy, setFy] = (0, import_react.useState)("2025-26");
	const [coffStats, setCoffStats] = (0, import_react.useState)({
		summary: {},
		details: []
	});
	const [activitySummary, setActivitySummary] = (0, import_react.useState)({});
	const [openCoff, setOpenCoff] = (0, import_react.useState)(false);
	const [loginHistory, setLoginHistory] = (0, import_react.useState)([]);
	const [timelineData, setTimelineData] = (0, import_react.useState)([]);
	const [openLogin, setOpenLogin] = (0, import_react.useState)(false);
	const [savingProfile, setSavingProfile] = (0, import_react.useState)(false);
	const [savingLandingPage, setSavingLandingPage] = (0, import_react.useState)(false);
	const [changingPassword, setChangingPassword] = (0, import_react.useState)(false);
	const [editingProfile, setEditingProfile] = (0, import_react.useState)(false);
	const [editingPassword, setEditingPassword] = (0, import_react.useState)(false);
	const [profileBeforeEdit, setProfileBeforeEdit] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [editSettings, setEditSettings] = (0, import_react.useState)({ enabledFields: [
		"name",
		"nameHindi",
		"designation",
		"designationHindi",
		"phone",
		"gmail",
		"profilePhoto",
		"password"
	] });
	const [passwordForm, setPasswordForm] = (0, import_react.useState)({
		currentPassword: "",
		newPassword: "",
		confirmPassword: ""
	});
	const localPhotoUrl = (0, import_react.useMemo)(() => photo ? URL.createObjectURL(photo) : "", [photo]);
	const profileImage = localPhotoUrl || profile.profilePhoto || "";
	(0, import_react.useMemo)(() => dutyStats.reduce((sum, item) => sum + Number(item.count || 0), 0), [dutyStats]);
	const leaveTotal = (0, import_react.useMemo)(() => leaveStats.reduce((sum, item) => sum + Number(item.count || 0), 0), [leaveStats]);
	const trainingTotal = (0, import_react.useMemo)(() => trainingStats.reduce((sum, item) => sum + Number(item.count || 0), 0), [trainingStats]);
	const landingPageOptions = (0, import_react.useMemo)(() => availableLandingPages(user?.permissions || {}), [user?.permissions]);
	const fetchProfile = async () => {
		if (!employeeId) return;
		const res = await api.get(`/profile/${employeeId}`);
		setProfile(res.data || {});
	};
	const fetchEditSettings = async () => {
		const res = await api.get("/profile/edit-settings");
		setEditSettings(res.data || { enabledFields: [] });
	};
	const fetchDutyStats = async () => {
		const res = await api.get("/profile/stats/duty", { params: {
			employeeId,
			year,
			month
		} });
		setDutyStats(res.data?.stats || []);
	};
	const fetchLeaveStats = async () => {
		const res = await api.get("/profile/stats/leave", { params: {
			employeeId,
			year: leaveYear
		} });
		setLeaveStats(res.data?.stats || []);
	};
	const fetchTrainingStats = async () => {
		const res = await api.get("/profile/stats/training", { params: {
			employeeId,
			financialYear: fy
		} });
		setTrainingStats(res.data?.stats || []);
	};
	const fetchCoffStats = async () => {
		const res = await api.get("/profile/stats/coff", { params: { employeeId } });
		setCoffStats(res.data || {
			summary: {},
			details: []
		});
	};
	const fetchActivitySummary = async () => {
		const res = await api.get("/profile/activity-report", { params: { employeeId } });
		setActivitySummary(res.data?.summary || {});
	};
	const fetchLoginHistory = async () => {
		const res = await api.get(`/auth/login-history/${employeeId}`);
		setLoginHistory(res.data || []);
	};
	const fetchTimeline = async () => {
		const res = await api.get(`/roster/shift-history/${employeeId}`);
		setTimelineData((res.data || []).map((row) => ({
			group: row.groupName,
			startDate: row.startDate,
			endDate: row.endDate || "Present"
		})));
	};
	(0, import_react.useEffect)(() => {
		let active = true;
		const load = async () => {
			setLoadingProfile(true);
			try {
				await Promise.all([fetchProfile(), fetchEditSettings()]);
			} catch (error) {
				console.error(error);
			} finally {
				if (active) setLoadingProfile(false);
			}
			window.setTimeout(async () => {
				if (!active || !employeeId) return;
				setLoadingSecondary(true);
				await Promise.allSettled([
					fetchDutyStats(),
					fetchLeaveStats(),
					fetchTrainingStats(),
					fetchCoffStats(),
					fetchActivitySummary(),
					fetchLoginHistory(),
					fetchTimeline()
				]);
				if (active) setLoadingSecondary(false);
			}, 100);
		};
		load();
		return () => {
			active = false;
		};
	}, [employeeId]);
	(0, import_react.useEffect)(() => () => {
		if (localPhotoUrl) URL.revokeObjectURL(localPhotoUrl);
	}, [localPhotoUrl]);
	const handleSave = async () => {
		try {
			const formData = new FormData();
			formData.append("employeeId", employeeId);
			formData.append("name", profile.name || "");
			formData.append("nameHindi", profile.nameHindi || "");
			formData.append("designation", profile.designation || "");
			formData.append("designationHindi", profile.designationHindi || "");
			formData.append("phone", profile.phone || "");
			formData.append("gmail", profile.gmail || profile.email || "");
			if (photo instanceof File) formData.append("photo", photo);
			setSavingProfile(true);
			const res = await api.post("/profile/update", formData, { headers: { "Content-Type": "multipart/form-data" } });
			setProfile(res.data || {});
			setPhoto(null);
			await fetchProfile();
			await refreshSession();
			setNotice({
				severity: "success",
				text: "Profile updated successfully."
			});
			setEditingProfile(false);
			setProfileBeforeEdit(null);
		} catch (error) {
			console.error(error);
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Update failed"
			});
		} finally {
			setSavingProfile(false);
		}
	};
	const handlePasswordChange = async () => {
		try {
			setChangingPassword(true);
			const formData = new FormData();
			formData.append("employeeId", employeeId);
			formData.append("currentPassword", passwordForm.currentPassword || "");
			formData.append("newPassword", passwordForm.newPassword || "");
			formData.append("confirmPassword", passwordForm.confirmPassword || "");
			await api.post("/profile/change-password", formData, { headers: { "Content-Type": "multipart/form-data" } });
			setPasswordForm({
				currentPassword: "",
				newPassword: "",
				confirmPassword: ""
			});
			setNotice({
				severity: "success",
				text: "Password changed successfully."
			});
			setEditingPassword(false);
		} catch (error) {
			console.error(error);
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Password change failed"
			});
		} finally {
			setChangingPassword(false);
		}
	};
	const handleLandingPageSave = async () => {
		const landingPage = String(profile.landingPage || "").trim();
		if (!landingPage) {
			setNotice({
				severity: "warning",
				text: "Select the page to open after login."
			});
			return;
		}
		try {
			setSavingLandingPage(true);
			await api.post("/profile/landing-page", { landingPage });
			await refreshSession();
			setNotice({
				severity: "success",
				text: "Your page after login has been saved."
			});
		} catch (error) {
			console.error(error);
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Page preference could not be saved."
			});
		} finally {
			setSavingLandingPage(false);
		}
	};
	const beginProfileEdit = () => {
		setProfileBeforeEdit({ ...profile });
		setEditingProfile(true);
	};
	const canEdit = (field) => Boolean(editSettings.isAdmin || editSettings.enabledFields?.includes(field));
	const hasEditableProfileFields = [
		"name",
		"nameHindi",
		"designation",
		"designationHindi",
		"phone",
		"gmail",
		"profilePhoto"
	].some(canEdit);
	const cancelProfileEdit = () => {
		if (profileBeforeEdit) setProfile(profileBeforeEdit);
		setPhoto(null);
		setProfileBeforeEdit(null);
		setEditingProfile(false);
	};
	const cancelPasswordEdit = () => {
		setPasswordForm({
			currentPassword: "",
			newPassword: "",
			confirmPassword: ""
		});
		setEditingPassword(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		className: "ui-kit-page ui-kit-profile",
		sx: {
			minHeight: "calc(100vh - 120px)",
			borderRadius: 3,
			background: "#F8FAFC",
			p: {
				xs: 1.5,
				md: 2.5
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						lg: "260px minmax(0,1fr) 230px"
					},
					gap: 2.4
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						component: "aside",
						elevation: 0,
						sx: {
							p: 2.5,
							borderRadius: 6,
							background: "linear-gradient(160deg,#BDE7E3,#EAF4DE 60%,#DFEFB8) !important",
							alignSelf: "start",
							position: { lg: "sticky" },
							top: 20
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 20,
									fontWeight: 950,
									mb: 3
								},
								children: "My Profile"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								src: profileImage,
								sx: {
									width: 152,
									height: 152,
									mx: "auto",
									border: "6px solid white",
									bgcolor: "#178B7A",
									fontSize: 50
								},
								children: (profile.name || employeeId || "?").slice(0, 1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									textAlign: "center",
									fontSize: 22,
									fontWeight: 950,
									mt: 2
								},
								children: profile.name || "Crew member"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									textAlign: "center",
									color: "#456A64",
									fontSize: 13,
									mt: .7
								},
								children: profile.designation || "Crew member"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.3,
								sx: { mt: 3 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => navigate("/crew/dashboard"),
										sx: {
											bgcolor: "#FFFFFFCC",
											p: 1.5,
											textTransform: "none",
											borderRadius: 3
										},
										children: "Crew dashboard"
									}),
									canDelegate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 18 }),
										onClick: () => navigate("/crew/leave?section=delegation"),
										sx: {
											bgcolor: "#FFFFFFCC",
											p: 1.5,
											textTransform: "none",
											borderRadius: 3
										},
										children: "Delegation of power"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											p: 2,
											bgcolor: "#FFFFFFAA",
											borderRadius: 3
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												color: "#456A64"
											},
											children: "Employee ID"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontWeight: 900,
											children: employeeId
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gap: 2.4,
							minWidth: 0
						},
						children: [
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: notice.severity,
								onClose: () => setNotice(null),
								children: notice.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 2.6,
									borderRadius: 5,
									background: "#FFFFFF",
									boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										md: "row"
									},
									spacing: 2.5,
									alignItems: {
										xs: "flex-start",
										md: "center"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { position: "relative" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
											src: profileImage,
											sx: {
												width: 148,
												height: 148,
												background: "#EDE9FE",
												color: "#5B55B2",
												fontSize: 36,
												fontWeight: 950
											},
											children: (profile.name || employeeId || "?").slice(0, 1)
										}), editingProfile && canEdit("profilePhoto") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											component: "label",
											sx: {
												position: "absolute",
												right: -8,
												bottom: -6,
												minWidth: 0,
												width: 38,
												height: 38,
												borderRadius: "50%",
												background: "#5B55B2",
												color: "#fff",
												"&:hover": { background: "#47409A" }
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												hidden: true,
												type: "file",
												accept: "image/*",
												onChange: (event) => setPhoto(event.target.files?.[0] || null)
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											flex: 1,
											minWidth: 0
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											justifyContent: "space-between",
											gap: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 22,
													fontWeight: 950,
													color: "#24213F"
												},
												children: loadingProfile ? "Loading profile..." : profile.name || employeeId || "-"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .3,
													color: "#7B7F9E",
													fontSize: 13,
													fontWeight: 800
												},
												children: profile.designation || "Crew member"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: 1,
												alignItems: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }),
													label: employeeId || "No ID",
													sx: {
														background: "#EEF2FF",
														color: "#4F46E5",
														fontWeight: 900
													}
												}), !editingProfile && hasEditableProfileFields && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													onClick: beginProfileEdit,
													sx: {
														textTransform: "none",
														fontWeight: 900
													},
													children: "Edit profile"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												display: "grid",
												gridTemplateColumns: {
													xs: "1fr",
													md: "repeat(2, minmax(0, 1fr))"
												},
												gap: 1.1,
												mt: 2
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 15 }),
													label: "Employee ID",
													value: profile.employeeId || profile.userId || employeeId
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 15 }),
													label: "Name (Hindi)",
													value: profile.nameHindi || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Designation",
													value: profile.designation || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Desig. (Hindi)",
													value: profile.designationHindi || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 15 }),
													label: "Email",
													value: profile.gmail || profile.email || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 15 }),
													label: "Phone",
													value: profile.phone || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Department",
													value: (profile.departments || []).join(", ") || profile.department || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Section",
													value: (profile.sections || []).join(", ") || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Function",
													value: (profile.functions || []).join(", ") || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 15 }),
													label: "Shift group",
													value: profile.groupName || "General / non-shift"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 15 }),
													label: "Reporting officer",
													value: (profile.reportingOfficers || []).join(", ") || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 15 }),
													label: "Intermediary reporting",
													value: profile.intermediaryReporting || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
													icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 15 }),
													label: "HOD",
													value: profile.hod || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: { gridColumn: {
														xs: "auto",
														md: "1 / -1"
													} },
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoLine, {
														icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 15 }),
														label: "Reporting line",
														value: (profile.reportingLine || []).map((person) => `${person.name} (${person.employeeId})`).join("  →  ") || "-"
													})
												})
											]
										})]
									})]
								}), editingProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 2.3 } }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: {
												xs: "1fr",
												md: "repeat(2, minmax(0, 1fr))"
											},
											gap: 1.5
										},
										children: [
											canEdit("name") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Name",
												value: profile.name || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													name: event.target.value
												})),
												fullWidth: true
											}),
											canEdit("nameHindi") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Name (Hindi)",
												value: profile.nameHindi || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													nameHindi: event.target.value
												})),
												fullWidth: true
											}),
											canEdit("designation") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Designation",
												value: profile.designation || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													designation: event.target.value
												})),
												fullWidth: true
											}),
											canEdit("designationHindi") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Designation (Hindi)",
												value: profile.designationHindi || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													designationHindi: event.target.value
												})),
												fullWidth: true
											}),
											canEdit("phone") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Mobile no",
												value: profile.phone || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													phone: event.target.value
												})),
												fullWidth: true
											}),
											canEdit("gmail") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Mail ID",
												value: profile.gmail || profile.email || "",
												onChange: (event) => setProfile((current) => ({
													...current,
													gmail: event.target.value,
													email: event.target.value
												})),
												fullWidth: true
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1.5,
										justifyContent: "flex-end",
										mt: 2,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											onClick: cancelProfileEdit,
											disabled: savingProfile,
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											onClick: handleSave,
											disabled: savingProfile,
											variant: "contained",
											sx: {
												borderRadius: 2.5,
												px: 3,
												background: "#5B55B2",
												fontWeight: 950,
												textTransform: "none"
											},
											children: savingProfile ? "Saving..." : "Save profile"
										})]
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								elevation: 0,
								sx: {
									p: 2.4,
									borderRadius: 5,
									background: "#FFFFFF",
									boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1.5,
									alignItems: {
										xs: "stretch",
										sm: "center"
									},
									justifyContent: "space-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { minWidth: 0 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 16,
												color: "#24213F",
												fontWeight: 950
											},
											children: "Page after login"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .35,
												color: "#7B7F9E",
												fontSize: 12,
												fontWeight: 750
											},
											children: "Choose your personal starting page. Only pages available to your account are listed."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											sm: "row"
										},
										spacing: 1,
										sx: {
											width: {
												xs: "100%",
												sm: 440
											},
											flexShrink: 0
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
											select: true,
											size: "small",
											label: "Open after login",
											value: landingPageOptions.some((option) => option.value === profile.landingPage) ? profile.landingPage : "",
											onChange: (event) => setProfile((current) => ({
												...current,
												landingPage: event.target.value
											})),
											fullWidth: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: "Select a page"
											}), landingPageOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: option.value,
												children: option.label
											}, option.value))]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											onClick: handleLandingPageSave,
											disabled: savingLandingPage || !profile.landingPage,
											sx: {
												minWidth: 112,
												borderRadius: 2.5,
												background: "#0057B7",
												textTransform: "none",
												fontWeight: 950
											},
											children: savingLandingPage ? "Saving..." : "Save"
										})]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 2.4,
									borderRadius: 5,
									background: "#FFFFFF",
									boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									mb: 1.3,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 16,
											color: "#24213F",
											fontWeight: 950
										},
										children: "Organization record"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: profile.isActive === false ? "Inactive / Transferred" : "Active",
										color: profile.isActive === false ? "default" : "success",
										sx: { fontWeight: 900 }
									})]
								}), (profile.organizationHistory || []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
									spacing: 1,
									children: [...profile.organizationHistory || []].reverse().map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											p: 1.3,
											borderRadius: 2.5,
											background: "#F8FAFC",
											border: "1px solid #E2E8F0"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 12,
													fontWeight: 900,
													color: "#24213F"
												},
												children: [(entry.departments || []).join(", ") || "Department not recorded", entry.sections?.length ? ` · ${entry.sections.join(", ")}` : ""]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748B"
												},
												children: ["Function: ", (entry.functions || []).join(", ") || "-"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748B"
												},
												children: [
													"Reporting: ",
													(entry.reportingOfficers || []).join(", ") || "-",
													entry.intermediaryReporting ? ` · ${entry.intermediaryReporting}` : "",
													entry.hod ? ` · HOD: ${entry.hod}` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													mt: .35,
													fontSize: 10,
													color: "#7B7F9E",
													fontWeight: 800
												},
												children: [
													shortDate(entry.startDate),
													" to ",
													shortDate(entry.endDate),
													entry.reason ? ` · ${entry.reason}` : ""
												]
											})
										]
									}, index))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#7B7F9E"
									},
									children: "No previous organization assignment recorded. Current mapping is shown in the profile header."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 2.6,
									borderRadius: 5,
									background: "#FFFFFF",
									boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									spacing: 1,
									mb: editingPassword ? 1.5 : 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: 1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
											size: 18,
											color: "#5B55B2"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 16,
												color: "#24213F",
												fontWeight: 950
											},
											children: "Password"
										})]
									}), !editingPassword && canEdit("password") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: () => setEditingPassword(true),
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: "Change password"
									})]
								}), editingPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "repeat(3, minmax(0, 1fr))"
										},
										gap: 1.5
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "password",
											label: "Current password",
											value: passwordForm.currentPassword,
											onChange: (event) => setPasswordForm((current) => ({
												...current,
												currentPassword: event.target.value
											})),
											fullWidth: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "password",
											label: "New password",
											value: passwordForm.newPassword,
											onChange: (event) => setPasswordForm((current) => ({
												...current,
												newPassword: event.target.value
											})),
											fullWidth: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "password",
											label: "Confirm password",
											value: passwordForm.confirmPassword,
											onChange: (event) => setPasswordForm((current) => ({
												...current,
												confirmPassword: event.target.value
											})),
											fullWidth: true
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1.5,
									justifyContent: "flex-end",
									mt: 2,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: cancelPasswordEdit,
										disabled: changingPassword,
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: handlePasswordChange,
										disabled: changingPassword,
										variant: "contained",
										sx: {
											borderRadius: 2.5,
											px: 3,
											background: "#24213F",
											fontWeight: 950,
											textTransform: "none"
										},
										children: changingPassword ? "Changing..." : "Change password"
									})]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 2.4,
									borderRadius: 5,
									background: "#FFFFFF",
									boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									mb: 1.5,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 16,
											color: "#24213F",
											fontWeight: 950
										},
										children: "Activity summary"
									}), loadingSecondary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 18,
										sx: { color: "#5B55B2" }
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr 1fr",
											md: "repeat(4, 1fr)"
										},
										gap: 1.3
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatPill, {
											label: "Leave",
											value: activitySummary.leave ?? leaveTotal,
											detail: `${activitySummary.leaveApproved || 0} approved`,
											tone: "pink"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatPill, {
											label: "Training",
											value: activitySummary.training ?? trainingTotal,
											detail: `${activitySummary.trainingDays || 0} approved day(s)`,
											tone: "green"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatPill, {
											label: "C-OFF",
											value: activitySummary.compOff ?? coffStats.summary?.total ?? 0,
											detail: `${activitySummary.compOffUsedDays || 0} used day(s)`,
											tone: "amber"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatPill, {
											label: "Replacement duty",
											value: activitySummary.replacement || 0,
											tone: "blue"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "1.1fr .9fr"
									},
									gap: 2.4
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniListCard, {
									title: "Shift timeline",
									emptyText: "No shift timeline found.",
									items: timelineData.slice(0, 4),
									renderItem: (item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: "22px 1fr auto",
											gap: 1.2,
											alignItems: "center",
											p: 1.3,
											borderRadius: 3,
											background: index % 2 ? "#FFF3FA" : "#F1F0FF"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
												width: 13,
												height: 13,
												borderRadius: "50%",
												background: "#5B55B2",
												boxShadow: "0 0 0 4px #E5E2FF"
											} }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 13,
													fontWeight: 950,
													color: "#24213F"
												},
												children: item.group
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 11,
													fontWeight: 800,
													color: "#7B7F9E"
												},
												children: [
													shortDate(item.startDate),
													" - ",
													shortDate(item.endDate)
												]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {
												size: 17,
												color: "#8B5CF6"
											})
										]
									}, `${item.group}-${index}`)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniListCard, {
									title: "Login history",
									emptyText: "No login records.",
									items: loginHistory.slice(0, 3),
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => setOpenLogin(true),
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: "All login details"
									}),
									renderItem: (item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											p: 1.2,
											borderRadius: 3,
											background: "#F8FAFF"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 900,
												color: "#24213F"
											},
											children: shortDate(item.loginTime)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: "#7B7F9E",
												fontWeight: 800
											},
											children: ["Status: ", item.status || "-"]
										})]
									}, `${item.loginTime}-${index}`)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gap: 2.4,
							alignContent: "start"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: {
								p: 2.4,
								borderRadius: 5,
								background: "#FFFFFF",
								boxShadow: "0 18px 45px rgba(72, 83, 140, 0.08)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 16,
									color: "#24213F",
									fontWeight: 950
								},
								children: "Quick filters"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.2,
								mt: 1.5,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											label: "Month",
											value: month,
											onChange: (event) => setMonth(event.target.value)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											label: "Year",
											value: year,
											onChange: (event) => setYear(event.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: fetchDutyStats,
										variant: "contained",
										sx: {
											background: "#5B55B2",
											borderRadius: 2.5,
											textTransform: "none",
											fontWeight: 950
										},
										children: "Load duty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										label: "Leave year",
										value: leaveYear,
										onChange: (event) => setLeaveYear(event.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: fetchLeaveStats,
										sx: {
											borderRadius: 2.5,
											textTransform: "none",
											fontWeight: 950
										},
										children: "Load leave"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										label: "Financial year",
										value: fy,
										onChange: (event) => setFy(event.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: fetchTrainingStats,
										sx: {
											borderRadius: 2.5,
											textTransform: "none",
											fontWeight: 950
										},
										children: "Load training"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: {
								p: 2.4,
								borderRadius: 5,
								background: "#5B55B2",
								color: "#FFFFFF",
								boxShadow: "0 18px 45px rgba(72, 83, 140, 0.16)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 18,
											fontWeight: 950
										},
										children: "C-OFF Balance"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: 2,
										fontSize: 38,
										fontWeight: 950,
										lineHeight: 1
									},
									children: numberText(coffStats.summary?.available || 0)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .5,
										fontSize: 13,
										fontWeight: 800,
										opacity: .86
									},
									children: [
										"Used ",
										numberText(coffStats.summary?.used || 0),
										" of ",
										numberText(coffStats.summary?.total || 0)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setOpenCoff(true),
									variant: "contained",
									sx: {
										mt: 4,
										width: "100%",
										borderRadius: 2.5,
										background: "#FFFFFF",
										color: "#5B55B2",
										textTransform: "none",
										fontWeight: 950,
										"&:hover": { background: "#F2F0FF" }
									},
									children: "View details"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: openCoff,
				onClose: () => setOpenCoff(false),
				fullWidth: true,
				maxWidth: "md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "C-OFF Register" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: { p: 2 },
					children: (() => {
						const available = (coffStats.details || []).filter((item) => String(item.status || "Available").toLowerCase() === "available");
						const used = (coffStats.details || []).filter((item) => String(item.status || "").toLowerCase() === "used");
						const CoffTable = ({ title, rows, usedTable = false, tone }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							variant: "outlined",
							sx: {
								overflow: "hidden",
								borderColor: tone,
								boxShadow: "none"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								sx: {
									px: 1.5,
									py: 1,
									background: `${tone}16`
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontWeight: 950,
										color: "#0F172A"
									},
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${rows.length} day(s)`,
									sx: {
										fontWeight: 850,
										background: tone,
										color: "#fff"
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: { overflowX: "auto" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Earned date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Expiry date"
										}),
										usedTable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Used date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Source / reason"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: usedTable ? 4 : 3,
										align: "center",
										sx: {
											py: 2.5,
											color: "#64748B"
										},
										children: "No records."
									}) }), rows.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: shortDate(item.earnedDate) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: shortDate(item.expiryDate) }),
										usedTable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: shortDate(item.usedDate) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.reason || "—" })
									] }, `${item.earnedDate}-${item.usedDate || ""}-${index}`))] })]
								})
							})]
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoffTable, {
								title: "Available C-OFF",
								rows: available,
								tone: "#15803D"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoffTable, {
								title: "Used C-OFF",
								rows: used,
								usedTable: true,
								tone: "#C62828"
							})]
						});
					})()
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: openLogin,
				onClose: () => setOpenLogin(false),
				fullWidth: true,
				maxWidth: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "All Login Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: loginHistory.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						mb: 1,
						p: 1.2,
						borderBottom: "1px solid #E5E7EB"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							fontSize: 14,
							children: new Date(item.loginTime).toLocaleString()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							fontSize: 12,
							children: ["Status: ", item.status]
						}),
						item.logoutTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							fontSize: 12,
							children: ["Logout: ", new Date(item.logoutTime).toLocaleString()]
						})
					]
				}, `${item.loginTime}-${index}`)) })]
			})
		]
	});
}
export { Profile as default };
