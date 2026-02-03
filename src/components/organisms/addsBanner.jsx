import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import Loading from "../atoms/loading";
import { useGetAdsQuery } from "../../state/server/ads";


const AddsBanner = ()=> {

    const { data, isSuccess, isError, isLoading } = useGetAdsQuery();
    
    return (
        <section className="bg-white mx-auto w-full h-[30vw] max-h-[600px] overflow-hidden flex justify-center items-start">
            {(isSuccess && data?.banners?.length > 0) &&
                <Swiper navigation={ true } loop={ data.banners.length >= 2 } autoplay={ data.banners.length >= 2 && { delay: 5000, disableOnInteraction: false } } cssMode={ true } keyboard={ true } modules={ [Navigation, Keyboard, Autoplay] } className="mySwiper h-full w-full">
                    {data.banners.map((url,inx) => 
                        <SwiperSlide key={ inx }>
                            <img src={ url } alt={ "adidas ads" } className="w-full" />
                        </SwiperSlide>
                    )}
                </Swiper> }
            { (isSuccess && !data) && <>empty</> }
            {isLoading && <Loading className={"mt-10"} />}
            {isError && <>error</>}
        </section>
    )
}

export default AddsBanner;