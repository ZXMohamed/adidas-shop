import { Fragment, memo, useRef, useState } from "react";

import logo from "../../assets/photo/logo/adidaslogo.png"


import { useDispatch, useSelector } from "react-redux";
// import { ToggleLoginForm, ToggleToast } from "../../state/events";

import { useNavigate } from "react-router";


import { loginvalidat, onlogin } from "../../features/Auth/user";
import { uiActions } from "../../state/client/ui";




const Login = memo(({ adds }) => {

    const [showpassword, setshowpassword] = useState(true);

    const goto = useNavigate();

    const ui = useSelector(store => store.ui);
    const dispatch = useDispatch();

    const email = useRef();
    const password = useRef();
    const remember = useRef();

    const forgetpassword = () => {
        // handle((dispatch) => {
            dispatch(uiActions.ToggleLoginForm({ value: false }));
        // });
        goto("/manage_account/forget_password");
    }
    const signup = () => {
        // handle((dispatch) => {
            dispatch(uiActions.ToggleLoginForm({ value: false }));
        // });
        goto("/signup");
    }

    const onloginaction = () => {
        if (loginvalidat({ email: email.current.value, password: password.current.value })) {
            onlogin(email.current.value, password.current.value, remember.current.checked, () => {
                // handle((dispatch) => {
                    dispatch(uiActions.ToggleLoginForm({ value: false }));
                // });
                email.current.value = "";
                password.current.value = "";
            })
        } else {
            // handle((dispatch) => {
                dispatch(uiActions.ToggleToast({
                    value: true,
                    text: "Email or Password not valid",
                    title: "Login"
                }));
            // })
        }
    }

    return (
        <Fragment>
            <header className={ "indexheadersec " + (ui.loginForm && "onheaderseclog") }>
                <section className={ "headerbackphoto w-100 " + (ui.loginForm && "onheaderbackphotolog") }>
                    <section className="brandimg">
                        <img src={ logo } width="100%" alt='adidas logo' />
                    </section>
                    <div id="newmodel" className="newmodel" style={ { backgroundImage: "url('" + (adds ? adds[0] : "") + "')" } }>

                    </div>
                </section>
            </header>
            <section className="logsign w-100">
                <section className="position-relative h-100 w-100">
                    <section className="loginsec d-flex justify-content-center align-items-center h-100 w-100">
                        <section className="loginform">
                            <h2 className="loginformheader">Login</h2>
                            <br /><br />
                            <input ref={ email }  type="email" className="loginemail" placeholder="email" autoComplete="email" />
                            <section className="loginshowpass">
                                <i onClick={ () => { setshowpassword(!showpassword) } }>{ showpassword ? <>&#xf070;</> : <>&#xf06e;</> }</i>
                                <input ref={ password }  type={ showpassword ? "password" : "text" } className="loginpassword" placeholder="Password" />
                            </section>
                            <section className="loginbuttoncon justify-content-between">
                                <label htmlFor="rememberme" className="text-white" style={ { fontSize: "16px" } }>
                                    <input ref={ remember } type="checkbox" className="me-2" id="rememberme" />
                                    Remember Me
                                </label>
                                <button className="loginbutton" onClick={ onloginaction }>Login</button>
                            </section>
                            <section className="forgetpasswordcon">
                                <button className="Forgetpasswordbutton" onClick={ forgetpassword }>Forget password</button>
                            </section>
                            <section className="gosigncon">
                                <p className="gosignbutton" onClick={ signup }>I don't have account</p>
                            </section>
                        </section>
                    </section>
                </section>
            </section>
        </Fragment>
    )
});

export default Login;