import { useNavigate } from "react-router";
import { FormCard } from "../../molecules/form/formCard";
import AccountInfo from "../../molecules/form/templates/account";
import { useDispatch } from "react-redux";
import ForgetPasswordForm from "../../organisms/forgetPassword";
import { useTranslation } from "react-i18next";
import OutlineButton from "../../atoms/buttons/outlineButton";
import { uiActions } from "../../../state/client/ui";



function ForgetPassword() { 

    const { t } = useTranslation();

    const goto = useNavigate();

    const dispatch = useDispatch();

    const login = () => {
        dispatch(uiActions.showLoginForm({value: true }));
        goto("/");
    }

    return (
        <FormCard title={ t(`forgetPassword.title`) }
            side1={
                <section className="w-full flex flex-col justify-start items-center pt-10 lg:pt-30 pb-8 lg:pb-10 lg:px-10" >
                    <span className="text-white text-[20px] sm:text-[24px] lg:text-[30px] w-[80%]">{ t(`forgetPassword.description`) }</span>
                    <OutlineButton title={t(`forgetPassword.backLogin.button`)} className="mt-10 lg:mt-30 max-lg:py-4! text-[14px]! sm:text-[16px]! lg:text-[20px]! cursor-pointer text-white hover:text-primary-text" onClick={ login }/>
                </section>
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