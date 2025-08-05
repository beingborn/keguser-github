import { useRef } from 'react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

export default function PaginationSwiper({ children }) {
    const swiperRef = useRef(null);

    const handleMouseEnter = () => {
        if (swiperRef.current && swiperRef.current.autoplay) {
            swiperRef.current.autoplay.stop();
        }
    };
    const handleMouseLeave = () => {
        if (swiperRef.current && swiperRef.current.autoplay) {
            swiperRef.current.autoplay.start();
        }
    };

    return (
        <div className="PaginationSwiperWrapper">
            <Swiper
                className="PaginationSwiper"
                modules={[Pagination, Autoplay]}
                slidesPerView={1}
                pagination={{ clickable: true }}
                onSwiper={swiper => (swiperRef.current = swiper)}
                speed={1000}
                loop={true}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                // autoplay={{
                //     delay: 2000,
                //     disableOnInteraction: false,
                //     pauseOnMouseEnter: true,
                // }}
            >
                {children}
            </Swiper>
        </div>
    );
}
