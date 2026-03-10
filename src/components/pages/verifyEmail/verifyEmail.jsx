import { useSelector } from "react-redux";
import { FormCard } from "../../molecules/form/formCard";
import AccountInfo from "../../molecules/form/templates/account";
import { useTranslation } from "react-i18next";
import VerifyEmailForm from "../../organisms/verifyEmail";



function VerifyEmail() { 

    const { t } = useTranslation();

    const user = useSelector(state => state.user);

    return (
        <FormCard title={ t(`verifyEmail.title`) }
            side1={
                <section className="w-full flex flex-col justify-start items-center pt-10 lg:pt-30 pb-8 lg:pb-10 lg:px-10" >
                    <span className="text-white text-[20px] sm:text-[24px] lg:text-[30px] w-[80%]">{ t(`verifyEmail.description`) }</span>
                </section>
            }
            side2={
                <VerifyEmailForm>
                    <AccountInfo />
                </VerifyEmailForm>
            }
        />
    )
}


export default VerifyEmail;