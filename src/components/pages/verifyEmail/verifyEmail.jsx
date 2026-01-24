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
                <>
                    <span id="signupwith" className="signupwith">
                        Please verify your <br />
                        email address :
                        <i><u>{ user.email }</u></i> <br />
                        by clicking Verify then click the link sent to your <br />
                        email address.
                    </span>
                </>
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