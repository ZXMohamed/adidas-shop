import { useState } from "react";
import { Country, State } from "country-state-city";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import Input from "../../../atoms/inputs/input";
import Select from "../../../atoms/inputs/select";
import { cn } from "../../../../lib/utils";


function PersonalInfo({ show, register, errors }) {

    const { t } = useTranslation();
    
    const [countryIsoCode, setCountryIsoCode] = useState('');

    const selectCountry = (e) => {
        setCountryIsoCode(e.target.value);
    }

    return (
        <section className={cn(`w-full flex flex-col`, show ? "flex" : "hidden")} >
            <Input type="text" placeholder={t(`form.inputs.firstName`)} autoComplete="given-name" { ...register("firstName") } className="my-[10px]"/>
            { errors?.firstName && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.firstName?.message }</span> }
            
            <Input type="text" placeholder={t(`form.inputs.lastName`)} autoComplete="family-name" {...register("lastName")} className="my-[10px]"/>
            { errors?.lastName && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.lastName?.message }</span> }
            
            <Input type="number" placeholder={ t(`form.inputs.age`) + t(`form.inputState.optional`)} autoComplete="age" {...register("age", { setValueAs: (value) => (value === "" ? undefined : value)})} className="my-[10px]"/>
            { errors?.age && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.age?.message }</span> }
            
            <Select defaultValue={ "0" } autoComplete="sex" {...register("gender", { setValueAs: (value) => (value === "0" ? undefined : value)})} className="my-[10px]">
                <option value="0" disabled hidden>{t(`form.inputs.gender`) + t(`form.inputState.optional`)}</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </Select>
            { errors?.gender && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.gender?.message }</span> }
            
            <Select defaultValue={ "0" } autoComplete="country-name" {...register("country", { onChange:selectCountry, setValueAs: (value) => (value === "0" ? undefined : value)})} className="my-[10px]">
                <option key={ 0 } value="0" disabled hidden>{t(`form.inputs.country`) + t(`form.inputState.optional`)}</option>
                {Country.getAllCountries().map((country) => <option key={ country.name } value={ country.isoCode }>{ country.name }</option>)}
            </Select>
            { errors?.country && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.country?.message }</span> }
            
            <Select defaultValue={ "0" } autoComplete="address-level1" {...register("state", { setValueAs: (value) => (value === "0" ? undefined : value)})} className="my-[10px]">
                <option key={0} value="0" disabled hidden>{t(`form.inputs.state`) + t(`form.inputState.optional`)}</option>
                {State.getStatesOfCountry(countryIsoCode).map((state) => <option key={ state.name } value={ state.isoCode }>{ state.name }</option>)}
            </Select>
            { errors?.state && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.state?.message }</span> }
        </section>
    )
}


export default PersonalInfo;