import swal from "sweetalert";

export const loginFailedMessage = (t) => swal(t(`alerts.login.title`), t(`alerts.login.loginFailed`), "error", { button: "Close", dangerMode: true });

export const logoutFailedMessage = (t) => swal(t(`alerts.logout.title`), t(`alerts.logout.logoutFailed`), "error", { button: "Close", dangerMode: true });