import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import Input from "../../../atoms/inputs/input";
import { cn } from "../../../../lib/utils";

function AccountInfo({ value, show, register, errors }) {

    const { t } = useTranslation();

    return (
        <section className={cn(`w-full flex flex-col`, show ? "flex" : "hidden")}>
            <Input defaultValue={ value } type="email" placeholder={t(`form.inputs.email`)} autoComplete="email" { ...register("email") } className="my-[15px]"/>
            { errors?.email && <span className="flex gap-1 text-error text-[14px]" ><CircleX size={20}/> { errors?.email?.message }</span> }
        </section>
    )
}


export default AccountInfo;