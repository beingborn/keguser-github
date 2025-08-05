import { SwiperSlide } from 'swiper/react';
import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import Badge, { DdayBadge } from '@/app/components/Badge/Badge';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import GradientMaskSwiper from '@/app/components/Swiper/GradientMaskSwiper';

function ReservationSwiper() {
    return (
        <GradientMaskSwiper variant="relative" slidesPerView={3.2}>
            {Array.from({ length: 20 }).map((_, idx) => (
                <SwiperSlide key={idx}>
                    <BgCard radius>
                        <BgCard.Top>
                            <DdayBadge date="11.13" daysRemain={0} />
                        </BgCard.Top>
                        <BgCard.Content>
                            <Badge label="오프라인" position="static" />
                            <Card.Title title="Javascript 풀스택 로드맵 (+ 트위터 클론앱 만들기)" />
                        </BgCard.Content>
                    </BgCard>
                </SwiperSlide>
            ))}
        </GradientMaskSwiper>
    );
}

export default function ReservationSection() {
    return (
        <MainSectionWrapper>
            <FlexInner>
                <MainSectionTitle title="사전예약 한정 클래스" />
            </FlexInner>
            <ReservationSwiper />
        </MainSectionWrapper>
    );
}
