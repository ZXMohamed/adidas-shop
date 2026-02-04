import { useSelector } from "react-redux";
import { needAccountMessage } from "../../msgs/account";
import { useTranslation } from "react-i18next";
import { Navigate, Outlet, useNavigate } from "react-router";

function RequireAuth() {

    const { t } = useTranslation();

    const goto = useNavigate();
    
    const user = useSelector(state => state.user);

    //*prevent show pages unless user is auth
    if (user.id) {
        return (<Outlet />);
    } else {
        needAccountMessage(t);
        return <Navigate to="/" />
    }
}

export default RequireAuth;