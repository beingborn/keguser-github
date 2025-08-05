'use client';

import Image from 'next/image';
import { SwiperSlide } from 'swiper/react';
import Badge from '@/app/components/Badge/Badge';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { LikeButton } from '@/app/components/LikeButton/LikeButton';
import EdgeButtonSwiper from '@/app/components/Swiper/EdgeButtonSwiper';
import GradientMaskSwiper from '@/app/components/Swiper/GradientMaskSwiper';
import PaginationSwiper from '@/app/components/Swiper/PaginationSwiper';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>EdgeButtonSwiper</h2>
            <FlexInner>
                <EdgeButtonSwiper slidesPerView={4}>
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <SwiperSlide key={idx}>
                            <Card>
                                <Card.Thumbnail src="/temp/class.jpg" responsive>
                                    <LikeButton />
                                </Card.Thumbnail>
                                <Card.Category category="코딩.IT > 웹 앱 개발" />
                                <Card.Title title="쉽고 재밌게 배우는 모션그래픽 : 애프터이펙트1" />
                            </Card>
                        </SwiperSlide>
                    ))}
                </EdgeButtonSwiper>
            </FlexInner>
            <h2 className={styles.uiTitle}>PaginationSwiper</h2>
            <FlexInner>
                <PaginationSwiper>
                    {Array.from({ length: 3 }).map((_, idx) => {
                        return (
                            <SwiperSlide key={idx}>
                                <div
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '20rem',
                                    }}
                                >
                                    <Image src={`/images/main/banner_swiper_0${idx + 1}.jpg`} alt="배너" fill />
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </PaginationSwiper>
            </FlexInner>
            <h2 className={styles.uiTitle}>GradientMaskSwiper</h2>
            <GradientMaskSwiper variant="relative">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <SwiperSlide key={idx}>
                        <BgCard radius>
                            <BgCard.Content>
                                <Card.Title title="쉽고 재밌게 배우는 모션그래픽 : 애프터이펙트1" />
                            </BgCard.Content>
                        </BgCard>
                    </SwiperSlide>
                ))}
            </GradientMaskSwiper>
        </div>
    );
}
