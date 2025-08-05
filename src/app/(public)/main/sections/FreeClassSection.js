import { SwiperSlide } from 'swiper/react';
import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import Badge from '@/app/components/Badge/Badge';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import GradientMaskSwiper from '@/app/components/Swiper/GradientMaskSwiper';

function FreeClassSwiper() {
    return (
        <GradientMaskSwiper variant="relative" slidesPerView={2.5}>
            <SwiperSlide>
                <Card>
                    <Card.Thumbnail src="/temp/free.jpg" responsive>
                        <Badge label="무료" variant="free" offset="1" />
                    </Card.Thumbnail>
                    <Card.Category category="블렌디드" />
                    <Card.Title title="블러가 설계한 AX 교육 로드맵" />
                </Card>
            </SwiperSlide>
            <SwiperSlide>
                <Card>
                    <Card.Thumbnail src="/temp/free.jpg" responsive>
                        <Badge label="무료" variant="free" offset="1" />
                    </Card.Thumbnail>
                    <Card.Category category="블렌디드" />
                    <Card.Title title="블러가 설계한 AX 교육 로드맵" />
                </Card>
            </SwiperSlide>
            <SwiperSlide>
                <Card>
                    <Card.Thumbnail src="/temp/free.jpg" responsive>
                        <Badge label="무료" variant="free" offset="1" />
                    </Card.Thumbnail>
                    <Card.Category category="블렌디드" />
                    <Card.Title title="블러가 설계한 AX 교육 로드맵" />
                </Card>
            </SwiperSlide>
        </GradientMaskSwiper>
    );
}

export default function FreeClassSection() {
    return (
        <MainSectionWrapper>
            <FlexInner>
                <MainSectionTitle title="지금 안들으면, 진짜 손해 무료 클래스" />
            </FlexInner>
            <FreeClassSwiper />
        </MainSectionWrapper>
    );
}
