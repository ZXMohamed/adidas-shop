import { useState } from "react";
import { Country, State } from "country-state-city";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";

function PersonalInfo({ show, register, errors }) { 

    const { t } = useTranslation();
    
    const [countryIsoCode, setCountryIsoCode] = useState('');

    const selectCountry = (e) => {
        setCountryIsoCode(e.target.value);
    }

    return (
        <main className="formpersonal" style={{display:show?"flex":"none"}}>
            <input type="text" className="form-control" placeholder={t(`signUp.form.inputs.firstName`)} autoComplete="given-name" { ...register("firstName") } />
            { errors?.firstName && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.firstName?.message }</span> }
            
            <input type="text"  className="form-control" placeholder={t(`signUp.form.inputs.lastName`)} autoComplete="family-name" {...register("lastName")}/>
            { errors?.lastName && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.lastName?.message }</span> }
            
            <input type="number"  className="form-control" placeholder={t(`signUp.form.inputs.age`)} autoComplete="age" {...register("age", { setValueAs: (value) => (value === "" ? undefined : value)})}/>
            { errors?.age && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.age?.message }</span> }
            
            <select className="form-control" defaultValue={ "0" } autoComplete="sex" {...register("gender", { setValueAs: (value) => (value === "0" ? undefined : value)})}>
                <option value="0" disabled hidden>{t(`signUp.form.inputs.gender`)}</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>
            { errors?.gender && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.gender?.message }</span> }
            
            <select className="form-control" defaultValue={ "0" } autoComplete="country-name" {...register("country", { onChange:selectCountry, setValueAs: (value) => (value === "0" ? undefined : value)})}>
                <option key={ 0 } value="0" disabled hidden>{t(`signUp.form.inputs.country`)}</option>
                {Country.getAllCountries().map((country) => <option key={ country.name } value={ country.isoCode }>{ country.name }</option>)}
            </select>
            { errors?.country && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.country?.message }</span> }
            
            <select className="form-control" defaultValue={ "0" } autoComplete="address-level1" {...register("state", { setValueAs: (value) => (value === "0" ? undefined : value)})}>
                <option key={0} value="0" disabled hidden>{t(`signUp.form.inputs.state`)}</option>
                {State.getStatesOfCountry(countryIsoCode).map((state) => <option key={ state.name } value={ state.isoCode }>{ state.name }</option>)}
            </select>
            { errors?.state && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.state?.message }</span> }
        </main>
    )
}


export default PersonalInfo;