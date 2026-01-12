import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useGetPartnersQuery } from "../../state/server/partners";
import Loading from "../molecules/loading";


const OurPartners = memo(() => {
    const { t } = useTranslation();
    const { data, isSuccess, isError, isLoading } = useGetPartnersQuery();

    return (
        <article className="ourpartnerssec">
            <div className="ourpartnersbg w-100 h-100"></div>
            <section className="ourpartnerscontentland w-100 h-100">
                <section className="ourpartnerscontent h-100 w-100">
                    <div className="stylebar w-100"></div>
                    <section className="ourpartnersheader">
                        <h2>{t(`home.partners.title`)}</h2>
                    </section>
                    <section id="ourpartners" className="ourpartners">
                        { isLoading && <Loading /> }
                        {
                            (isSuccess && data) ?
                                data.map((item, inx) => 
                                <div key={ inx } className="d-flex justify-content-center align-items-center">
                                    <img src={ item.photo } alt={ item.name } style={ { width: "100%" } } />
                                </div>)
                                :
                                <>empty</>
                        }
                        {isError&&<>error</>}
                    </section>
                </section>
            </section>
        </article>
    )
})

export default OurPartners;