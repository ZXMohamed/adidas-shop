import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import Loading from "../atoms/loading";
import { uiActions } from "../../state/client/ui";
import { useGetAdsQuery } from "../../state/server/ads";


const AdsBanner = memo(()=> {

    const { isSuccess, isLoading, isError, data } = useGetAdsQuery();

    const ui = useSelector(state => state.ui);
    const dispatch = useDispatch();

    const togglemenu = () => { 
        dispatch(uiActions.ToggleFilterMenu({ value: !ui.filtermenu }));
    }

    return (
        <section className="storeheadersec">
            <button className="btn menubtn" onClick={togglemenu}>&#xf0c9;</button>
            { isSuccess && <Swiper navigation={ true } loop={ data?.banners.length > 1 ? true : false } autoplay={ data?.banners.length > 1 ? { delay: 5000, disableOnInteraction: false } : {} } cssMode={ true } keyboard={ true } modules={ [Navigation, Keyboard, Autoplay] } className="mySwiper h-100 w-100">
                    { data?.banners.map((url, inx) =>
                        <SwiperSlide key={ inx }>
                            <img src={ url } alt={ "ads" } className="w-100" />
                        </SwiperSlide>
                    )}
                </Swiper>}
            {(isSuccess && !(data?.banners)) && <>empty</>}
            { isLoading && <Loading /> }
            {isError && <>error</>}
        </section>
    )
})

export default AdsBanner;