import { useNavigate } from "react-router";
import { FormCard } from "../../molecules/form/formCard";
import AccountInfo from "../../molecules/form/templates/account";
import AccountPhoto from "../../molecules/form/templates/accountPhoto";
import Password from "../../molecules/form/templates/password";
import PersonalInfo from "../../molecules/form/templates/personal";
import { useDispatch } from "react-redux";
import { SignupEmailPassword } from "../../organisms/SignupEmailPassword";
import { uiActions } from "../../../state/client/ui";
import OutlineButton from "../../atoms/buttons/outlineButton";
import { useTranslation } from "react-i18next";



function Signup() { 

    const { t } = useTranslation();

    const goto = useNavigate();

    const dispatch = useDispatch();

    const login = () => {
        dispatch(uiActions.showLoginForm({value: true }));
        goto("/");
    }

    return (
        <FormCard title={ t(`signUp.title`) }
            side1={ //$ use third auth ?
                <section className="w-full flex flex-col justify-start items-center pt-10 lg:pt-30 pb-8 lg:pb-10 lg:px-10" >
                    <span className="text-white text-[20px] sm:text-[24px] lg:text-[30px] w-[80%]">{ t(`signUp.description`) }</span>
                    <span className="text-white text-[20px] sm:text-[24px] lg:text-[30px] w-[80%]">{ t(`signUp.haveAccount.description`) }</span>
                    <OutlineButton title={t(`signUp.haveAccount.button`)} className="mt-10 lg:mt-30 max-lg:py-4! text-[14px]! sm:text-[16px]! lg:text-[20px]! cursor-pointer text-white hover:text-primary-text" onClick={ login }/>
                </section>
            }
            side2={
                <SignupEmailPassword>
                    <PersonalInfo/> 
                    <AccountInfo/>
                    <Password/>
                    <AccountPhoto/>
                </SignupEmailPassword>
            }
        />
    )
}


export default Signup;