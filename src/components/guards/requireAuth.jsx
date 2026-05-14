import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { Navigate, Outlet } from "react-router";
import useUser from "../../hooks/useUser";
import { useLocation } from "react-router";


function RequireAuth() {

    const { t } = useTranslation();
    
    const { user } = useUser();

    const location = useLocation();

    //*prevent show pages unless user is auth
    if (user.id) {
        return (<Outlet />);
    } else {
        needAccountMessage(t);
        return <Navigate to={location.state?.prev ?? "/"} />
    }
}

export default RequireAuth;