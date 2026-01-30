import { useTranslation } from "react-i18next";

const Welcome = () => {
    const { t } = useTranslation();
    return (
        <h1 className=" w-full px-[30px] pt-[76px] text-center text-[30px] sm:text-[38px] font-headers font-[900] text-primary-text bg-bg">
            { t('home.welcome.title') }
        </h1>
    )
}

export default Welcome;