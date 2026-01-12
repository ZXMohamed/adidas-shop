//$use image.js
import service_size from "../../assets/photo/service/size.svg"
import service_materials from "../../assets/photo/service/materials.svg"
import service_inspiration from "../../assets/photo/service/inspiration.svg"

import { useTranslation } from "react-i18next";
import { MapPinned, RulerDimensionLine, TreePine } from "lucide-react";


const OurService = () => {
    const { t } = useTranslation();
    return (
        <article className="ourservicesec d-flex justify-content-center align-items-lg-end">
            <section className="ourservice row">
                <section className="col-4">
                    <ServiceItem title={t(`home.services.size.title`)} description={ t(`home.services.size.description`)} icon={ <RulerDimensionLine size={150} strokeWidth={0.5} /> } />
                </section>
                <section className="col-4">
                    <ServiceItem title={t(`home.services.materials.title`)} description={ t(`home.services.materials.description`)} icon={ <TreePine size={100} strokeWidth={0.5} /> } />
                </section>
                <section className="col-4">
                    <ServiceItem title={t(`home.services.inspiration.title`)} description={ t(`home.services.inspiration.description`)} icon={ <MapPinned size={100} strokeWidth={0.5} /> } />
                </section>
            </section>
        </article>
    )
}

export default OurService;

function ServiceItem({ title, description, icon }) {
    if (!title) return <></>;
    return (
        <article className="style3">{/*//$style1 style2 style3*/}
            <section className="style3header">
                {/* <img src={ icon } width="27%" alt='about adidas inspiration' /> */ }
                {icon}
                <h2>{title}</h2>
            </section>
            <p className="service3txt">
                {description}
            </p>
        </article>
    )
}
