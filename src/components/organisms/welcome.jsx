import { useTranslation } from "react-i18next";
import Typing from "../../animation/typing";

const Welcome = () => {
    const { t } = useTranslation();
    return (
        <h1 className=" w-full px-[30px] pt-[76px] text-center [&>span]:text-[30px] [&>span]:sm:text-[38px] [&>span]:font-header [&>span]:font-[900] [&>span]:text-primary-text bg-bg">
            <Typing text={ t('home.welcome.title') } />
        </h1>
    )
}

export default Welcome;