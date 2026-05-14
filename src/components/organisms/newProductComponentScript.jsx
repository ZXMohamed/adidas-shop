import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import OutlineLink from "../atoms/buttons/outlineLink";
import { useTranslation } from "react-i18next";
import { Volume2, VolumeX } from "lucide-react";
import { useGetAdsQuery } from "../../state/server/ads";
import NumberCircle from "../atoms/numberCircle";
import Loading from "../atoms/loading";
import Label from "../atoms/label";


const LazyNewProduct = () => {

    const { t } = useTranslation();

    const { data: ads, isSuccess: adsSuccess, isError: adsError, error: adsErrorMessage, isLoading: adsLoading } = useGetAdsQuery();

    const statisticsData = useMemo(() => ads?.newmodel?.Statistics, [ads]);

    const [isAdsVideoMuted, setIsAdsVideoMuted] = useState(true);

    const video = useRef()

    useEffect(() => {
        video.current.play()
    }, [])

    const toggleMuteVideo = useCallback(() => {
        setIsAdsVideoMuted(!isAdsVideoMuted);
    }, [isAdsVideoMuted]);

    return (
        <article className="h-[1080px] w-full relative bg-bg overflow-hidden flex justify-center items-center">
            <video ref={ video } preload="metadata" src={ ads?.newmodel?.video } loop muted={ isAdsVideoMuted } className="w-full h-full object-cover object-center" />
            <section className="absolute max-[1920px]:w-screen inset-0 bg-opacityLowDark py-10 max-sm:order-0 flex flex-col max-sm:gap-5"  >

                { adsLoading && <Loading /> }
                { adsError && <Label title={t(`label.error`)} message={adsErrorMessage} className={"bg-error"}/>}
                { ads === null && <Label title={t(`label.info`)} message={ t(`home.newProduct.empty`) } className={ "bg-info" } /> }
                
                {
                    (adsSuccess && ads) &&
                    <>
                        <Header name={ ads?.newmodel?.name } isAdsVideoMuted={isAdsVideoMuted} onMuteVideo={toggleMuteVideo } />
                        <Statistics statistics={ statisticsData } />
                        <Details name={ ads?.newmodel?.name } photo={ ads?.newmodel?.photo} description={ads?.newmodel?.description} /> 
                    </>
                }
                
                {
                    (adsSuccess && ads?.newmodel?.pid) &&
                    <div className="flex justify-end m-[40px] lg:m-[100px] max-sm:justify-center max-sm:order-3" >
                        <OutlineLink to={ { pathname: `/store/${ads?.newmodel?.name.toLowerCase()}/${ads?.newmodel?.pid}/details` } } title={ t("home.newProduct.buttons.seeMore.title") } className={ "font-number" } />
                    </div>
                }

            </section>
        </article>
    )
}


export default LazyNewProduct;



const Header = memo(({name,isAdsVideoMuted,onMuteVideo}) => {
    
    return (
        <section className=" flex justify-between items-center w-[90%] mx-auto text-primary-text " >
            { name && <h2 className="text-[50px] sm:text-[70px] lg:text-[100px]">{ name }</h2> }
            <div className="grid justify-items-end font-[symbols] text-[28px]" >
                <hr className="max-md:hidden w-[300px] h-[2px] bg-primary-border border-0" />
                <button className="lg:mt-10 bg-transparent border-0 text-primary-text outline-none focus:outline-none " onClick={ onMuteVideo } aria-label="mute video">
                    { isAdsVideoMuted ? <VolumeX size={ 35 } /> : <Volume2 size={ 35 } /> }
                </button>
            </div>
        </section>
    )
})

const Statistics = memo(({statistics}) => {
    
    return (
        statistics &&
        <section className="w-[98%] flex flex-wrap items-center justify-end max-sm:justify-center max-sm:order-2" >
            { statistics &&
                Object.entries(statistics).map(([label, value], i) => (
                    <div key={ i } className="w-[100px] mx-[0%] sm:mx-[40px] my-[10px] text-center flex flex-col justify-center items-center" >
                        <NumberCircle value={ value } />
                        <span className="text-[16px] sm:text-[20px] font-bold font-number text-primary-text">
                            { label }
                        </span>
                    </div>
                )) }
            <aside className="max-md:hidden ltr:ml-[100px] rtl:mr-[100px] h-[200px] border border-[0.5px] border-primary-border bg-bg " />
        </section>
    )
})

const Details = memo(({ name, photo, description }) => {
    
    return (
        <section className="relative py-[1%] lg:mt-[50px] max-sm:order-1">
            <div className={ "flex items-center justify-end max-lg:flex-col py-5 lg:py-10 px-1 lg:px-10 w-[100%] lg:h-[300px] relative lg:ltr:bg-[linear-gradient(254deg,var(--color-opacityDark)_0%_56%,transparent_56%_100%)] lg:rtl:bg-[linear-gradient(120deg,var(--color-opacityDark)_0%_45%,transparent_45%_100%)]" } >
                { photo && <img src={ photo } className="w-80 sm:w-100 lg:w-130 drop-shadow-2xl " alt={ name } loading="lazy" /> }
                { description && <p className="h-30 lg:h-full w-full lg:w-130 px-5 xs:px-10 text-primary-text lg:text-primary dark:lg:text-primary-text overflow-y-scroll">{ description }</p> }
            </div>
        </section>
    )
})