import swal from "sweetalert";

export const loginFailedMessage = (t) => swal(t(`alerts.login.title`), t(`alerts.login.loginFailed`), "error", { button: "Close", dangerMode: true });

export const logoutFailedMessage = (t) => swal(t(`alerts.logout.title`), t(`alerts.logout.logoutFailed`), "error", { button: "Close", dangerMode: true });

export const signUpFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.signUp.title`), errorMessages, "error", { button: "Close", dangerMode: true });
export const signUpFailedMessage = (t) => swal(t(`alerts.signUp.title`), t(`alerts.signUp.signUpFailed`), "error", { button: "Close", dangerMode: true });
