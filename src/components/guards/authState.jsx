import { useEffect } from "react";
import { Outlet } from "react-router";
import { verifyAccountMessage } from "../../msgs/account";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../services/firebase";
// import Manageaccount from "../pages/manageaccount/manageaccount";
import { useTranslation } from "react-i18next";
import useUser from "../../hooks/useUser";

function AuthState() {

    const { t } = useTranslation();
    
    const { user, updateUser } = useUser();

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {//$render hill
                console.log(user.uid);
                updateUser({
                    id: user.uid,
                    email: user.email,
                    isEmailVerified: user.emailVerified,
                });
            } else {
                updateUser(null);
            }
        })
    }, []);

    //*prevent show pages unless user email is verified
    if (user?.id && !user.isEmailVerified) {
        verifyAccountMessage(t);
        // return (<Manageaccount />); /* //$change name - separate from forget pass*/
    } else {
        return (<Outlet />);
    }
}

export default AuthState;
