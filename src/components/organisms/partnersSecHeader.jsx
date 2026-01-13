import { memo} from "react";
import { useTranslation } from "react-i18next";


const PartnersSecHeader = memo(() => {
    const { t } = useTranslation();
    return (
        <h2 className="Partenrsh">
           {t(`home.partners.title`)}
        </h2>
    )
})

export default PartnersSecHeader;