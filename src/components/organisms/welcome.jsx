import { useTranslation } from "react-i18next";

const Welcome = () => {
    const { t } = useTranslation();
    return (
        <h1 className="welcometxt">
            { t('home.welcome.title') }
        </h1>
    )
}

export default Welcome;