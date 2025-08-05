import { SwiperSlide } from 'swiper/react';
import { MainSectionTitle, MainSectionWrapper, WishListSwiper } from '@/app/(public)/main/components';
import Badge from '@/app/components/Badge/Badge';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import GradientMaskSwiper from '@/app/components/Swiper/GradientMaskSwiper';

const customclasses = [
    {
        label: '블렌디드',
        title: '기초부터 심화까지 한 번에 배우는 모션그래픽',
    },
    {
        label: '오프라인',
        title: '디자인 시스템을 위한 Figma 실전 활용',
    },
    {
        label: '온라인',
        title: 'UX 디자이너를 위한 마이크로인터랙션',
    },
    {
        label: '블렌디드',
        title: 'React 컴포넌트 설계와 리팩토링 실전',
    },
    {
        label: '오프라인',
        title: '상황별 포트폴리오 작성 전략',
    },
    {
        label: '블렌디드',
        title: 'Figma로 UI 템플릿 빠르게 만들기',
    },
    {
        label: '블렌디드',
        title: 'JavaScript 애니메이션 기초부터 응용까지',
    },
    {
        label: '블렌디드',
        title: '에이전시 실무자를 위한 디자인 협업 전략',
    },
];

function CustomClassSwiper() {
    return (
        <GradientMaskSwiper variant="relative">
            {customclasses.map((item, idx) => (
                <SwiperSlide key={idx}>
                    <BgCard radius>
                        <BgCard.Content>
                            <Badge label={item.label} />
                            <Card.Title title={item.title} />
                        </BgCard.Content>
                    </BgCard>
                </SwiperSlide>
            ))}
        </GradientMaskSwiper>
    );
}

export default function CustomClassSection() {
    return (
        <MainSectionWrapper>
            <FlexInner direction="col">
                <MainSectionTitle title="Just for You, 홍길동 님을 위한 맞춤형 클래스" align="center" />
                <CustomClassSwiper />
            </FlexInner>
        </MainSectionWrapper>
    );
}
