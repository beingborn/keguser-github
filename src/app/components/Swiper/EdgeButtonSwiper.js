'use client';

import { useRef, useEffect } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper } from 'swiper/react';
import { IcoArrowLeft, IcoArrowRight } from '@/app/assets/icons';

import 'swiper/css';
import 'swiper/css/navigation';

export default function EdgeButtonSwiper({ children, slidesPerView = 4, spaceBetween = 20 }) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);

    useEffect(() => {
        if (!swiperRef) return;

        swiperRef.current.params.navigation.prevEl = prevRef.current;
        swiperRef.current.params.navigation.nextEl = nextRef.current;

        swiperRef.current.navigation.init();
    }, []);

    return (
        <div className="EdgeButtonSwiperWrapper">
            <div ref={prevRef} className="swiper-button-prev">
                <IcoArrowLeft size="20" color={'var(--txt-dark-sec)'} />
            </div>
            <Swiper
                modules={[Navigation]}
                className="EdgeButtonSwiper"
                slidesPerView={slidesPerView}
                spaceBetween={spaceBetween}
                onSwiper={swiper => {
                    swiperRef.current = swiper;
                }}
            >
                {children}
            </Swiper>
            <div ref={nextRef} className="swiper-button-next">
                <IcoArrowRight size="20" color={'var(--txt-dark-sec)'} />
            </div>
        </div>
    );
}
