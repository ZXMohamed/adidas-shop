import swal from "sweetalert";

export const loginFailedMessage = (t) => swal(t(`alerts.login.title`), t(`alerts.login.loginFailed`), "error", { button: "Close", dangerMode: true });

export const logoutFailedMessage = (t) => swal(t(`alerts.logout.title`), t(`alerts.logout.logoutFailed`), "error", { button: "Close", dangerMode: true });

export const signUpFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.signUp.title`), errorMessages, "error", { button: "Close", dangerMode: true });
export const signUpFailedMessage = (t) => swal(t(`alerts.signUp.title`), t(`alerts.signUp.signUpFailed`), "error", { button: "Close", dangerMode: true });

export const forgetPasswordFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.forgetPassword.title`), errorMessages, "error", { button: "Close", dangerMode: true });
export const forgetPasswordSuccessMessage = (t) => swal(t(`alerts.forgetPassword.title`), t(`alerts.forgetPassword.sendSuccess`), "success", { button: "Close" });
export const forgetPasswordFailedMessage = (t) => swal(t(`alerts.forgetPassword.title`), t(`alerts.forgetPassword.sendFailed`), "error", { button: "Close", dangerMode: true });

export const verifyEmailFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.verifyEmail.title`), errorMessages, "error", { button: "Close", dangerMode: true });
export const verifyEmailSuccessMessage = (t) => swal(t(`alerts.verifyEmail.title`), t(`alerts.verifyEmail.sendSuccess`), "success", { button: "Close" });
export const verifyEmailFailedMessage = (t) => swal(t(`alerts.verifyEmail.title`), t(`alerts.verifyEmail.sendFailed`), "error", { button: "Close", dangerMode: true });
