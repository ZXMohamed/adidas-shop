import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { uiActions } from "../../../state/client/ui";
import LoginForm from "./loginForm";
import { useTranslation } from "react-i18next";
import { useGetAdsQuery } from "../../../state/server/ads";
import { X } from "lucide-react";
import Button from "../../atoms/buttons/button";
import Loading from "../../atoms/loading";
import { adidasLogo } from "../../../assets/photo/images";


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
        dispatch(uiActions.showLoginForm({ value: false }));
    }
    
    return (
        <>
            <header className={ "mx-auto w-full relative top-0 bg-bg transition-[height] animateSlow " + (ui.showLoginForm ? "h-[93vh]!" : "h-auto sm:h-[700px]") }>{ /*//$use animation */ }
                <section className={ "max-sm:pb-10 h-full flex-col bg-[linear-gradient(310deg,var(--color-opacityDark)_0%_100%),url('../assets/photo/bg/mainBG.webp')] bg-center bg-no-repeat bg-fixed flex animateSlow w-full " + (ui.showLoginForm ? "rounded-0 bg-[length:150%_150%]" : "sm:rounded-[0%_0%_100%_0%] bg-[length:100%_100%]") }>
                    <section className="h-[210px] mt-[2%] ml-0 sm:ml-10 mr-auto">
                        <img src={ adidasLogo } className="w-30 sm:w-50" alt='adidas store logo' />
                    </section>
                    <h1 className="px-10 text-white font-[brand] text-[36px] sm:text-[50px] text-left max-sm:text-center w-full">
                        {t(`home.login.store.title`)}
                    </h1>
                    { isSuccess && <h2 className="px-10 text-white font-[brand] text-[24px] sm:text-[30px] text-left max-sm:text-center w-full">
                        {t(`home.login.newProduct.title`)}
                    </h2> }
                    {isLoading && <Loading/>}
                    { isSuccess && <img src={ data?.newmodel?.photo } alt={ data?.newmodel?.name } className={ "absolute right-0 lg:right-15 bottom-[-90px] xl:bottom-[-130px] animateSlow max-sm:hidden " + (ui.showLoginForm ? "w-1 opacity-1" : "sm:w-[500px] md:w-[550px] lg:w-[600px] xl:w-[700px] 2xl:w-[800px] opacity-100") } /> }
                </section>
            
                <article className={"absolute top-0 transition-all animateSlow flex justify-center items-center h-full w-full "+(ui.showLoginForm?"backdrop-blur-sm opacity-100 visible":"opacity-0 invisible")}>
                    <section className="w-[400px] overflow-x-hidden px-2">
                        <section className="flex justify-between items-center">
                            <h2 className="text-[38px] text-white font-headers font-black">{ t(`home.login.title`) }</h2>
                            <span className="text-muted-text cursor-pointer" onClick={()=>close()}><X/></span>
                        </section>
                        <br /><br />
                        <LoginForm />
                        <section className="w-full flex justify-center items-center mt-10">
                            <Button onClick={ forgetPassword }>{ t(`home.login.forgetPassword.title`) }</Button>
                        </section>
                        <section className="w-full flex justify-center items-center mt-8">
                            <p className="underline text-[16px] cursor-pointer text-white hover:text-muted-text" onClick={ signup }>{ t(`home.login.signUpLink.title`)}</p>
                        </section>
                    </section>
                </article>
            </header>
        </>
    )
}

export default Login;