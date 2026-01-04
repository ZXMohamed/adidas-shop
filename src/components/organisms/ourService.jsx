import { memo } from "react";

import service_size from "../../assets/photo/service/size.svg"
import service_materials from "../../assets/photo/service/materials.svg"
import service_inspiration from "../../assets/photo/service/inspiration.svg"


const Ourservice = memo(() => {
    return (
        <section className="ourservicesec d-flex justify-content-center align-items-lg-end">
            <section className="ourservice row">
                <section className="col-4">
                    <ServiceItem title={"Size"} description={ "We support all sizes and the biggest sizes with comfortable design"} icon={ service_size } />
                </section>
                <section className="col-4">
                    <ServiceItem title={"Materials"} description={ "We always use Environmentally friendly materials"} icon={ service_materials } />
                </section>
                <section className="col-4">
                    <ServiceItem title={"Inspiration"} description={ "We inspire our product all over the world"} icon={ service_inspiration } />
                </section>
            </section>
        </section>
    )
})

export default Ourservice;

function ServiceItem({title, description, icon}) {
  return (
    <article className="style3">{/*//$style1 style2 style3*/}
        <section className="style3header">
            <img src={ icon } width="27%" alt='about adidas inspiration' />
            <h2>{title}</h2>
        </section>
        <p className="service3txt">
            {description}
        </p>
    </article>
  )
}
