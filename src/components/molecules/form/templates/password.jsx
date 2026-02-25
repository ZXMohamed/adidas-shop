import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import PasswordInput from "../../../atoms/inputs/passwordInput";
import { cn } from "../../../../lib/utils";



function Password({ show, register, errors }) {

    const { t } = useTranslation();

    return (
        <main className={cn(`w-full flex flex-col`, show ? "flex" : "hidden")} style={ { display: show ? "flex" : "none" } } >
            <PasswordInput placeholder={t(`form.inputs.password`)} autoComplete="new-password" { ...register("password") }  className="my-[15px]"/>
            { errors?.password && <span className={"flex gap-1 text-error text-[14px]"}><CircleX size={20}/> { errors?.password?.message }</span>}
            <PasswordInput placeholder={t(`form.inputs.confirmPassword`)} autoComplete="new-password" {...register("confirmPassword")} className="my-[15px]"/>
            {errors?.confirmPassword && <span className={"flex gap-1 text-error text-[14px]"}><CircleX size={20}/> {errors?.confirmPassword?.message}</span>}
        </main>
    )
}


export default Password;