'use client';

import { useRef, useEffect } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper } from 'swiper/react';
import { IcoArrowLeft, IcoArrowRight } from '@/app/assets/icons';

import 'swiper/css';
import 'swiper/css/navigation';

export default function GradientMaskSwiper({ children, slidesPerView = 3.2, spaceBetween = 20, variant }) {
    const classes = variant === 'relative' ? 'GradientMaskSwiperWrapper relative' : 'GradientMaskSwiperWrapper';
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);

    useEffect(() => {
        // DOM 요소가 mount된 뒤 Navigation 연결
        if (!swiperRef) return;

        swiperRef.current.params.navigation.prevEl = prevRef.current;
        swiperRef.current.params.navigation.nextEl = nextRef.current;

        swiperRef.current.navigation.init();
    }, []);

    return (
        <div className={classes}>
            <div ref={prevRef} className="swiper-button-prev">
                <IcoArrowLeft size="40" />
            </div>
            <Swiper
                modules={[Navigation]}
                className="GradientMaskSwiper"
                slidesPerView={slidesPerView}
                spaceBetween={spaceBetween}
                onSwiper={swiper => {
                    swiperRef.current = swiper;
                }}
            >
                {children}
            </Swiper>
            <div ref={nextRef} className="swiper-button-next">
                <IcoArrowRight size="40" />
            </div>
        </div>
    );
}
