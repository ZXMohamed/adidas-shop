import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router";
import { verifyAccountMessage } from "../../msgs/account";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../services/firebase";
import { userActions } from "../../state/client/user";
// import Manageaccount from "../pages/manageaccount/manageaccount";
import { useTranslation } from "react-i18next";
import VerifyEmail from "../pages/verifyEmail/verifyEmail";

function AuthState() {

    const { t } = useTranslation();
    
    const user = useSelector(state => state.user);
    const dispatch = useDispatch();

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {//$render hill //$user data follow
                dispatch(userActions.setData({
                    id: user.uid,
                    name: user.displayName,
                    photo: user.photoURL,
                    email: user.email,
                    isEmailVerified: user.emailVerified,
                }));
            } else {
                dispatch(userActions.emptyData());
            }
        });

        return unSubscribe;
    }, []);

    //*prevent show pages unless user email is verified
    if (user.id && !user.isEmailVerified) {
        verifyAccountMessage(t);
        return (<VerifyEmail />);
    } else {
        return (<Outlet />);
    }
}

export default AuthState;