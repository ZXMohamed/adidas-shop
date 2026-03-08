import React, { memo } from 'react'
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const PhotoViewer = memo(({ photos, alt }) => {
    
    return (
        <>
            {
                photos.length > 0 ?
                    <Swiper loop={ photos.length >= 2 } autoplay={ photos.length >= 2 ? { delay: 2500, disableOnInteraction: true, } : {} } cssMode={ true } navigation={ true } keyboard={ true } modules={ [Navigation, Keyboard, Autoplay] } className="mySwiper">
                        {
                            photos.map((url, inx) => 
                                <SwiperSlide key={ inx }>
                                    <img src={ url } alt={ alt } className="w-100" />
                                </SwiperSlide>
                            )
                        }
                    </Swiper>
                    :
                    <Loading />
            }
        </>
    );
});

export default PhotoViewer;