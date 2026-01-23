import { useNavigate } from "react-router";
import { FormCard } from "../../molecules/form/formCard";
import Accountinfo from "../../molecules/form/templates/account";
import Accountphoto from "../../molecules/form/templates/accountPhoto";
import Password from "../../molecules/form/templates/password";
import Personalinfo from "../../molecules/form/templates/personal";
import { useDispatch } from "react-redux";
import { SignupEmailPassword } from "../../organisms/SignupEmailPassword";



function Signup() { 

    const goto = useNavigate();

    const dispatch = useDispatch();

    const login = () => {
        dispatch({value: true });
        goto("/");
    }

    return (
        <FormCard title={ "Signup" }
            side1={ //$ use third auth ?
                <>
                <span className="signupwith">
                    Signup with your email<br />
                        If you don't have an account<br /> 
                        or if you have an account click the link below<br />
                        to login to your account</span>
                <span id="gologin" className="gologin" onClick={ login }>I have an account</span>
                </>
            }
            side2={
                <SignupEmailPassword>
                    <Personalinfo/> 
                    <Accountinfo/>
                    <Password/>
                    <Accountphoto/>
                </SignupEmailPassword>
            }
        />
    )
}


export default Signup;