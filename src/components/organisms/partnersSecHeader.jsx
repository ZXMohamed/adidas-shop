import { useTranslation } from "react-i18next";


const PartnersSecHeader = () => {
    const { t } = useTranslation();
    return (
        <h2 className="block sm:hidden w-full mx-auto px-[30px] pt-[76px] text-center text-[38px] text-primary-text bg-bg">
           {t(`home.partners.title`)}
        </h2>
    )
}

export default PartnersSecHeader;