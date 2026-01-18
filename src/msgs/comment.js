import swal from "sweetalert";

export const commentFailedMessage = (t) => swal(t(`alerts.comment.title`), t(`alerts.comment.commentFailed`), "error", { button: "Close", dangerMode: true });