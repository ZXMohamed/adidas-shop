import swal from "sweetalert";

export const loginFailedMessage = (t) => swal(t(`alerts.login.title`), t(`alerts.login.loginFailed`), "error", { button: "Close", dangerMode: true });