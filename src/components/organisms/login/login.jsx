import { memo } from "react";
import logo from "../../../assets/photo/logo/adidaslogo.png";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { uiActions } from "../../../state/client/ui";
import LoginForm from "./loginForm";
import { useTranslation } from "react-i18next";
import { Button } from "reactstrap";
import { useGetAdsQuery } from "../../../state/server/ads";


const Login = () => {

    const { t } = useTranslation();

    const { data, isSuccess, isError, isLoading } = useGetAdsQuery();

    const goto = useNavigate();

    const ui = useSelector(store => store.ui);
    const dispatch = useDispatch();

    const forgetPassword = () => {
        close();
        goto("/manage_account/forget_password");
    }
    const signup = () => {
        close();
        goto("/signup");
    }
    const close = () => {
        dispatch(uiActions.ToggleLoginForm({ value: false }));
    }
    
    return (
        <>
            <header className={ "indexheadersec " + (ui.loginForm && "onheaderseclog") }>{ /*//$use animation */ }
                <section className={ "headerbackphoto w-100 " + (ui.loginForm && "onheaderbackphotolog") }>
                    <section className="brandimg"><img src={ logo } width="100%" alt='adidas logo' /></section>
                    <div id="newmodel" className="newmodel" style={ { backgroundImage: "url('" + (data?.newmodel?.photo) + "')" } }></div>
                </section>
            </header>
            <article className="logsign w-100">
                <section className="position-relative h-100 w-100"> {/*//$remove unnecessary sections*/ }
                    <section className="loginsec d-flex justify-content-center align-items-center h-100 w-100">
                        <section className="loginform">
                            <Button color="secondary" onClick={()=>close()}>X</Button>
                            <h2 className="loginformheader">{ t(`home.login.title`) }</h2>
                            <br /><br />
                            <LoginForm/>
                            <section className="forgetpasswordcon">
                                <Button className="Forgetpasswordbutton" onClick={ forgetPassword } color="light" >{ t(`home.login.forgetPassword.title`) }</Button>
                            </section>
                            <section className="gosigncon">
                                <p className="gosignbutton" onClick={ signup }>{ t(`home.login.signUpLink.title`)}</p>
                            </section>
                        </section>
                    </section>
                </section>
            </article>
        </>
    )
}

export default Login;