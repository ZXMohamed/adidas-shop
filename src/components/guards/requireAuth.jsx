import { useSelector } from "react-redux";
import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { Navigate, Outlet } from "react-router";

function RequireAuth() {

    const { t } = useTranslation();
    
    const user = useSelector(state => state.user);

    //*prevent show pages unless user is auth
    if (user.id) {
        return (<Outlet />);
    } else {
        needAccountMessage(t);/*//$route state */
        return <Navigate to="/" />
    }
}

export default RequireAuth;