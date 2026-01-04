import { useState, useEffect, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";

import { getDownloadURL, listAll, ref as storageref } from "firebase/storage";
import { storage } from "../../../config/storageconfig";

import { ToggleFilterMenu } from "../../../state/events";
import Loading from "../../molecules/loading";


const AddsBanner = memo(()=> {

    const [banners, setbanners] = useState([]);

    const ui = useSelector(state => state.ui);
    const handle = useDispatch();

    useEffect(() => {
        const bannerref = storageref(storage, "/adds/Banner");
        listAll(bannerref).then((banner) => {
            const urls = [];
            for (const url of banner.items) {
                urls.push(getDownloadURL(url))
            }
            Promise.all(urls).then((urls) => {
                const banners = [];
                urls.map((url,inx) => {
                    banners.push(
                        <SwiperSlide key={ inx }>
                            <img src={ url } alt={ "" } className="w-100" />
                        </SwiperSlide>
                    )
                })
                setbanners(banners);
            })
        })
    }, [])

    const togglemenu = () => { 
        handle((dispatch) => { dispatch({ type: ToggleFilterMenu, payload: { value: !ui.filtermenu } })})
    }

    return (
        <section className="storeheadersec">
            <button className="btn menubtn" onClick={togglemenu}>&#xf0c9;</button>
            { banners.length > 0 ?
                <Swiper navigation={ true }
                    loop={ true }
                    autoplay={ {
                        delay: 5000,
                        disableOnInteraction: false,
                    } }
                    cssMode={ true }
                    keyboard={ true }
                    modules={ [Navigation, Keyboard, Autoplay] }
                    className="mySwiper h-100 w-100">
                    {banners}
                </Swiper>
                : 
                <Loading/>
            }
        </section>
    )
})

export default AddsBanner;