import { useNavigate } from "react-router";
import { FormCard } from "../../molecules/form/formCard";
import AccountInfo from "../../molecules/form/templates/account";
import { useDispatch } from "react-redux";
import ForgetPasswordForm from "../../organisms/forgetPassword";
import { useTranslation } from "react-i18next";



function ForgetPassword() { 

    const { t } = useTranslation();

    const goto = useNavigate();

    const dispatch = useDispatch();

    const login = () => {
        dispatch({value: true });
        goto("/");
    }

    return (
        <FormCard title={ t(`forgetPassword.title`) }
            side1={
                <>
                    <span className="signupwith">you can rest your password but first verify your email so please enter your email</span>
                    <span id="gologin" className="gologin" onClick={ login }>back to login</span>
                </>
            }
            side2={
                <ForgetPasswordForm>
                    <AccountInfo />
                </ForgetPasswordForm>
            }
        />
    )
}


export default ForgetPassword;