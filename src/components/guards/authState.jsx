import { useEffect } from "react";
import { Outlet } from "react-router";
import { verifyAccountMessage } from "../../msgs/account";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../services/firebase";
import { useTranslation } from "react-i18next";
import useUser from "../../hooks/useUser";
import VerifyEmail from "../pages/verifyEmail/verifyEmail";

function AuthState() {

    const { t } = useTranslation();
    
    const { user, updateUser } = useUser();

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {//$render hill
                updateUser({
                    id: user.uid,
                    email: user.email,
                    isEmailVerified: user.emailVerified,
                });
            } else {
                updateUser(null);
            }
        });

        return unSubscribe;
    }, []);

    //*prevent show pages unless user email is verified
    if (user?.id && !user.isEmailVerified) {
        verifyAccountMessage(t);
        return (<VerifyEmail />);
    } else {
        return (<Outlet />);
    }
}

export default AuthState;
