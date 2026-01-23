import { CircleX, Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function Password({ show, register, errors }) {

    const { t } = useTranslation();
    
    const [showPassword, setShowPassword] = useState(true);
    const [showConfirmPassword, setShowConfirmPassword] = useState(true);

    return (
        <main className="formpassword" style={ { display: show ? "flex" : "none" } } >
            <div className="formshowpass">
                <i onClick={ () => { setShowPassword(!showPassword) } }>{ showPassword ? <EyeClosed size={20}/> : <Eye size={20}/> }</i>
                <input type={ showPassword ? "password" : "text" } className="form-control" placeholder={t(`signUp.form.inputs.password`)} autoComplete="new-password" { ...register("password") } />
                { errors?.password && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.password?.message }</span>}
            </div>
            <div className="formshowpass">
                <i onClick={ () => { setShowConfirmPassword(!showConfirmPassword) } }>{ showConfirmPassword ? <EyeClosed size={20}/> : <Eye size={20}/> }</i>
                <input type={ showConfirmPassword ? "password" : "text" } className="form-control" placeholder={t(`signUp.form.inputs.confirmPassword`)} {...register("confirmPassword")}/>
                {errors?.confirmPassword && <span style={{color:"#ff0000"}}><CircleX /> {errors?.confirmPassword?.message}</span>}
            </div>
        </main>
    )
}


export default Password;