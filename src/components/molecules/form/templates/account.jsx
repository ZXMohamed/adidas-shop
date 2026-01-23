import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";

function AccountInfo({ value, show, register, errors }) {

    const { t } = useTranslation();

    return (
        <main className="formaccount" style={ { display: show ? "flex" : "none" } }>
            <input defaultValue={ value } type="email" className="form-control" placeholder={t(`signUp.form.inputs.email`)} autoComplete="email" { ...register("email") } />
            { errors?.email && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.email?.message }</span> }
        </main>
    )
}


export default AccountInfo;