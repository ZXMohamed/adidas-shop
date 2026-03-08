import React, { memo } from 'react'
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ImageOff } from 'lucide-react';


const PhotoViewer = memo(({ photos=[], alt }) => {
    
    return (
        <>
            {
                photos.length > 0 ?
                    <Swiper loop={ photos.length >= 2 } autoplay={ photos.length >= 2 ? { delay: 2500, disableOnInteraction: true, } : {} } cssMode={ true } navigation={ true } keyboard={ true } modules={ [Navigation, Keyboard, Autoplay] } className="mySwiper max-sm:w-full max-sm:m-0">
                        {
                            photos.map((url, inx) => 
                                <SwiperSlide key={ inx }>
                                    <img src={ url } alt={ alt } className="w-100" />
                                </SwiperSlide>
                            )
                        }
                    </Swiper>
                    :
                    <ImageOff size={150} className='text-primary-text'/>
            }
        </>
    );
});

export default PhotoViewer;