import {memo, useState } from "react";

import service_size from "../../assets/photo/service/size.svg"
import service_materials from "../../assets/photo/service/materials.svg"
import service_inspiration from "../../assets/photo/service/inspiration.svg"

import { Accordion, AccordionBody, AccordionHeader, AccordionItem } from "reactstrap";
import { useTranslation } from "react-i18next";
import { MapPinned, RulerDimensionLine, TreePine } from "lucide-react";



const ServiceAccordion = () => {

    const { t } = useTranslation();

    const [openService, setOpenService] = useState('');

    const toggle = (id) => {
        if (openService === id) {
            setOpenService();
        } else {
            setOpenService(id);
        }
    };

    return (
        <Accordion className="d-none" flush open={ openService } toggle={ toggle }>
            <AccordionItem>
                <AccordionHeader targetId="1" className="serveccollapsebutton">
                    <RulerDimensionLine size={50} strokeWidth={0.5} />
                    <h2>{ t(`home.services.size.title`) }</h2>
                </AccordionHeader>
                <AccordionBody accordionId="1">
                    { t(`home.services.size.description`) }
                </AccordionBody>
            </AccordionItem>
            <AccordionItem>
                <AccordionHeader targetId="2" className="serveccollapsebutton">
                    <TreePine size={50} strokeWidth={0.5} /> 
                    <h2>{ t(`home.services.materials.title`) }</h2>
                </AccordionHeader>
                <AccordionBody accordionId="2">
                    { t(`home.services.materials.description`) }
                </AccordionBody>
            </AccordionItem>
            <AccordionItem>
                <AccordionHeader targetId="3" className="serveccollapsebutton">
                    <MapPinned size={50} strokeWidth={0.5} />
                    <h2>{ t(`home.services.inspiration.title`) }</h2>
                </AccordionHeader>
                <AccordionBody accordionId="3">
                    { t(`home.services.inspiration.description`) }
                </AccordionBody>
            </AccordionItem>
        </Accordion>
    )
}

export default ServiceAccordion;