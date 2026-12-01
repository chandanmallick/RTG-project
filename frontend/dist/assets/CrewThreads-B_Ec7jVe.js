import { Ct as Avatar, D as Clock3, H as require_dayjs_min, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, O as ClipboardList, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _ as MessageSquare, ft as DialogTitle, g as RefreshCw, ht as Dialog, k as ChevronDown, m as Search, mt as DialogActions, pt as DialogContent, s as useAuth, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as Collapse } from "./Collapse-DihJOjI5.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { n as Radio, t as RadioGroup } from "./RadioGroup-CFnaJ311.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Link2 } from "./link-2-CNTrs95j.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as PencilLine } from "./pencil-line-BCZwEEXu.js";
import { t as Send } from "./send-klUcWFlD.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as Users } from "./users-B1f1gJvY.js";
// node_modules/lucide-react/dist/esm/icons/calendar-clock.js
/**
* lucide-react v0.284.0 - ISC
*/
var CalendarClock = createLucideIcon("CalendarClock", [
	["path", {
		d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",
		key: "1osxxc"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M3 10h5",
		key: "r794hk"
	}],
	["path", {
		d: "M17.5 17.5 16 16.25V14",
		key: "re2vv1"
	}],
	["path", {
		d: "M22 16a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z",
		key: "ame013"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/file-image.js
/**
* lucide-react v0.284.0 - ISC
*/
var FileImage = createLucideIcon("FileImage", [
	["path", {
		d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
		key: "1nnpy2"
	}],
	["polyline", {
		points: "14 2 14 8 20 8",
		key: "1ew0cm"
	}],
	["circle", {
		cx: "10",
		cy: "13",
		r: "2",
		key: "6v46hv"
	}],
	["path", {
		d: "m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22",
		key: "17vly1"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/file-plus-2.js
/**
* lucide-react v0.284.0 - ISC
*/
var FilePlus2 = createLucideIcon("FilePlus2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4",
		key: "702lig"
	}],
	["polyline", {
		points: "14 2 14 8 20 8",
		key: "1ew0cm"
	}],
	["path", {
		d: "M3 15h6",
		key: "4e2qda"
	}],
	["path", {
		d: "M6 12v6",
		key: "1u72j0"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/file.js
/**
* lucide-react v0.284.0 - ISC
*/
var File = createLucideIcon("File", [["path", {
	d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
	key: "1nnpy2"
}], ["polyline", {
	points: "14 2 14 8 20 8",
	key: "1ew0cm"
}]]);
// node_modules/lucide-react/dist/esm/icons/paperclip.js
/**
* lucide-react v0.284.0 - ISC
*/
var Paperclip = createLucideIcon("Paperclip", [["path", {
	d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
	key: "1u3ebp"
}]]);
// src/pages/crew/CrewThreads.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
var import_jsx_runtime = require_jsx_runtime();
var initials = (name) => String(name || "U").split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
var formatBytes = (value) => {
	const size = Number(value || 0);
	if (size < 1024) return `${size} B`;
	if (size < 1024 ** 2) return `${(size / 1024).toFixed(1)} KB`;
	return `${(size / 1024 ** 2).toFixed(1)} MB`;
};
var errorText = (error, fallback) => error?.response?.data?.detail || error?.message || fallback;
var officeProtocol = (link) => {
	const extension = String(link?.extension || link?.name?.split(".").pop() || "").toLowerCase();
	if (["doc", "docx"].includes(extension)) return "ms-word";
	if (["xls", "xlsx"].includes(extension)) return "ms-excel";
	if (["ppt", "pptx"].includes(extension)) return "ms-powerpoint";
	return "";
};
function CrewThreads() {
	const { user } = useAuth();
	const canWrite = user?.permissions?.crew_threads?.write !== false;
	const canApprove = Boolean(user?.permissions?.crew_threads?.approve);
	const [threads, setThreads] = (0, import_react.useState)([]);
	const [selectedId, setSelectedId] = (0, import_react.useState)("");
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [postHeading, setPostHeading] = (0, import_react.useState)("");
	const [postAt, setPostAt] = (0, import_react.useState)((0, import_dayjs_min.default)().format("YYYY-MM-DDTHH:mm"));
	const [postComposerOpen, setPostComposerOpen] = (0, import_react.useState)(false);
	const [files, setFiles] = (0, import_react.useState)([]);
	const [sharePointLinks, setSharePointLinks] = (0, import_react.useState)([]);
	const [shareOpen, setShareOpen] = (0, import_react.useState)(false);
	const [shareName, setShareName] = (0, import_react.useState)("");
	const [shareUrl, setShareUrl] = (0, import_react.useState)("");
	const [options, setOptions] = (0, import_react.useState)({
		employees: [],
		units: [],
		groups: []
	});
	const [audienceMode, setAudienceMode] = (0, import_react.useState)("everyone");
	const [audienceEmployees, setAudienceEmployees] = (0, import_react.useState)([]);
	const [audienceUnits, setAudienceUnits] = (0, import_react.useState)([]);
	const [audienceGroups, setAudienceGroups] = (0, import_react.useState)([]);
	const [meetingAt, setMeetingAt] = (0, import_react.useState)((0, import_dayjs_min.default)().add(15, "minute").format("YYYY-MM-DDTHH:mm"));
	const [draftFiles, setDraftFiles] = (0, import_react.useState)([]);
	const [expandedThreadId, setExpandedThreadId] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [newOpen, setNewOpen] = (0, import_react.useState)(false);
	const [newTitle, setNewTitle] = (0, import_react.useState)("");
	const [newDescription, setNewDescription] = (0, import_react.useState)("");
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [editMeetingAt, setEditMeetingAt] = (0, import_react.useState)("");
	const [savingMeeting, setSavingMeeting] = (0, import_react.useState)(false);
	const [editPost, setEditPost] = (0, import_react.useState)(null);
	const [editPostHeading, setEditPostHeading] = (0, import_react.useState)("");
	const [editPostText, setEditPostText] = (0, import_react.useState)("");
	const [editPostAt, setEditPostAt] = (0, import_react.useState)("");
	const [savingPost, setSavingPost] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const draftFileRef = (0, import_react.useRef)(null);
	const messageEndRef = (0, import_react.useRef)(null);
	const selectedThread = (0, import_react.useMemo)(() => threads.find((item) => item.id === selectedId), [threads, selectedId]);
	const threadMoment = (thread) => (0, import_dayjs_min.default)(thread?.meetingAt || thread?.updatedAt || thread?.createdAt);
	const loadThreads = async ({ quiet = false } = {}) => {
		if (!quiet) setLoading(true);
		try {
			const next = (await api.get("/threads", { params: { search } })).data || [];
			setThreads(next);
			setSelectedId((current) => current && next.some((item) => item.id === current) ? current : next[0]?.id || "");
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Crew threads could not be loaded.")
			});
		} finally {
			if (!quiet) setLoading(false);
		}
	};
	const loadOptions = async () => {
		try {
			const result = await api.get("/threads/options");
			setOptions(result.data || {
				employees: [],
				units: [],
				groups: []
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Thread access options could not be loaded.")
			});
		}
	};
	const loadMessages = async (threadId = selectedId, { quiet = false } = {}) => {
		if (!threadId) {
			setMessages([]);
			return;
		}
		try {
			const result = await api.get(`/threads/${threadId}/messages`);
			setMessages(result.data || []);
			if (!quiet) loadThreads({ quiet: true });
			if (!quiet) window.setTimeout(() => messageEndRef.current?.scrollIntoView({ block: "end" }), 30);
		} catch (error) {
			if (!quiet) setNotice({
				severity: "error",
				text: errorText(error, "Messages could not be loaded.")
			});
		}
	};
	(0, import_react.useEffect)(() => {
		loadThreads();
		loadOptions();
	}, []);
	(0, import_react.useEffect)(() => {
		loadMessages(selectedId);
	}, [selectedId]);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => {
			loadThreads({ quiet: true });
			if (selectedId) loadMessages(selectedId, { quiet: true });
		}, 15e3);
		return () => window.clearInterval(timer);
	}, [selectedId, search]);
	const createThread = async () => {
		if (!newTitle.trim()) return;
		setCreating(true);
		try {
			const result = await api.post("/threads", {
				title: newTitle.trim(),
				description: newDescription.trim(),
				meetingAt: meetingAt ? new Date(meetingAt).toISOString() : null,
				audience: audienceMode === "everyone" ? { scope: "everyone" } : {
					scope: "restricted",
					employeeIds: audienceEmployees.map((item) => item.id),
					unitIds: audienceUnits.map((item) => item.id),
					groupNames: audienceGroups.map((item) => item.name)
				}
			});
			if (newDescription.trim() || draftFiles.length) {
				const form = new FormData();
				form.append("heading", newTitle.trim());
				form.append("text", newDescription.trim());
				form.append("meeting_at", meetingAt ? new Date(meetingAt).toISOString() : "");
				form.append("sharepoint_links", "[]");
				draftFiles.forEach((item) => form.append("files", item));
				await api.post(`/threads/${result.data.id}/messages`, form, { headers: { "Content-Type": "multipart/form-data" } });
			}
			setNewOpen(false);
			setNewTitle("");
			setNewDescription("");
			setMeetingAt((0, import_dayjs_min.default)().add(15, "minute").format("YYYY-MM-DDTHH:mm"));
			setDraftFiles([]);
			setAudienceMode("everyone");
			setAudienceEmployees([]);
			setAudienceUnits([]);
			setAudienceGroups([]);
			if (draftFileRef.current) draftFileRef.current.value = "";
			await loadThreads({ quiet: true });
			setSelectedId(result.data.id);
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Thread could not be created.")
			});
		} finally {
			setCreating(false);
		}
	};
	const postMessage = async () => {
		if (!selectedId || !postHeading.trim() || !message.trim() && !files.length && !sharePointLinks.length) return;
		setSending(true);
		try {
			const form = new FormData();
			form.append("heading", postHeading.trim());
			form.append("text", message.trim());
			form.append("meeting_at", postAt ? new Date(postAt).toISOString() : "");
			form.append("sharepoint_links", JSON.stringify(sharePointLinks));
			files.forEach((item) => form.append("files", item));
			await api.post(`/threads/${selectedId}/messages`, form, { headers: { "Content-Type": "multipart/form-data" } });
			setMessage("");
			setPostHeading("");
			setPostAt((0, import_dayjs_min.default)().format("YYYY-MM-DDTHH:mm"));
			setPostComposerOpen(false);
			setFiles([]);
			setSharePointLinks([]);
			if (fileRef.current) fileRef.current.value = "";
			await Promise.all([loadMessages(selectedId), loadThreads({ quiet: true })]);
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Message could not be posted.")
			});
		} finally {
			setSending(false);
		}
	};
	const addSharePointLink = () => {
		const url = shareUrl.trim();
		try {
			const parsed = new URL(url);
			const host = parsed.hostname.toLowerCase();
			if (parsed.protocol !== "https:" || !(host === "sharepoint.com" || host.endsWith(".sharepoint.com"))) throw new Error();
		} catch {
			setNotice({
				severity: "error",
				text: "Enter a secure SharePoint URL."
			});
			return;
		}
		setSharePointLinks((current) => [...current, {
			name: shareName.trim() || "SharePoint attachment",
			url
		}].slice(0, 10));
		setShareName("");
		setShareUrl("");
		setShareOpen(false);
	};
	const openSharePointLink = (link, inBrowser = false) => {
		const protocol = officeProtocol(link);
		if (!inBrowser && protocol) {
			window.location.href = `${protocol}:ofe|u|${link.url}`;
			return;
		}
		window.open(link.url, "_blank", "noopener,noreferrer");
	};
	const audienceLabel = (thread) => {
		const audience = thread?.audience || {};
		if (audience.scope !== "restricted") return "Everyone";
		const values = [
			...(audience.employees || []).map((item) => item.name),
			...(audience.units || []).map((item) => item.name),
			...(audience.groups || []).map((item) => item.name)
		];
		return values.slice(0, 2).join(", ") + (values.length > 2 ? ` +${values.length - 2}` : "");
	};
	const openMeetingEditor = () => {
		if (!selectedThread) return;
		const value = (0, import_dayjs_min.default)(selectedThread.meetingAt || selectedThread.updatedAt || selectedThread.createdAt);
		setEditMeetingAt(value.isValid() ? value.format("YYYY-MM-DDTHH:mm") : "");
		setEditOpen(true);
	};
	const saveMeetingEditor = async () => {
		if (!selectedThread) return;
		setSavingMeeting(true);
		try {
			await api.patch(`/threads/${selectedThread.id}`, { meetingAt: editMeetingAt ? new Date(editMeetingAt).toISOString() : null });
			setEditOpen(false);
			await loadThreads({ quiet: true });
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Meeting date could not be updated.")
			});
		} finally {
			setSavingMeeting(false);
		}
	};
	const openPostEditor = (item) => {
		setEditPost(item);
		setEditPostHeading(item.heading || item.text?.split(/\r?\n/).find(Boolean)?.slice(0, 180) || "Post");
		setEditPostText(item.text || "");
		const value = (0, import_dayjs_min.default)(item.meetingAt || item.createdAt);
		setEditPostAt(value.isValid() ? value.format("YYYY-MM-DDTHH:mm") : "");
	};
	const savePostEditor = async () => {
		if (!editPost) return;
		setSavingPost(true);
		try {
			await api.patch(`/threads/messages/${editPost.id}`, {
				heading: editPostHeading,
				text: editPostText,
				meetingAt: editPostAt ? new Date(editPostAt).toISOString() : null
			});
			setEditPost(null);
			if (selectedId) await loadMessages(selectedId);
			await loadThreads({ quiet: true });
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Post could not be updated.")
			});
		} finally {
			setSavingPost(false);
		}
	};
	const approvePost = async (item) => {
		try {
			await api.post(`/threads/messages/${item.id}/approve`);
			setNotice({
				severity: "success",
				text: `Approved ${item.heading || "document post"}.`
			});
			await loadMessages(selectedId);
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Document could not be approved.")
			});
		}
	};
	const downloadAttachment = async (attachment) => {
		try {
			const result = await api.get(attachment.downloadUrl.replace("/api/crew", ""), { responseType: "blob" });
			const url = URL.createObjectURL(result.data);
			const link = document.createElement("a");
			link.href = url;
			link.download = attachment.name || "attachment";
			link.click();
			URL.revokeObjectURL(url);
		} catch (error) {
			setNotice({
				severity: "error",
				text: errorText(error, "Attachment could not be downloaded.")
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: {
				xs: 1.5,
				md: 2.5
			},
			minHeight: "calc(100vh - 92px)",
			background: "#F4F7FB"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					mb: 1.25,
					px: {
						xs: 1.75,
						md: 2.25
					},
					py: 1.15,
					color: "#fff",
					borderRadius: 3,
					background: "linear-gradient(105deg,#08103A 0%,#0057B7 62%,#1378DD 100%)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					alignItems: { md: "center" },
					justifyContent: "space-between",
					gap: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							alignItems: "center",
							gap: 1,
							sx: { mb: .35 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { size: 12 }),
								label: "Crew notices",
								sx: {
									color: "#E8F2FF",
									bgcolor: "rgba(255,255,255,.14)",
									fontWeight: 900
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 20,
								fontWeight: 950
							},
							children: "Crew Notices"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .1,
								fontSize: 11.5,
								opacity: .9
							},
							children: "Publish dated notices, meeting notes and documents with audience control."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .75,
						alignItems: "center",
						children: [
							user?.permissions?.audit_trail?.view && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									window.location.href = "/admin/audit-trail?section=Crew%20Notices";
								},
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { size: 14 }),
								sx: {
									minHeight: 30,
									px: 1,
									py: .25,
									color: "#fff",
									border: "1px solid rgba(255,255,255,.55)",
									fontSize: 10.5,
									fontWeight: 850
								},
								children: "Audit trail"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									loadThreads();
									if (selectedId) loadMessages(selectedId);
								},
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }),
								sx: {
									minHeight: 30,
									px: 1,
									py: .25,
									color: "#fff",
									border: "1px solid rgba(255,255,255,.55)",
									fontSize: 10.5,
									fontWeight: 850
								},
								children: "Refresh"
							}),
							canWrite && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								onClick: () => setNewOpen(true),
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }),
								sx: {
									minHeight: 30,
									px: 1.05,
									py: .25,
									bgcolor: "#fff",
									color: "#0057B7",
									fontSize: 10.5,
									fontWeight: 900,
									"&:hover": { bgcolor: "#EAF2FF" }
								},
								children: "New notice"
							})
						]
					})]
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				sx: { mb: 1.5 },
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					height: "calc(100vh - 230px)",
					minHeight: 580,
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						md: "390px minmax(0,1fr)"
					},
					overflow: "hidden",
					border: "1px solid #D7E3F4",
					borderRadius: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: {
							xs: selectedId ? "none" : "flex",
							md: "flex"
						},
						flexDirection: "column",
						minHeight: 0,
						borderRight: { md: "1px solid #D7E3F4" },
						background: "linear-gradient(180deg,#FBFDFF 0%,#F7FAFE 100%)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.5,
								pb: 1.1
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								justifyContent: "space-between",
								gap: 1,
								sx: { mb: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 900,
										color: "#31577D",
										letterSpacing: ".02em",
										textTransform: "uppercase"
									},
									children: "Notice board"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${threads.length} posts`,
									sx: {
										height: 22,
										fontWeight: 850,
										bgcolor: "#EAF2FF",
										color: "#0057B7"
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								size: "small",
								value: search,
								onChange: (event) => setSearch(event.target.value),
								onKeyDown: (event) => event.key === "Enter" && loadThreads(),
								placeholder: "Search notices",
								InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
									position: "start",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 })
								}) }
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								flex: 1,
								overflowY: "auto",
								p: 1.25
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: { pr: .5 },
								children: threads.map((thread) => {
									const moment = threadMoment(thread);
									const preview = thread.lastMessage?.text || thread.description || "No message yet.";
									const isOpen = expandedThreadId === thread.id;
									const audienceText = thread.audience?.scope === "restricted" ? audienceLabel(thread) : "Everyone with access";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: { pb: 1.35 },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
											elevation: 0,
											onClick: () => setSelectedId(thread.id),
											sx: {
												cursor: "pointer",
												borderRadius: 4,
												border: thread.id === selectedId ? "1px solid #5FA8FF" : "1px solid #D9E6F5",
												background: thread.id === selectedId ? "linear-gradient(180deg,#FFFFFF 0%,#EEF6FF 100%)" : "#fff",
												boxShadow: thread.id === selectedId ? "0 12px 35px rgba(0,87,183,.12)" : "0 10px 30px rgba(15,23,42,.04)",
												overflow: "hidden"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: { p: 1.35 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													alignItems: "flex-start",
													justifyContent: "space-between",
													gap: 1,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														sx: {
															minWidth: 0,
															flex: 1
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
																direction: "row",
																alignItems: "center",
																gap: 1,
																sx: {
																	mb: .6,
																	flexWrap: "wrap"
																},
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 11 }),
																		label: moment.format("DD MMM, HH:mm"),
																		sx: {
																			height: 22,
																			fontWeight: 900,
																			bgcolor: "#EAF2FF",
																			color: "#0057B7"
																		}
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: thread.audience?.scope === "restricted" ? "Restricted" : "Open",
																		sx: {
																			height: 22,
																			fontWeight: 900,
																			bgcolor: thread.audience?.scope === "restricted" ? "#FFF4E5" : "#E8FAF1",
																			color: thread.audience?.scope === "restricted" ? "#B45309" : "#047857"
																		}
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: `${thread.messageCount || 0} notes`,
																		sx: {
																			height: 22,
																			fontWeight: 900,
																			bgcolor: "#F4F7FB",
																			color: "#475569"
																		}
																	}),
																	thread.unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																		size: "small",
																		label: `${thread.unreadCount} new`,
																		sx: {
																			height: 22,
																			fontWeight: 900,
																			bgcolor: "#FFE4E6",
																			color: "#BE123C"
																		}
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 15.5,
																	fontWeight: 950,
																	color: "#0F172A",
																	lineHeight: 1.2
																},
																children: thread.title
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	mt: .55,
																	color: "#64748B",
																	fontSize: 11.5,
																	lineHeight: 1.45,
																	whiteSpace: "nowrap",
																	overflow: "hidden",
																	textOverflow: "ellipsis"
																},
																children: preview
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
														size: "small",
														onClick: (event) => {
															event.stopPropagation();
															setExpandedThreadId((current) => current === thread.id ? "" : thread.id);
														},
														sx: {
															color: "#0057B7",
															mt: -.2
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
															size: 17,
															style: {
																transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
																transition: "transform 0.18s ease"
															}
														})
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													alignItems: "center",
													justifyContent: "space-between",
													gap: 1,
													sx: { mt: 1.1 },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															fontSize: 10.5,
															fontWeight: 800,
															color: "#94A3B8"
														},
														children: [
															"By ",
															thread.createdBy?.name || thread.createdBy?.employeeId || "Crew member",
															" · ",
															audienceText
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															fontWeight: 800,
															color: "#94A3B8"
														},
														children: moment.format("ddd")
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
												in: isOpen,
												timeout: "auto",
												unmountOnExit: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														px: 1.35,
														pb: 1.35,
														pt: 0,
														borderTop: "1px dashed #D9E6F5",
														background: "#FCFEFF"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 12.2,
															color: "#334155",
															lineHeight: 1.55,
															whiteSpace: "pre-wrap"
														},
														children: thread.description || "No extra note provided."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														gap: .75,
														sx: {
															mt: 1,
															flexWrap: "wrap"
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: `Posted: ${moment.format("DD MMM YYYY, HH:mm")}`,
															sx: {
																height: 22,
																fontWeight: 850,
																bgcolor: "#EFF6FF",
																color: "#1D4ED8"
															}
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: thread.meetingAt ? "Dated notice" : "Published notice",
															sx: {
																height: 22,
																fontWeight: 850,
																bgcolor: "#F8FAFC",
																color: "#475569"
															}
														})]
													})]
												})
											})]
										})
									}, thread.id);
								})
							}), !threads.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 3,
									textAlign: "center",
									color: "#64748B"
								},
								children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 24 }) : "No notices found."
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: {
							xs: selectedId ? "flex" : "none",
							md: "flex"
						},
						flexDirection: "column",
						minWidth: 0,
						minHeight: 0,
						background: "#fff"
					},
					children: selectedThread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 2,
								py: 1.35,
								borderBottom: "1px solid #D7E3F4",
								background: "#fff"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								justifyContent: "space-between",
								gap: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { minWidth: 0 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										noWrap: true,
										sx: {
											color: "#0F172A",
											fontSize: 18,
											fontWeight: 950,
											letterSpacing: "-.02em"
										},
										children: selectedThread.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										gap: .75,
										sx: {
											mt: .35,
											flexWrap: "wrap"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												icon: selectedThread.audience?.scope === "restricted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 12 }),
												label: audienceLabel(selectedThread),
												sx: {
													height: 20,
													maxWidth: 260,
													fontSize: 9.5
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { size: 12 }),
												label: threadMoment(selectedThread).format("DD MMM YYYY, HH:mm"),
												sx: {
													height: 20,
													fontSize: 9.5,
													bgcolor: "#EAF2FF",
													color: "#0057B7",
													fontWeight: 850
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												onClick: openMeetingEditor,
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilLine, { size: 13 }),
												sx: {
													height: 24,
													minWidth: 0,
													px: 1,
													fontSize: 10.5,
													fontWeight: 900,
													textTransform: "none",
													color: "#0057B7",
													border: "1px solid #CFE0F5",
													bgcolor: "#F8FBFF"
												},
												children: "Edit time"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setSelectedId(""),
									sx: {
										display: { md: "none" },
										minWidth: 0
									},
									children: "Back"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									mt: 1.15,
									px: 1.15,
									py: .85,
									borderRadius: 2.5,
									border: "1px solid #DCE8F7",
									background: "linear-gradient(180deg,#F8FBFF 0%,#FFFFFF 100%)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1,
									sx: { mb: .75 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											fontWeight: 950,
											color: "#31577D",
											textTransform: "uppercase",
											letterSpacing: ".04em"
										},
										children: "Thread timeline"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: `${selectedThread.messageCount || 0} posts`,
										sx: {
											height: 20,
											fontSize: 9.5,
											bgcolor: "#F8FAFC",
											color: "#475569",
											fontWeight: 850
										}
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									sx: { flexWrap: "wrap" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: `Created ${(0, import_dayjs_min.default)(selectedThread.createdAt).format("DD MMM YYYY, HH:mm")}`,
										sx: {
											height: 22,
											fontWeight: 850,
											bgcolor: "#F8FAFC",
											color: "#334155"
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: `Updated ${(0, import_dayjs_min.default)(selectedThread.updatedAt).format("DD MMM YYYY, HH:mm")}`,
										sx: {
											height: 22,
											fontWeight: 850,
											bgcolor: "#F8FAFC",
											color: "#334155"
										}
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								flex: 1,
								overflowY: "auto",
								p: {
									xs: 1.4,
									md: 2
								},
								position: "relative",
								background: "linear-gradient(#F8FAFD,#FFFFFF)",
								"&:before": {
									content: "\"\"",
									display: {
										xs: "none",
										sm: "block"
									},
									position: "absolute",
									zIndex: 0,
									top: 26,
									bottom: 66,
									left: "50%",
									borderLeft: "2px solid #C9DDF2"
								}
							},
							children: [
								messages.map((item, index) => {
									const own = String(item.createdBy?.employeeId || "") === String(user?.employeeId || user?.userId || "");
									const title = item.heading || (item.text ? item.text.split(/\r?\n/).find(Boolean)?.slice(0, 90) || "Post" : item.attachments?.length ? "Attachment post" : "Post");
									const postMoment = (0, import_dayjs_min.default)(item.meetingAt || item.createdAt);
									const isRight = index % 2 === 0;
									const pendingApproval = item.approvalStatus === "pending";
									const canOpenDocuments = !pendingApproval || own || canApprove;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: {
												xs: "58px minmax(0,1fr)",
												sm: "minmax(0,1fr) 42px minmax(0,1fr)"
											},
											columnGap: 1.25,
											position: "relative",
											zIndex: 1,
											pb: 2.2
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													gridColumn: {
														xs: 1,
														sm: isRight ? 1 : 3
													},
													textAlign: {
														xs: "right",
														sm: isRight ? "right" : "left"
													},
													pt: .5,
													pr: {
														xs: .25,
														sm: isRight ? .5 : 0
													},
													pl: { sm: isRight ? 0 : .5 }
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#172033",
															fontSize: {
																xs: 13,
																sm: 18
															},
															lineHeight: 1,
															fontWeight: 950
														},
														children: postMoment.format("DD")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#64748B",
															fontSize: 10.5,
															fontWeight: 900,
															textTransform: "uppercase"
														},
														children: postMoment.format("MMM")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															display: {
																xs: "none",
																sm: "block"
															},
															color: "#94A3B8",
															fontSize: 9.5
														},
														children: postMoment.format("HH:mm")
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													gridColumn: { sm: 2 },
													display: {
														xs: "none",
														sm: "block"
													},
													position: "relative"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
													position: "absolute",
													top: 8,
													left: "50%",
													transform: "translateX(-50%)",
													width: 16,
													height: 16,
													borderRadius: "50%",
													bgcolor: own ? "#0057B7" : "#00A39A",
													border: "3px solid #F3F8FF",
													boxShadow: "0 0 0 2px #78B7F5"
												} })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													gridColumn: {
														xs: 2,
														sm: isRight ? 3 : 1
													},
													gridRow: 1,
													minWidth: 0
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: isRight ? "row" : "row-reverse",
													alignItems: "center",
													gap: .75,
													sx: {
														mb: .5,
														flexWrap: "wrap"
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: title,
															sx: {
																height: 21,
																maxWidth: 220,
																bgcolor: own ? "#DDEBFF" : "#E7F8F5",
																color: own ? "#0057B7" : "#087A72",
																fontWeight: 900
															}
														}),
														item.isUnread && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: "New",
															sx: {
																height: 21,
																bgcolor: "#FFE4E6",
																color: "#BE123C",
																fontWeight: 950
															}
														}),
														pendingApproval ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: "Pending approval",
															sx: {
																height: 21,
																bgcolor: "#FFF4E5",
																color: "#B45309",
																fontWeight: 950
															}
														}) : item.attachments?.length || item.sharePointLinks?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 12 }),
															label: "Approved",
															sx: {
																height: 21,
																bgcolor: "#E8FAF1",
																color: "#047857",
																fontWeight: 950
															}
														}) : null,
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																color: "#64748B",
																fontSize: 10.5,
																fontWeight: 800
															},
															children: postMoment.format("DD MMM YYYY, HH:mm")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																color: "#94A3B8",
																fontSize: 10.5
															},
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																color: "#64748B",
																fontSize: 10.5,
																fontWeight: 800
															},
															children: item.createdBy?.name || item.createdBy?.employeeId
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
															sx: {
																width: 25,
																height: 25,
																ml: isRight ? "auto" : 0,
																mr: isRight ? 0 : "auto",
																bgcolor: own ? "#0057B7" : "#DCE8F5",
																color: own ? "#fff" : "#31577D",
																fontSize: 9,
																fontWeight: 900
															},
															children: initials(item.createdBy?.name)
														}),
														canWrite && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
															size: "small",
															onClick: () => openPostEditor(item),
															sx: {
																width: 25,
																height: 25,
																color: "#0057B7",
																border: "1px solid #CFE0F5"
															},
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilLine, { size: 13 })
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														px: 1.2,
														py: .95,
														border: "1px solid",
														borderColor: own ? "#B8D3F3" : "#BFD9F8",
														borderRadius: 2.5,
														background: own ? "#EAF3FF" : "#F3F8FF",
														boxShadow: "0 4px 14px rgba(15,23,42,.045)"
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																mb: .35,
																fontSize: 11.5,
																fontWeight: 900,
																color: "#334155"
															},
															children: title
														}),
														item.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																display: "-webkit-box",
																WebkitLineClamp: 2,
																WebkitBoxOrient: "vertical",
																overflow: "hidden",
																color: "#172033",
																fontSize: 13,
																lineHeight: 1.42
															},
															children: item.text
														}),
														pendingApproval && canApprove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															variant: "contained",
															color: "success",
															startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 14 }),
															onClick: () => approvePost(item),
															sx: {
																mt: .75,
																textTransform: "none",
																fontWeight: 900
															},
															children: "Approve document"
														}),
														pendingApproval && !canOpenDocuments && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
															severity: "warning",
															sx: {
																mt: .75,
																py: 0,
																fontSize: 11
															},
															children: "Document access will be available after approval."
														}),
														canOpenDocuments && (item.attachments || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
															direction: "row",
															gap: .75,
															sx: {
																mt: .75,
																flexWrap: "wrap"
															},
															children: (item.attachments || []).map((attachment) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																onClick: () => downloadAttachment(attachment),
																startIcon: attachment.isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileImage, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { size: 16 }),
																endIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
																sx: {
																	minHeight: 30,
																	px: 1,
																	justifyContent: "flex-start",
																	textTransform: "none",
																	color: "#0057B7",
																	bgcolor: "#F5F9FF",
																	border: "1px solid #D6E6FA",
																	overflow: "hidden"
																},
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																	noWrap: true,
																	sx: {
																		fontSize: 10.5,
																		fontWeight: 850
																	},
																	children: attachment.name
																})
															}, attachment.id))
														}),
														canOpenDocuments && (item.sharePointLinks || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
															direction: "row",
															gap: .75,
															sx: {
																mt: .75,
																flexWrap: "wrap"
															},
															children: (item.sharePointLinks || []).map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																size: "small",
																icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { size: 12 }),
																label: link.name,
																onClick: () => openSharePointLink(link),
																sx: {
																	height: 22,
																	bgcolor: "#F2FBF8",
																	color: "#087A5B",
																	fontWeight: 850,
																	cursor: "pointer"
																}
															}, link.id))
														})
													]
												})]
											})
										]
									}, item.id);
								}),
								!messages.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										py: 8,
										textAlign: "center",
										color: "#64748B"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 38 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: 1,
											fontWeight: 850
										},
										children: "Start this crew discussion"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messageEndRef })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.5,
								borderTop: "1px solid #D7E3F4",
								background: "#fff"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									sx: { mb: postComposerOpen ? 1.1 : 0 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 900,
											color: "#31577D"
										},
										children: "Add timeline post"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => setPostComposerOpen((value) => !value),
										disabled: !canWrite || sending,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }),
										sx: {
											minHeight: 28,
											py: 0,
											textTransform: "none",
											fontSize: 11,
											fontWeight: 900
										},
										children: postComposerOpen ? "Close" : "Add new post"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
									in: postComposerOpen,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											md: "row"
										},
										gap: 1,
										sx: { mb: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											fullWidth: true,
											disabled: !canWrite || sending,
											label: "Post heading",
											value: postHeading,
											onChange: (event) => setPostHeading(event.target.value),
											inputProps: { maxLength: 180 }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "datetime-local",
											disabled: !canWrite || sending,
											label: "Meeting / post time",
											value: postAt,
											onChange: (event) => setPostAt(event.target.value),
											InputLabelProps: { shrink: true },
											sx: { minWidth: { md: 230 } }
										})]
									})
								}),
								(files.length > 0 || sharePointLinks.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									gap: .75,
									flexWrap: "wrap",
									sx: { mb: 1 },
									children: [files.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { size: 13 }),
										label: `${item.name} (${formatBytes(item.size)})`,
										onDelete: () => setFiles((current) => current.filter((_, position) => position !== index))
									}, `${item.name}-${index}`)), sharePointLinks.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										color: "success",
										variant: "outlined",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { size: 13 }),
										label: item.name,
										onDelete: () => setSharePointLinks((current) => current.filter((_, position) => position !== index))
									}, `${item.url}-${index}`))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "flex-end",
									gap: 1,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											title: "Attach text, PDF, Word, Excel, PowerPoint or image files",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												disabled: !canWrite || sending,
												onClick: () => fileRef.current?.click(),
												sx: { border: "1px solid #C7D7EA" },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { size: 19 })
											}) })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											title: "Attach a SharePoint link",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												disabled: !canWrite || sending || sharePointLinks.length >= 10,
												onClick: () => setShareOpen(true),
												sx: {
													border: "1px solid #B9DCCD",
													color: "#087A5B"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { size: 19 })
											}) })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: fileRef,
											hidden: true,
											multiple: true,
											type: "file",
											accept: ".txt,.csv,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.gif,.webp,.bmp",
											onChange: (event) => setFiles(Array.from(event.target.files || []).slice(0, 10))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											fullWidth: true,
											multiline: true,
											minRows: postComposerOpen ? 3 : 1,
											maxRows: 6,
											disabled: !canWrite || sending,
											value: message,
											onChange: (event) => setMessage(event.target.value),
											placeholder: canWrite ? postComposerOpen ? "Post description / detailed note" : "Click Add new post to enter heading, time and description" : "This page is read-only for your account"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											disabled: !canWrite || sending || !postComposerOpen || !postHeading.trim() || !message.trim() && !files.length && !sharePointLinks.length,
											onClick: postMessage,
											startIcon: sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
												size: 15,
												color: "inherit"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 17 }),
											sx: {
												minHeight: 44,
												px: 2.25,
												bgcolor: "#0057B7",
												fontWeight: 900
											},
											children: "Publish"
										})
									]
								})
							]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							flex: 1,
							display: "grid",
							placeItems: "center",
							color: "#64748B"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { textAlign: "center" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 48 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: 1,
									fontWeight: 900
								},
								children: "Select or create a crew notice"
							})]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: editOpen,
				onClose: () => !savingMeeting && setEditOpen(false),
				fullWidth: true,
				maxWidth: "xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Edit meeting date & time"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							type: "datetime-local",
							label: "Meeting date & time",
							value: editMeetingAt,
							onChange: (event) => setEditMeetingAt(event.target.value),
							InputLabelProps: { shrink: true },
							helperText: "Updates the thread timeline timestamp."
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: savingMeeting,
						onClick: () => setEditOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: savingMeeting || !editMeetingAt,
						onClick: saveMeetingEditor,
						children: savingMeeting ? "Saving..." : "Save"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(editPost),
				onClose: () => !savingPost && setEditPost(null),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Edit timeline post"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								autoFocus: true,
								label: "Post heading",
								value: editPostHeading,
								onChange: (event) => setEditPostHeading(event.target.value),
								inputProps: { maxLength: 180 },
								helperText: "Shown as the separate heading of this timeline card."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "datetime-local",
								label: "Meeting / post date & time",
								value: editPostAt,
								onChange: (event) => setEditPostAt(event.target.value),
								InputLabelProps: { shrink: true }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								multiline: true,
								minRows: 5,
								label: "Post text",
								value: editPostText,
								onChange: (event) => setEditPostText(event.target.value),
								inputProps: { maxLength: 1e4 }
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: savingPost,
						onClick: () => setEditPost(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: savingPost || !editPostHeading.trim(),
						onClick: savePostEditor,
						children: savingPost ? "Saving..." : "Save post"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: newOpen,
				onClose: () => !creating && setNewOpen(false),
				fullWidth: true,
				maxWidth: "md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Create crew notice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								autoFocus: true,
								label: "Notice title",
								value: newTitle,
								onChange: (event) => setNewTitle(event.target.value),
								inputProps: { maxLength: 160 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "datetime-local",
								label: "Meeting date & time",
								value: meetingAt,
								onChange: (event) => setMeetingAt(event.target.value),
								InputLabelProps: { shrink: true },
								helperText: "This timestamp drives the timeline order."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								multiline: true,
								minRows: 4,
								label: "Expandable note / agenda",
								value: newDescription,
								onChange: (event) => setNewDescription(event.target.value),
								inputProps: { maxLength: 1e3 },
								helperText: "Use this for the full note, agenda or instructions. It appears expanded in the timeline card."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: .5,
										fontSize: 12,
										fontWeight: 900
									},
									children: "Add documents for this notice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									sx: { flexWrap: "wrap" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { size: 16 }),
											onClick: () => draftFileRef.current?.click(),
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Upload file(s)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "text",
											onClick: () => setDraftFiles([]),
											disabled: !draftFiles.length,
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Clear files"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: draftFileRef,
											hidden: true,
											multiple: true,
											type: "file",
											accept: ".txt,.csv,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.gif,.webp,.bmp",
											onChange: (event) => setDraftFiles(Array.from(event.target.files || []).slice(0, 10))
										})
									]
								}),
								draftFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
									direction: "row",
									gap: .75,
									flexWrap: "wrap",
									sx: { mt: 1 },
									children: draftFiles.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { size: 13 }),
										label: `${item.name} (${formatBytes(item.size)})`,
										onDelete: () => setDraftFiles((current) => current.filter((_, position) => position !== index))
									}, `${item.name}-${index}`))
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mb: .5,
									fontSize: 12,
									fontWeight: 900
								},
								children: "Who can access this notice?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
								row: true,
								value: audienceMode,
								onChange: (event) => setAudienceMode(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									value: "everyone",
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: "small" }),
									label: "Everyone with access"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									value: "restricted",
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: "small" }),
									label: "Selected audience"
								})]
							})] }),
							audienceMode === "restricted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.25,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
										multiple: true,
										options: options.employees,
										value: audienceEmployees,
										onChange: (_, value) => setAudienceEmployees(value),
										isOptionEqualToValue: (option, value) => option.id === value.id,
										getOptionLabel: (option) => `${option.name}${option.designation ? ` — ${option.designation}` : ""}`,
										renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											...params,
											label: "Employees",
											placeholder: "Search employee"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
										multiple: true,
										options: options.units,
										value: audienceUnits,
										onChange: (_, value) => setAudienceUnits(value),
										isOptionEqualToValue: (option, value) => option.id === value.id,
										getOptionLabel: (option) => `${option.name} (${option.type})`,
										renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											...params,
											label: "Department / Vertical / Section / Function",
											placeholder: "Search organization unit"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
										multiple: true,
										options: options.groups,
										value: audienceGroups,
										onChange: (_, value) => setAudienceGroups(value),
										isOptionEqualToValue: (option, value) => option.name === value.name,
										getOptionLabel: (option) => option.name,
										renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											...params,
											label: "Shift groups",
											placeholder: "Search shift group"
										})
									})
								]
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: creating,
						onClick: () => setNewOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: creating || newTitle.trim().length < 3,
						onClick: createThread,
						children: creating ? "Creating..." : "Publish notice"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: shareOpen,
				onClose: () => setShareOpen(false),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: 1,
							fontWeight: 950
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { size: 20 }), " Attach from SharePoint"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								children: "Paste the SharePoint sharing link. Word, Excel and PowerPoint links can open directly in their desktop apps."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Document name",
								value: shareName,
								onChange: (event) => setShareName(event.target.value),
								helperText: "Include .docx, .xlsx or .pptx when the sharing URL does not show the extension."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								autoFocus: true,
								label: "SharePoint link",
								value: shareUrl,
								onChange: (event) => setShareUrl(event.target.value),
								placeholder: "https://...sharepoint.com/..."
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setShareOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: !shareUrl.trim(),
						onClick: addSharePointLink,
						children: "Attach link"
					})] })
				]
			})
		]
	});
}
export { CrewThreads as default };
