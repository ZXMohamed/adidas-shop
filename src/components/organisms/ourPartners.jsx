import { useTranslation } from "react-i18next";
import { useGetPartnersQuery } from "../../state/server/partners";
import Loading from "../atoms/loading";
import Label from "../atoms/label";
import TiltCard from "../../animation/tiltCard";


const OurPartners = () => {
    const { t } = useTranslation();
    const { data: Partners, isSuccess: partnersSuccess, isError: partnersError, isLoading: partnersLoading, error: partnersErrorMessage } = useGetPartnersQuery();

    return (
        <article className="relative mx-auto w-full h-[950px] overflow-hidden">
            <section className="absolute left-0 z-100 w-[300px] h-[100px] xs:w-[350px] xs:h-[120px] md:w-[477px] md:h-[143px] flex justify-center items-center bg-[linear-gradient(270deg,transparent_0%_40%,var(--color-accent)_40.5%_100%),linear-gradient(310deg,transparent_0%_30%,var(--color-accent)_30.5%_80%)]">
                <h2 className="text-[28px] xs:text-[32px] md:text-[42px] text-[var(--color-primary-text)] ml-[-32%]">
                    { t("home.partners.title") }
                </h2>
            </section>
            <div className="relative w-full h-full bg-[url('../assets/photo/bg/secondaryBG.webp')] bg-center bg-cover bg-fixed grayscale" />
            <section className="absolute top-0 w-full h-full flex justify-center items-center">
                <section className="max-h-[600px] w-[100%] overflow-y-scroll grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 justify-items-center content-start">
                    { partnersLoading && <Loading className="col-span-5" /> }
                    { partnersSuccess && Partners?.map((item, inx) => (
                        <TiltCard key={ inx }>
                            <div className=" w-[150px] h-[150px] xs:w-[160px] xs:h-[160px] sm:w-[200px] sm:h-[200px] m-[10px] sm:m-[50px] backdrop-blur-[10px] border border-primary-border rounded-[14%] overflow-hidden flex justify-center items-center">
                                <img src={ item.photo } alt={ item.name } className="w-full" loading="lazy" />
                            </div>
                        </TiltCard>
                    )) }
                </section>
                { partnersError && <Label title={ t(`label.error.title`) } message={ partnersErrorMessage } className="bg-error" /> }
                { Partners === null && <Label title={ t(`label.info.title`) } message={ t(`home.partners.empty`) } className="bg-info" /> }
            </section>
        </article>
    )
}

export default OurPartners;