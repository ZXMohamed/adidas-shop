import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { Navigate, Outlet } from "react-router";
import useUser from "../../hooks/useUser";


function RequireAuth() {

    const { t } = useTranslation();
    
    const { user } = useUser();

    //*prevent show pages unless user is auth
    if (user.id) {
        return (<Outlet />);
    } else {
        needAccountMessage(t);/*//$route state */
        return <Navigate to="/" />
    }
}

export default RequireAuth;