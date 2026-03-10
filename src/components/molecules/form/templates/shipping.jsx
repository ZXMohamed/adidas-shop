import { useState } from "react";
import { Country, State } from "country-state-city";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import Input from "../../../atoms/inputs/input";
import Select from "../../../atoms/inputs/select";
import { cn } from "../../../../lib/utils";

function Shipping({ show, register, errors }) {

    const { t } = useTranslation();

    const [countryIsoCode, setCountryIsoCode] = useState("");

    const selectCountry = (e) => {
        setCountryIsoCode(e.target.value);
    }

    return (
        <section className={cn(`w-full flex flex-col`, show ? "flex" : "hidden")} >
            <Input type="text" placeholder={t(`form.inputs.pinCode`)} autoComplete="postal-code" { ...register("pinCode") } className="my-[10px]"/>
            { errors?.pinCode && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.pinCode?.message }</span> }
            
            <Input type="text" placeholder={t(`form.inputs.phone`)} autoComplete="tel" {...register("phone")} className="my-[10px]"/>
            { errors?.phone && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.phone?.message }</span> }
            
            <Input type="text" placeholder={t(`form.inputs.address`)} autoComplete="address-line1" {...register("address")} className="my-[10px]"/>
            { errors?.address && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.address?.message }</span> }
            
            <Select defaultValue={ "0" } autoComplete="country-name" {...register("country", { onChange:selectCountry, setValueAs: (value) => (value === "0" ? undefined : value)})} className="my-[10px]">
                <option key={ 0 } value="0" disabled hidden>{t(`form.inputs.country`)}</option>
                {Country.getAllCountries().map((country) => <option key={ country.name } value={ country.isoCode }>{ country.name }</option>)}
            </Select>
            { errors?.country && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.country?.message }</span> }
            
            <Select defaultValue={ "0" } autoComplete="address-level1" {...register("state", { setValueAs: (value) => (value === "0" ? undefined : value)})} className="my-[10px]">
                <option key={0} value="0" disabled hidden>{t(`form.inputs.state`)}</option>
                {State.getStatesOfCountry(countryIsoCode).map((state) => <option key={ state.name } value={ state.isoCode }>{ state.name }</option>)}
            </Select>
            { errors?.state && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.state?.message }</span> }
        </section>
    )
}


export default Shipping;