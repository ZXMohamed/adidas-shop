import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import Loading from "../atoms/loading";
import { useGetAdsQuery } from "../../state/server/ads";
import { useTranslation } from "react-i18next";
import Label from "../atoms/label";


const AdsBanner = () => {

    const { t } = useTranslation();

    const { data: adsData, isSuccess: adsSuccess, isError: adsError, error : adsErrorMessages, isLoading: adsLoading } = useGetAdsQuery();
    
    return (
        <section className="bg-white mx-auto w-full h-[30vw] max-h-[600px] overflow-hidden flex flex-col justify-start items-center">
            { adsLoading && <Loading className={ "mt-10" } /> }

            { (adsSuccess && !adsData) && <Label title={ t(`label.info`) } message={ t(`store.ads.empty`) } className={ "bg-info m-5" } /> }

            { adsError && <Label title={ t(`label.error`) } message={ adsErrorMessages } className={ "bg-error m-5" } /> }
            
            { (adsSuccess && adsData?.banners?.length > 0) &&
                <Swiper navigation={ true } loop={ adsData.banners.length >= 2 } autoplay={ adsData.banners.length >= 2 && { delay: 5000, disableOnInteraction: false } } cssMode={ true } keyboard={ true } modules={ [Navigation, Keyboard, Autoplay] } className="mySwiper h-full w-full">
                    { adsData.banners.map((url, inx) =>
                        <SwiperSlide key={ inx }>
                            <img src={ url } alt={ "adidas ads" } className="w-full" fetchPriority="high" />
                        </SwiperSlide>
                    ) }
                </Swiper> }
        </section>
    )
}

export default AdsBanner;