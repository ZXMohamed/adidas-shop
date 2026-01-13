import swal from "sweetalert";

export const needAccountMessage = (t) => swal(t(`alerts.account.title`), t(`alerts.account.needAccount`), "info", { button: "Ok" });
export const verifyAccountMessage = (t) => swal(t(`alerts.account.title`), t(`alerts.account.verifyAccount`), "info", { button: "Ok" });