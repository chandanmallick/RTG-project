import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, St as Box, Un as require_react, V as axios, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, b as LockKeyhole, ft as DialogTitle, ht as Dialog, mt as DialogActions, n as AppShell, pt as DialogContent, ut as FormControlLabel, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { t as ExternalLink } from "./external-link-DevyPXwG.js";
import { t as Link2 } from "./link-2-CNTrs95j.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
// node_modules/lucide-react/dist/esm/icons/database-zap.js
/**
* lucide-react v0.284.0 - ISC
*/
var DatabaseZap = createLucideIcon("DatabaseZap", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 15 21.84",
		key: "14ibmq"
	}],
	["path", {
		d: "M21 5V8",
		key: "1marbg"
	}],
	["path", {
		d: "M21 12L18 17H22L19 22",
		key: "zafso"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 14.59 14.87",
		key: "1y4wr8"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/key-round.js
/**
* lucide-react v0.284.0 - ISC
*/
var KeyRound = createLucideIcon("KeyRound", [["path", {
	d: "M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z",
	key: "167ctg"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	key: "1kog09"
}]]);
// node_modules/lucide-react/dist/esm/icons/unlink.js
/**
* lucide-react v0.284.0 - ISC
*/
var Unlink = createLucideIcon("Unlink", [
	["path", {
		d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71",
		key: "yqzxt4"
	}],
	["path", {
		d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71",
		key: "4qinb0"
	}],
	["line", {
		x1: "8",
		x2: "8",
		y1: "2",
		y2: "5",
		key: "1041cp"
	}],
	["line", {
		x1: "2",
		x2: "5",
		y1: "8",
		y2: "8",
		key: "14m1p5"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "19",
		y2: "22",
		key: "rzdirn"
	}],
	["line", {
		x1: "19",
		x2: "22",
		y1: "16",
		y2: "16",
		key: "ox905f"
	}]
]);
// src/pages/MailSettings.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BASE_URL = "/api";
var headers = () => ({ Authorization: `Bearer ${localStorage.getItem("portalToken") || ""}` });
function MailSettings() {
	const [settings, setSettings] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [credentials, setCredentials] = (0, import_react.useState)({
		tenantId: "",
		clientId: "",
		clientSecret: ""
	});
	const [crmsCredentials, setCrmsCredentials] = (0, import_react.useState)({
		username: "",
		password: ""
	});
	const [crmsSaving, setCrmsSaving] = (0, import_react.useState)(false);
	const [normativeDcCredentials, setNormativeDcCredentials] = (0, import_react.useState)({
		username: "",
		password: ""
	});
	const [normativeDcSaving, setNormativeDcSaving] = (0, import_react.useState)(false);
	const [settingsTab, setSettingsTab] = (0, import_react.useState)(0);
	const [reportInbox, setReportInbox] = (0, import_react.useState)({
		enabled: false,
		mailbox: "",
		tenantId: "",
		clientId: "",
		clientSecret: "",
		authMode: "delegated"
	});
	const [reportInboxSaving, setReportInboxSaving] = (0, import_react.useState)(false);
	const [deviceFlow, setDeviceFlow] = (0, import_react.useState)(null);
	const [delegatedStarting, setDelegatedStarting] = (0, import_react.useState)(false);
	const reportSecretIsId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(reportInbox.clientSecret.trim());
	const load = async () => {
		setLoading(true);
		setError("");
		try {
			const { data } = await axios.get(`${BASE_URL}/crew/admin/mail-settings`, { headers: headers() });
			setSettings(data);
			setReportInbox({
				enabled: Boolean(data.plantReportInbox?.enabled),
				mailbox: data.plantReportInbox?.mailbox || "",
				tenantId: "",
				clientId: "",
				clientSecret: "",
				authMode: data.plantReportInbox?.authMode || "delegated"
			});
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Mail settings could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!deviceFlow?.deviceCode || deviceFlow.status !== "pending") return void 0;
		let cancelled = false;
		let timer;
		const poll = async () => {
			try {
				const { data } = await axios.post(`${BASE_URL}/crew/admin/mail-settings/plant-report-inbox/delegated/poll`, { deviceCode: deviceFlow.deviceCode }, { headers: headers() });
				if (cancelled) return;
				if (data.status === "connected") {
					setSettings((current) => ({
						...current,
						plantReportInbox: data.plantReportInbox
					}));
					setReportInbox((current) => ({
						...current,
						enabled: true,
						mailbox: data.mailbox,
						authMode: "delegated"
					}));
					setDeviceFlow((current) => ({
						...current,
						status: "connected",
						mailbox: data.mailbox
					}));
					setMessage(data.message || "Microsoft mailbox connected.");
					return;
				}
				timer = window.setTimeout(poll, (data.slowDown ? 10 : deviceFlow.interval || 5) * 1e3);
			} catch (requestError) {
				if (cancelled) return;
				setDeviceFlow((current) => ({
					...current,
					status: "error"
				}));
				setError(requestError.response?.data?.detail || "Microsoft mailbox connection failed.");
			}
		};
		timer = window.setTimeout(poll, (deviceFlow.interval || 5) * 1e3);
		return () => {
			cancelled = true;
			if (timer) window.clearTimeout(timer);
		};
	}, [deviceFlow?.deviceCode, deviceFlow?.status]);
	const update = (field, value) => setSettings((current) => ({
		...current,
		[field]: value
	}));
	const updateTwoFactorMode = async (mode) => {
		const previous = settings?.twoFactor;
		setSettings((current) => ({
			...current,
			twoFactor: {
				...current.twoFactor || {},
				mode,
				configuredMode: mode
			}
		}));
		setSaving(true);
		setMessage("");
		setError("");
		try {
			const { data } = await axios.put(`${BASE_URL}/crew/admin/mail-settings/two-factor`, { mode }, { headers: headers() });
			setSettings((current) => ({
				...current,
				twoFactor: data.twoFactor
			}));
			setMessage(data.message || "Two-factor authentication mode saved.");
		} catch (requestError) {
			setSettings((current) => ({
				...current,
				twoFactor: previous
			}));
			setError(requestError.response?.data?.detail || "Two-factor authentication mode could not be saved.");
		} finally {
			setSaving(false);
		}
	};
	const updateCredential = (field, value) => setCredentials((current) => ({
		...current,
		[field]: value
	}));
	const updateCrmsCredential = (field, value) => setCrmsCredentials((current) => ({
		...current,
		[field]: value
	}));
	const updateTemplate = (key, field, value) => setSettings((current) => ({
		...current,
		templates: (current.templates || []).map((template) => template.key === key ? {
			...template,
			[field]: value
		} : template)
	}));
	const save = async () => {
		setSaving(true);
		setMessage("");
		setError("");
		try {
			const { data } = await axios.put(`${BASE_URL}/crew/admin/mail-settings`, {
				enabled: Boolean(settings.enabled),
				sender: settings.sender || "",
				subjectTemplate: settings.subjectTemplate || "",
				bodyTemplate: settings.bodyTemplate || "",
				tenantId: credentials.tenantId,
				clientId: credentials.clientId,
				clientSecret: credentials.clientSecret,
				twoFactorMode: settings.twoFactor?.configuredMode || settings.twoFactor?.mode || "off",
				templates: settings.templates || []
			}, { headers: headers() });
			setSettings(data);
			setCredentials({
				tenantId: "",
				clientId: "",
				clientSecret: ""
			});
			setMessage(data.message || "Mail settings saved.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Mail settings could not be saved.");
		} finally {
			setSaving(false);
		}
	};
	const saveCrms = async () => {
		setCrmsSaving(true);
		setMessage("");
		setError("");
		try {
			const { data } = await axios.put(`${BASE_URL}/crew/admin/mail-settings/crms`, crmsCredentials, { headers: headers() });
			setSettings((current) => ({
				...current,
				crms: data.crms
			}));
			setCrmsCredentials({
				username: "",
				password: ""
			});
			if (data.connectionVerified) setMessage(data.message || "CRMS credentials saved and verified.");
			else setError(data.message || "CRMS credentials were saved, but the login could not be verified.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "CRMS credentials could not be saved.");
		} finally {
			setCrmsSaving(false);
		}
	};
	const saveNormativeDc = async () => {
		setNormativeDcSaving(true);
		setMessage("");
		setError("");
		try {
			const { data } = await axios.put(`${BASE_URL}/crew/admin/mail-settings/normative-dc`, normativeDcCredentials, { headers: headers() });
			setSettings((current) => ({
				...current,
				normativeDc: data.normativeDc
			}));
			setNormativeDcCredentials({
				username: "",
				password: ""
			});
			setMessage(data.message || "Normative DC credentials saved.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Normative DC credentials could not be saved.");
		} finally {
			setNormativeDcSaving(false);
		}
	};
	const saveReportInbox = async () => {
		setReportInboxSaving(true);
		setMessage("");
		setError("");
		try {
			const { data } = await axios.put(`${BASE_URL}/crew/admin/mail-settings/plant-report-inbox`, reportInbox, { headers: headers() });
			setSettings((current) => ({
				...current,
				plantReportInbox: data.plantReportInbox
			}));
			setReportInbox((current) => ({
				...current,
				tenantId: "",
				clientId: "",
				clientSecret: ""
			}));
			setMessage(data.message || "Consolidated report inbox settings saved.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Consolidated report inbox settings could not be saved.");
		} finally {
			setReportInboxSaving(false);
		}
	};
	const startDelegatedConnection = async () => {
		setDelegatedStarting(true);
		setMessage("");
		setError("");
		try {
			const saved = await axios.put(`${BASE_URL}/crew/admin/mail-settings/plant-report-inbox`, {
				...reportInbox,
				enabled: false,
				authMode: "delegated"
			}, { headers: headers() });
			setSettings((current) => ({
				...current,
				plantReportInbox: saved.data.plantReportInbox
			}));
			setReportInbox((current) => ({
				...current,
				enabled: false,
				tenantId: "",
				clientId: "",
				clientSecret: "",
				authMode: "delegated"
			}));
			const { data } = await axios.post(`${BASE_URL}/crew/admin/mail-settings/plant-report-inbox/delegated/start`, {}, { headers: headers() });
			setDeviceFlow(data);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Microsoft mailbox connection could not be started.");
		} finally {
			setDelegatedStarting(false);
		}
	};
	const disconnectDelegatedConnection = async () => {
		if (!window.confirm("Disconnect the Microsoft report mailbox?")) return;
		setError("");
		try {
			const { data } = await axios.delete(`${BASE_URL}/crew/admin/mail-settings/plant-report-inbox/delegated`, { headers: headers() });
			setSettings((current) => ({
				...current,
				plantReportInbox: data.plantReportInbox
			}));
			setReportInbox((current) => ({
				...current,
				enabled: false,
				mailbox: ""
			}));
			setMessage(data.message || "Microsoft mailbox disconnected.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Microsoft mailbox could not be disconnected.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			width: "100%",
			p: {
				xs: 1.5,
				md: 2.5
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					borderRadius: 3,
					px: {
						xs: 2,
						md: 3
					},
					py: 2.2,
					color: "white",
					background: "linear-gradient(100deg,#08103A 0%,#0057B7 68%,#0787D1 100%)",
					mb: 2
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					justifyContent: "space-between",
					alignItems: {
						xs: "flex-start",
						md: "center"
					},
					spacing: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11,
								fontWeight: 900,
								letterSpacing: 1,
								opacity: .85
							},
							children: "ADMINISTRATION"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "h4",
							sx: {
								fontWeight: 950,
								mt: .4
							},
							children: "Mail, Sign-in & External Data"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12.5,
								opacity: .9,
								mt: .35
							},
							children: "Configure Microsoft Graph delivery, email OTP authentication, and protected CRMS LogBook access. Credentials remain server-only."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 15 }),
						label: settings?.enabled ? "Mail enabled" : "Mail disabled",
						sx: {
							bgcolor: "rgba(255,255,255,.14)",
							color: "white",
							fontWeight: 900
						}
					})]
				})
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mb: 2 },
				children: error
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "success",
				sx: { mb: 2 },
				children: message
			}),
			!loading && settings && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				variant: "outlined",
				sx: {
					mb: 2,
					borderRadius: 3,
					overflow: "hidden",
					borderColor: "#B9D5F7"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: settingsTab,
					onChange: (_, value) => setSettingsTab(value),
					variant: "scrollable",
					scrollButtons: "auto",
					sx: {
						bgcolor: "#F8FAFC",
						"& .MuiTab-root": {
							minHeight: 50,
							fontWeight: 900,
							textTransform: "none"
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 17 }),
						iconPosition: "start",
						label: "Alert & workflow mail"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatabaseZap, { size: 17 }),
						iconPosition: "start",
						label: "Consolidated Thermal/Hydro Report"
					})]
				})
			}), settingsTab === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						lg: "minmax(0,1.6fr) minmax(300px,.7fr)"
					},
					gap: 2
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#B9D5F7",
							bgcolor: "#F7FAFF",
							gridColumn: "1 / -1"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							spacing: 2.5,
							alignItems: {
								xs: "stretch",
								md: "center"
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
										bgcolor: "#E8F1FB",
										flexShrink: 0
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 23 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { flex: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 950,
											color: "#0F172A"
										},
										children: "Mail-based two-factor authentication"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .35,
											fontSize: 12.5,
											color: "#64748B"
										},
										children: "Require a short-lived email OTP after a correct password. OTP codes are hashed, expire after 10 minutes, and are never stored as readable text."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Two-factor mode",
									value: settings.twoFactor?.configuredMode || settings.twoFactor?.mode || "off",
									onChange: (event) => updateTwoFactorMode(event.target.value),
									disabled: saving,
									helperText: "This setting is saved immediately.",
									sx: { minWidth: {
										xs: "100%",
										md: 245
									} },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "off",
											children: "Off"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "admin",
											children: "Active for administrators"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "all",
											children: "Active for all users"
										})
									]
								})
							]
						}), (() => {
							const mode = settings.twoFactor?.configuredMode || settings.twoFactor?.mode || "off";
							if (settings.twoFactor?.emergencyOverride) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "warning",
								sx: { mt: 1.7 },
								children: "Emergency server override is active. Two-factor authentication is effectively Off until CREW_2FA_EMERGENCY_OFF is removed."
							});
							const readiness = mode === "off" ? settings.twoFactor?.readiness : settings.twoFactor?.readinessByMode?.[mode];
							if (mode === "off") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { mt: 1.7 },
								children: "Two-factor authentication is currently disabled."
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: readiness?.ready ? "success" : "warning",
								sx: { mt: 1.7 },
								children: readiness?.ready ? `${readiness.affectedAccounts} affected account(s) are ready for OTP sign-in.` : `${readiness?.accountsMissingEmail || 0} affected account(s) need a valid profile email. Graph credentials and a sender mailbox must also be configured below.`
							});
						})()]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#E5C76B",
							bgcolor: "#FFFCF2",
							gridColumn: "1 / -1"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							spacing: 2.5,
							alignItems: {
								xs: "stretch",
								md: "flex-start"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 46,
									height: 46,
									borderRadius: 2,
									display: "grid",
									placeItems: "center",
									color: "#8A5A00",
									bgcolor: "#FFF1BE",
									flexShrink: 0
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatabaseZap, { size: 23 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { flex: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									justifyContent: "space-between",
									alignItems: {
										xs: "flex-start",
										sm: "center"
									},
									gap: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 950,
											color: "#0F172A"
										},
										children: "CRMS LogBook access"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .35,
											fontSize: 12.5,
											color: "#64748B"
										},
										children: "Save an authorized CRMS account for Crew duty reconciliation. The password is write-only and is never returned to the browser."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										color: settings.crms?.credentialsConfigured ? "success" : "warning",
										label: settings.crms?.credentialsConfigured ? "Credentials configured" : "Configuration required"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "minmax(220px,.8fr) minmax(280px,1fr) auto"
										},
										gap: 1.5,
										mt: 2,
										alignItems: "start"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											fullWidth: true,
											label: "CRMS username",
											value: crmsCredentials.username,
											onChange: (event) => updateCrmsCredential("username", event.target.value),
											placeholder: settings.crms?.usernameConfigured ? "Leave blank to keep current username" : "Enter CRMS username",
											helperText: settings.crms?.usernameHint ? `Currently configured: ${settings.crms.usernameHint}` : "Not configured",
											autoComplete: "off"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											fullWidth: true,
											type: "password",
											label: "CRMS password",
											value: crmsCredentials.password,
											onChange: (event) => updateCrmsCredential("password", event.target.value),
											placeholder: settings.crms?.passwordConfigured ? "Leave blank to keep current password" : "Enter CRMS password",
											helperText: settings.crms?.passwordConfigured ? "A password is saved; its value is never displayed." : "Not configured",
											autoComplete: "new-password"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 16 }),
											onClick: saveCrms,
											disabled: crmsSaving || !crmsCredentials.username && !crmsCredentials.password,
											sx: {
												bgcolor: "#8A5A00",
												fontWeight: 900,
												textTransform: "none",
												minHeight: 40,
												whiteSpace: "nowrap"
											},
											children: crmsSaving ? "Testing..." : "Save & test CRMS login"
										})
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#D8C4F1",
							bgcolor: "#FBF8FF",
							gridColumn: "1 / -1"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							spacing: 2.5,
							alignItems: {
								xs: "stretch",
								md: "flex-start"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 46,
									height: 46,
									borderRadius: 2,
									display: "grid",
									placeItems: "center",
									color: "#6D28D9",
									bgcolor: "#EDE9FE",
									flexShrink: 0
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatabaseZap, { size: 23 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { flex: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									justifyContent: "space-between",
									alignItems: {
										xs: "flex-start",
										sm: "center"
									},
									gap: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 950,
											color: "#0F172A"
										},
										children: "Normative DC login"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .35,
											fontSize: 12.5,
											color: "#64748B"
										},
										children: "Protected credentials for Normative DC data access. The password is write-only and never returned to the browser."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										color: settings.normativeDc?.credentialsConfigured ? "success" : "warning",
										label: settings.normativeDc?.credentialsConfigured ? "Credentials configured" : "Configuration required"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "minmax(220px,.8fr) minmax(280px,1fr) auto"
										},
										gap: 1.5,
										mt: 2,
										alignItems: "start"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											fullWidth: true,
											label: "Normative DC username",
											value: normativeDcCredentials.username,
											onChange: (event) => setNormativeDcCredentials((current) => ({
												...current,
												username: event.target.value
											})),
											placeholder: settings.normativeDc?.usernameConfigured ? "Leave blank to keep current username" : "Enter username",
											helperText: settings.normativeDc?.usernameHint ? `Currently configured: ${settings.normativeDc.usernameHint}` : "Not configured",
											autoComplete: "off"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											fullWidth: true,
											type: "password",
											label: "Normative DC password",
											value: normativeDcCredentials.password,
											onChange: (event) => setNormativeDcCredentials((current) => ({
												...current,
												password: event.target.value
											})),
											placeholder: settings.normativeDc?.passwordConfigured ? "Leave blank to keep current password" : "Enter password",
											helperText: settings.normativeDc?.passwordConfigured ? "A password is saved; its value is never displayed." : "Not configured",
											autoComplete: "new-password"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 16 }),
											onClick: saveNormativeDc,
											disabled: normativeDcSaving || !normativeDcCredentials.username && !normativeDcCredentials.password,
											sx: {
												bgcolor: "#6D28D9",
												fontWeight: 900,
												textTransform: "none",
												minHeight: 40,
												whiteSpace: "nowrap",
												"&:hover": { bgcolor: "#5B21B6" }
											},
											children: normativeDcSaving ? "Saving..." : "Save Normative DC login"
										})
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#CFE1F8"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: Boolean(settings.enabled),
										onChange: (event) => update("enabled", event.target.checked)
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										fontWeight: 850,
										children: "Enable workflow email delivery"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									label: "Sender mailbox",
									value: settings.sender || "",
									onChange: (event) => update("sender", event.target.value),
									helperText: "Mailbox authorized for Microsoft Graph sendMail."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										color: "#64748B"
									},
									children: "This is the master delivery switch. Each workflow template below can also be enabled or disabled independently."
								}) })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#BDE6D4",
							bgcolor: "#F6FCF9"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									size: 20,
									color: "#008645"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontWeight: 950,
									children: "Credential security"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12.5,
									color: "#475569",
									mb: 2
								},
								children: "These are write-only administrator fields. Saved credentials are kept in the protected backend environment file and are never returned by the API or stored in MongoDB."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredentialRow, {
										label: "Tenant configuration",
										ready: settings.tenantConfigured
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredentialRow, {
										label: "Application configuration",
										ready: settings.clientConfigured
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredentialRow, {
										label: "Client secret",
										ready: settings.secretConfigured
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.5,
								sx: { mt: 2 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										fullWidth: true,
										label: "Tenant ID",
										value: credentials.tenantId,
										onChange: (event) => updateCredential("tenantId", event.target.value),
										placeholder: settings.tenantConfigured ? "Leave blank to keep current value" : "Enter Tenant ID",
										helperText: settings.tenantHint ? `Currently configured: ${settings.tenantHint}` : "Not configured",
										autoComplete: "off"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										fullWidth: true,
										label: "Application (Client) ID",
										value: credentials.clientId,
										onChange: (event) => updateCredential("clientId", event.target.value),
										placeholder: settings.clientConfigured ? "Leave blank to keep current value" : "Enter Application ID",
										helperText: settings.clientHint ? `Currently configured: ${settings.clientHint}` : "Not configured",
										autoComplete: "off"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										fullWidth: true,
										type: "password",
										label: "Client Secret",
										value: credentials.clientSecret,
										onChange: (event) => updateCredential("clientSecret", event.target.value),
										placeholder: settings.secretConfigured ? "Leave blank to keep current secret" : "Enter Client Secret",
										helperText: settings.secretConfigured ? "A secret is configured; its value is never displayed." : "Not configured",
										autoComplete: "new-password"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 18 }),
								severity: settings.credentialsConfigured ? "success" : "warning",
								sx: { mt: 2 },
								children: settings.credentialsConfigured ? "Microsoft Graph credentials are configured. Leave a field blank to retain it." : "Enter all three credentials, sender mailbox, enable mail, then save."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 2.2,
							borderRadius: 3,
							borderColor: "#CFE1F8",
							gridColumn: "1 / -1"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mb: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 18,
										fontWeight: 950,
										color: "#08103A"
									},
									children: "Workflow mail templates"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .35,
										fontSize: 12.5,
										color: "#64748B"
									},
									children: "Correct the subject or mail body whenever required. A disabled template continues to create portal notifications but does not send email."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										xl: "repeat(2,minmax(0,1fr))"
									},
									gap: 1.5
								},
								children: (settings.templates || []).map((template) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.8,
										borderRadius: 2.5,
										borderColor: template.enabled ? "#AFCDF3" : "#E2E8F0",
										bgcolor: template.enabled ? "#F8FBFF" : "#F8FAFC"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											checked: Boolean(template.enabled),
											onChange: (event) => updateTemplate(template.key, "enabled", event.target.checked)
										}),
										label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontWeight: 900,
												color: "#0F172A"
											},
											children: template.label
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: 1.3,
										sx: { mt: 1 },
										children: [
											(template.key === "psp_voltage_discrepancy" || template.key === "daily_mobile_briefing") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
													size: "small",
													fullWidth: true,
													label: "Receiver mail IDs (To)",
													value: template.recipients || "",
													onChange: (event) => updateTemplate(template.key, "recipients", event.target.value),
													placeholder: "recipient1@grid-india.in, recipient2@grid-india.in",
													helperText: "Separate multiple recipients with commas or semicolons."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
													size: "small",
													fullWidth: true,
													label: "Copy mail IDs (CC)",
													value: template.ccRecipients || "",
													onChange: (event) => updateTemplate(template.key, "ccRecipients", event.target.value),
													placeholder: "copy1@grid-india.in, copy2@grid-india.in",
													helperText: "Optional. Addresses already present in To will not be duplicated in CC."
												}),
												template.key === "daily_mobile_briefing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														pt: .5,
														pb: .5
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "outlined",
														color: "primary",
														href: "/reports/mobile-briefing",
														target: "_blank",
														rel: "noreferrer",
														startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 14 }),
														sx: {
															textTransform: "none",
															fontWeight: 800,
															fontSize: 12
														},
														children: "Preview & Test Send Mobile HTML Briefing"
													})
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												fullWidth: true,
												label: "Subject template",
												value: template.subjectTemplate || "",
												onChange: (event) => updateTemplate(template.key, "subjectTemplate", event.target.value)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												fullWidth: true,
												multiline: true,
												minRows: 4,
												label: "Mail body template",
												value: template.bodyTemplate || "",
												onChange: (event) => updateTemplate(template.key, "bodyTemplate", event.target.value)
											})
										]
									})]
								}, template.key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mt: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B",
										fontWeight: 800,
										mb: .8
									},
									children: "AVAILABLE PLACEHOLDERS"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
									direction: "row",
									useFlexGap: true,
									flexWrap: "wrap",
									gap: .7,
									children: (settings.allowedPlaceholders || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: `{${item}}`,
										variant: "outlined"
									}, item))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
								onClick: save,
								disabled: saving,
								sx: {
									mt: 2,
									bgcolor: "#0057B7",
									fontWeight: 900,
									textTransform: "none"
								},
								children: saving ? "Saving..." : "Save mail and template settings"
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: {
						xs: 2,
						md: 3
					},
					borderRadius: 3,
					borderColor: "#C4B5FD",
					bgcolor: "#FCFAFF"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							md: "row"
						},
						justifyContent: "space-between",
						alignItems: {
							xs: "flex-start",
							md: "center"
						},
						gap: 1.5,
						sx: { mb: 2.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#4C1D95",
								fontSize: 20,
								fontWeight: 950
							},
							children: "Consolidated Thermal/Hydro Report Inbox"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .4,
								color: "#64748B",
								fontSize: 12.5
							},
							children: "Independent Microsoft Graph credentials used only to read the dated All India report attachment."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							color: settings.plantReportInbox?.ready ? "success" : "warning",
							label: settings.plantReportInbox?.ready ? "Inbox ready" : "Configuration required",
							sx: { fontWeight: 900 }
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: Boolean(reportInbox.enabled),
							onChange: (event) => setReportInbox((current) => ({
								...current,
								enabled: event.target.checked
							}))
						}),
						label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							fontWeight: 900,
							children: "Enable consolidated report inbox"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								md: "repeat(2,minmax(0,1fr))"
							},
							gap: 1.7,
							mt: 2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								fullWidth: true,
								label: "Mailbox authentication",
								value: reportInbox.authMode || "delegated",
								onChange: (event) => setReportInbox((current) => ({
									...current,
									authMode: event.target.value
								})),
								helperText: "Delegated access reads only the mailbox you sign in with.",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "delegated",
									children: "My mailbox (Delegated Mail.Read)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "application",
									children: "Service application (Application Mail.Read)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								label: "Microsoft 365 report mailbox",
								value: reportInbox.mailbox,
								disabled: reportInbox.authMode === "delegated" && settings.plantReportInbox?.delegatedConnected,
								onChange: (event) => setReportInbox((current) => ({
									...current,
									mailbox: event.target.value
								})),
								placeholder: "your.name@grid-india.in",
								helperText: reportInbox.authMode === "delegated" ? "Filled automatically from the Microsoft account you connect." : "Mailbox containing the consolidated report email."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								label: "Tenant ID",
								value: reportInbox.tenantId,
								onChange: (event) => setReportInbox((current) => ({
									...current,
									tenantId: event.target.value
								})),
								placeholder: settings.plantReportInbox?.tenantConfigured ? "Leave blank to keep current Tenant ID" : "Enter Tenant ID",
								helperText: settings.plantReportInbox?.tenantHint ? `Configured: ${settings.plantReportInbox.tenantHint}` : "Separate report-inbox credential",
								autoComplete: "off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								label: "Application (Client) ID",
								value: reportInbox.clientId,
								onChange: (event) => setReportInbox((current) => ({
									...current,
									clientId: event.target.value
								})),
								placeholder: settings.plantReportInbox?.clientConfigured ? "Leave blank to keep current Client ID" : "Enter Application ID",
								helperText: settings.plantReportInbox?.clientHint ? `Configured: ${settings.plantReportInbox.clientHint}` : "Application registered in your Microsoft Entra tenant",
								autoComplete: "off"
							}),
							reportInbox.authMode === "application" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								type: "password",
								label: "Client Secret Value",
								value: reportInbox.clientSecret,
								onChange: (event) => setReportInbox((current) => ({
									...current,
									clientSecret: event.target.value
								})),
								placeholder: settings.plantReportInbox?.secretConfigured ? "Paste a new Value, or leave blank to keep current" : "Paste the client secret Value",
								error: reportSecretIsId,
								helperText: reportSecretIsId ? "This is UUID-shaped and appears to be the Secret ID. Paste the Value instead." : "Use the Value shown when the secret was created—not the Secret ID.",
								autoComplete: "new-password"
							})
						]
					}),
					reportInbox.authMode === "delegated" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						variant: "outlined",
						sx: {
							mt: 2,
							p: 2,
							borderRadius: 2.5,
							borderColor: settings.plantReportInbox?.delegatedConnected ? "#86EFAC" : "#BFDBFE",
							bgcolor: settings.plantReportInbox?.delegatedConnected ? "#F0FDF4" : "#EFF6FF"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							alignItems: {
								xs: "flex-start",
								sm: "center"
							},
							justifyContent: "space-between",
							gap: 1.5,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 950,
									color: "#0F172A"
								},
								children: "Your Microsoft mailbox"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .35,
									fontSize: 12.5,
									color: "#475569"
								},
								children: settings.plantReportInbox?.delegatedConnected ? `Connected as ${settings.plantReportInbox?.delegatedMailbox || settings.plantReportInbox?.mailbox}` : "Connect once with Microsoft. COMPASS stores no Microsoft password and reads only your signed-in mailbox."
							})] }), settings.plantReportInbox?.delegatedConnected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								color: "error",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unlink, { size: 16 }),
								onClick: disconnectDelegatedConnection,
								sx: {
									fontWeight: 900,
									textTransform: "none",
									whiteSpace: "nowrap"
								},
								children: "Disconnect"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: delegatedStarting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 15,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { size: 16 }),
								onClick: startDelegatedConnection,
								disabled: delegatedStarting,
								sx: {
									bgcolor: "#0057B7",
									fontWeight: 900,
									textTransform: "none",
									whiteSpace: "nowrap"
								},
								children: delegatedStarting ? "Starting..." : "Connect my Microsoft mailbox"
							})]
						})
					}),
					reportInbox.authMode === "application" && settings.plantReportInbox?.secretLooksLikeId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "error",
						sx: { mt: 2 },
						children: [
							"The saved credential appears to be a ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Secret ID" }),
							". Create or open a client secret in Microsoft Entra and save its one-time ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Value" }),
							" here."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							mt: 2.2,
							p: 2,
							borderRadius: 2.5,
							borderColor: "#DDD6FE",
							bgcolor: "#F5F3FF"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#4C1D95",
									fontWeight: 950
								},
								children: "Expected incoming report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: 1,
									fontSize: 12.5
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Subject:" }),
									" ",
									settings.plantReportInbox?.subjectPattern
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .6,
									fontSize: 12.5
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Attachment:" }),
									" ",
									settings.plantReportInbox?.attachmentPattern
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .6,
									fontSize: 12.5
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sheets:" }),
									" ",
									(settings.plantReportInbox?.sheets || [
										"NR",
										"SR",
										"WR"
									]).join(", ")
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "info",
						sx: { mt: 2 },
						children: reportInbox.authMode === "delegated" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"This mode uses delegated ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mail.Read" }),
							" and Microsoft Graph ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "/me" }),
							". It cannot open another user's or shared mailbox."
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"This mode requires Microsoft Graph ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Application → Mail.Read" }),
							" with administrator consent."
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: reportInboxSaving ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
						onClick: saveReportInbox,
						disabled: reportInboxSaving || reportInbox.authMode === "application" && reportSecretIsId,
						sx: {
							mt: 2,
							bgcolor: "#6D28D9",
							fontWeight: 900,
							textTransform: "none",
							"&:hover": { bgcolor: "#5B21B6" }
						},
						children: reportInboxSaving ? "Saving..." : "Save consolidated report settings"
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(deviceFlow),
				onClose: () => deviceFlow?.status !== "pending" && setDeviceFlow(null),
				maxWidth: "sm",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Connect your Microsoft mailbox"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: deviceFlow?.status === "connected" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "success",
						children: [
							"Connected as ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deviceFlow.mailbox }),
							". Scheduled and manual report fetching will use this mailbox."
						]
					}) : deviceFlow?.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						children: "The Microsoft sign-in was not completed. Close this window and try Connect again."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { color: "#475569" },
								children: "Open the Microsoft sign-in page and enter this one-time code. This page will detect completion automatically."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 2,
									textAlign: "center",
									bgcolor: "#F8FAFC",
									borderColor: "#BFDBFE"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 900,
										color: "#64748B",
										letterSpacing: 1
									},
									children: "ONE-TIME CODE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .5,
										fontSize: 30,
										fontWeight: 950,
										letterSpacing: 4,
										color: "#0B4FA2"
									},
									children: deviceFlow?.userCode
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								component: "a",
								href: deviceFlow?.verificationUri || "https://microsoft.com/devicelogin",
								target: "_blank",
								rel: "noreferrer",
								variant: "contained",
								endIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 16 }),
								sx: {
									fontWeight: 900,
									textTransform: "none"
								},
								children: "Open Microsoft sign-in"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								gap: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										color: "#64748B"
									},
									children: "Waiting for Microsoft sign-in…"
								})]
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setDeviceFlow(null),
						children: deviceFlow?.status === "connected" ? "Done" : "Close"
					}) })
				]
			})
		]
	}) });
}
function CredentialRow({ label, ready }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		direction: "row",
		justifyContent: "space-between",
		alignItems: "center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				fontSize: 12,
				fontWeight: 750
			},
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			size: "small",
			color: ready ? "success" : "default",
			label: ready ? "Configured" : "Not configured"
		})]
	});
}
export { MailSettings as default };
