import swal from "sweetalert";

export const actionFailedMessage = (t) => swal(null, t(`alerts.actions.failed`), "error", { button: "Close", dangerMode: true });