import {memo, useState } from "react";

import service_size from "../../assets/photo/service/size.svg"
import service_materials from "../../assets/photo/service/materials.svg"
import service_inspiration from "../../assets/photo/service/inspiration.svg"

import { Accordion, AccordionBody, AccordionHeader, AccordionItem } from "reactstrap";



const Serviceaccordion = memo(() => {

    const [openservice, setOpenservice] = useState('');
    const toggle = (id) => {
        if (openservice === id) {
            setOpenservice();
        } else {
            setOpenservice(id);
        }
    };

    return (
        <Accordion className="d-none" flush open={ openservice } toggle={ toggle }>
            <AccordionItem>
                <AccordionHeader targetId="1" className="serveccollapsebutton">
                    <img src={ service_size } width="10%" alt='about adidas shose size' />
                    <h2>Size</h2>
                </AccordionHeader>
                <AccordionBody accordionId="1">
                    - We support all sizes and the biggest
                    sizes with comfortable design
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                </AccordionBody>
            </AccordionItem>
            <AccordionItem>
                <AccordionHeader targetId="2" className="serveccollapsebutton">
                    <img src={ service_materials } width="8%" alt='about adidas shose materials' />
                    <h2>Materials</h2>
                </AccordionHeader>
                <AccordionBody accordionId="2">
                    - We always use Environmentally friendly materials
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                </AccordionBody>
            </AccordionItem>
            <AccordionItem>
                <AccordionHeader targetId="3" className="serveccollapsebutton">
                    <img src={ service_inspiration } width="7%" alt="about adidas inspiration" />
                    <h2>Inspiration</h2>
                </AccordionHeader>
                <AccordionBody accordionId="3">
                    - We inspire our product all over the world
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                    - your new style can be more attractive you can try to buy one of our product and we sure you will love It because we use best material and best price.

                    Here you can know about the new styles of Shoes from adidas and buy the suitable Shoes for you (Best value Best choose).

                    Now no more big size problem we offer all sizes and you can get this in any country.
                </AccordionBody>
            </AccordionItem>
        </Accordion>
    )
})

export default Serviceaccordion;