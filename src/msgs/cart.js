import swal from "sweetalert";

export const cartFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.cart.title`), errorMessages, "error", { button: "Close", dangerMode: true });
export const cartSuccessMessage = (t) => swal(t(`alerts.cart.title`), t(`alerts.cart.sendSuccess`), "success", { button: "Close" });
export const cartFailedMessage = (t) => swal(t(`alerts.cart.title`), t(`alerts.cart.sendFailed`), "error", { button: "Close", dangerMode: true });