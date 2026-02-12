import swal from "sweetalert";

export const cartFormDirtyInputMessage = (t, errorMessages) => swal(t(`alerts.cart.title`), errorMessages, "error", { button: "Close", dangerMode: true });