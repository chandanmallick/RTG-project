import { G as useLocation, I as createLucideIcon, Jn as __toESM, Jt as Paper, K as useNavigate, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, W as Navigate, X as TextField, b as LockKeyhole, s as useAuth, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
import { t as User } from "./user-DKUdlAxW.js";
import { n as landingPageForSession } from "./landingPages---UDMiMD.js";
// node_modules/lucide-react/dist/esm/icons/eye-off.js
/**
* lucide-react v0.284.0 - ISC
*/
var EyeOff = createLucideIcon("EyeOff", [
	["path", {
		d: "M9.88 9.88a3 3 0 1 0 4.24 4.24",
		key: "1jxqfv"
	}],
	["path", {
		d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",
		key: "9wicm4"
	}],
	["path", {
		d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",
		key: "1jreej"
	}],
	["line", {
		x1: "2",
		x2: "22",
		y1: "2",
		y2: "22",
		key: "a6p6uj"
	}]
]);
// src/pages/Login.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { user, login, verifyOtp, resendOtp } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const [userId, setUserId] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [challenge, setChallenge] = (0, import_react.useState)(null);
	const [otp, setOtp] = (0, import_react.useState)("");
	const [resendSeconds, setResendSeconds] = (0, import_react.useState)(0);
	const [message, setMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (resendSeconds <= 0) return void 0;
		const timer = window.setInterval(() => {
			setResendSeconds((value) => Math.max(0, value - 1));
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [resendSeconds]);
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: location.state?.from || landingPageForSession(user),
		replace: true
	});
	const submit = async (event) => {
		event.preventDefault();
		setSubmitting(true);
		setError("");
		setMessage("");
		try {
			let session;
			if (challenge) session = await verifyOtp(challenge.id, otp);
			else {
				const result = await login(userId.trim(), password);
				if (result?.requires_otp) {
					setChallenge({
						id: result.challenge_id,
						maskedEmail: result.masked_email
					});
					setPassword("");
					setOtp("");
					setResendSeconds(Number(result.resend_after || 60));
					setMessage(`Verification code sent to ${result.masked_email}.`);
					return;
				}
				session = result;
			}
			navigate(location.state?.from || landingPageForSession(session), { replace: true });
		} catch (err) {
			setError(err.response?.data?.detail || "Unable to sign in with these credentials.");
		} finally {
			setSubmitting(false);
		}
	};
	const resend = async () => {
		if (!challenge || resendSeconds > 0) return;
		setSubmitting(true);
		setError("");
		setMessage("");
		try {
			const result = await resendOtp(challenge.id);
			setOtp("");
			setResendSeconds(Number(result.resend_after || 60));
			setMessage(result.message || `A new code was sent to ${result.masked_email || challenge.maskedEmail}.`);
		} catch (err) {
			setError(err.response?.data?.detail || "A new verification code could not be sent.");
		} finally {
			setSubmitting(false);
		}
	};
	const restart = () => {
		setChallenge(null);
		setOtp("");
		setPassword("");
		setError("");
		setMessage("");
		setResendSeconds(0);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			minHeight: "100vh",
			display: "grid",
			gridTemplateColumns: {
				xs: "1fr",
				md: "1.05fr .95fr"
			},
			background: "#F8FAFC"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: {
					xs: "none",
					md: "flex"
				},
				flexDirection: "column",
				justifyContent: "space-between",
				p: 7,
				color: "#fff",
				background: "linear-gradient(145deg,#08103A 0%,#0057B7 68%,#0F6FDB 130%)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					component: "img",
					src: "/logo.png",
					alt: "GRID-INDIA",
					sx: {
						width: 250,
						p: 1.5,
						borderRadius: 2,
						background: "rgba(255,255,255,.96)"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 64,
							fontWeight: 950,
							lineHeight: .95,
							letterSpacing: "-.045em"
						},
						children: "COMPASS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: 1.2,
							maxWidth: 680,
							fontSize: 16,
							fontWeight: 750,
							color: "rgba(255,255,255,.9)"
						},
						children: "Companion for Operations Management, Planning, Analytics, Support & Services"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: 2.5,
							maxWidth: 540,
							color: "rgba(255,255,255,.72)"
						},
						children: "Dashboards, analytics, reports and crew management with controlled View and Write access."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						color: "rgba(255,255,255,.62)"
					},
					children: "GRID-INDIA · Eastern Region"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				display: "grid",
				placeItems: "center",
				p: 3
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				component: "form",
				onSubmit: submit,
				elevation: 0,
				sx: {
					width: "min(440px, 100%)",
					p: {
						xs: 3,
						sm: 5
					},
					border: "1px solid #E2E8F0",
					borderRadius: 3,
					boxShadow: "0 18px 50px rgba(15,23,42,.08)"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: 48,
							height: 48,
							display: "grid",
							placeItems: "center",
							color: "#0057B7",
							background: "#E8F1FB",
							borderRadius: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 23 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: 2.5,
							fontSize: 34,
							lineHeight: 1,
							fontWeight: 950,
							letterSpacing: "-.035em",
							color: "#0057B7"
						},
						children: "COMPASS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .65,
							color: "#64748B",
							fontSize: 11.5,
							fontWeight: 750
						},
						children: "Companion for Operations Management, Planning, Analytics, Support & Services"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "h4",
						sx: {
							mt: 2.5,
							fontWeight: 800,
							color: "#0F172A"
						},
						children: challenge ? "Verify your identity" : "Welcome back"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .7,
							mb: 3,
							color: "#64748B"
						},
						children: challenge ? `Enter the 6-digit code sent to ${challenge.maskedEmail}.` : "Sign in using your Crew Management user ID and password."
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
					!challenge ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						autoFocus: true,
						fullWidth: true,
						label: "User ID",
						value: userId,
						onChange: (e) => setUserId(e.target.value),
						required: true,
						InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
							position: "start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 18 })
						}) }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						fullWidth: true,
						label: "Password",
						type: showPassword ? "text" : "password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						required: true,
						sx: { mt: 2 },
						InputProps: {
							startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
								position: "start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 18 })
							}),
							endAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
								position: "end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									onClick: () => setShowPassword((v) => !v),
									edge: "end",
									children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 18 })
								})
							})
						}
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						autoFocus: true,
						fullWidth: true,
						label: "Verification code",
						value: otp,
						onChange: (event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6)),
						required: true,
						inputProps: {
							inputMode: "numeric",
							pattern: "[0-9]*",
							maxLength: 6
						},
						InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
							position: "start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 18 })
						}) },
						helperText: "The code expires after 10 minutes and can be used only once."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						fullWidth: true,
						type: "submit",
						variant: "contained",
						disabled: submitting || challenge && otp.length !== 6,
						sx: {
							mt: 3,
							minHeight: 44,
							fontWeight: 800,
							background: "#0057B7"
						},
						children: submitting ? "Please wait..." : challenge ? "Verify & sign in" : "Sign in"
					}),
					!challenge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						fullWidth: true,
						type: "button",
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 17 }),
						onClick: () => navigate("/public/crew-calendar"),
						sx: {
							mt: 1.25,
							minHeight: 42,
							textTransform: "none",
							fontWeight: 850,
							borderColor: "#8FB8E8",
							color: "#0057B7"
						},
						children: "View public duty calendar"
					}),
					challenge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							mt: 1.5,
							display: "flex",
							justifyContent: "space-between",
							gap: 1
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							onClick: restart,
							disabled: submitting,
							sx: { textTransform: "none" },
							children: "Use another account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 }),
							onClick: resend,
							disabled: submitting || resendSeconds > 0,
							sx: { textTransform: "none" },
							children: resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Resend code"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: 2,
							textAlign: "center",
							color: "#94A3B8",
							fontSize: 11
						},
						children: "Access is recorded for operational security."
					})
				]
			})
		})]
	});
}
export { Login as default };
