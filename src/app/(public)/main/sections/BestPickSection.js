import { SwiperSlide } from 'swiper/react';
import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import { RankBadge } from '@/app/components/Badge/Badge';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import GradientMaskSwiper from '@/app/components/Swiper/GradientMaskSwiper';
import { Tab } from '@/app/components/Tab/Tab';

const rankings = [
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 1,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 2,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 3,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 4,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 5,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 6,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 7,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 8,
        src: '/temp/teacher.jpg',
    },
    {
        title: '기초부터 심화까지 한번에 배우는 모션그래픽',
        index: 9,
        src: '/temp/bestpick.jpg',
    },
];

export function CategoryBestSwiper() {
    return (
        <GradientMaskSwiper>
            {rankings.map((item, index) => (
                <SwiperSlide key={index + 1}>
                    <BgCard src={item.src} radius hasRanking>
                        <BgCard.Top>
                            <RankBadge index={index + 1} variant={index + 1 === 1 ? 'accent' : undefined} offset={0} />
                        </BgCard.Top>
                        <BgCard.Content>
                            <Card.Title title={item.title} />
                        </BgCard.Content>
                    </BgCard>
                </SwiperSlide>
            ))}
        </GradientMaskSwiper>
    );
}

export default function BestPickSection() {
    return (
        <MainSectionWrapper>
            <div className={main.BestPick}>
                <FlexInner>
                    <FlexInner>
                        <MainSectionTitle title="디자인·CG Best Pick!" />
                    </FlexInner>
                </FlexInner>
                <Tab defaultValue="1">
                    <FlexInner>
                        <FlexInner>
                            <Tab.List position="center">
                                <Tab.Button value="1">디자인·CG</Tab.Button>
                                <Tab.Button value="2">코딩·IT</Tab.Button>
                                <Tab.Button value="3">게임·웹툰</Tab.Button>
                                <Tab.Button value="4">뷰티·미용</Tab.Button>
                                <Tab.Button value="5">쿠킹·베이킹</Tab.Button>
                                <Tab.Button value="6">승무원·취업</Tab.Button>
                                <Tab.Button value="7">라이프스타일</Tab.Button>
                                <Tab.Button value="8">라이프스타일</Tab.Button>
                                <Tab.Button value="9">게임·웹툰</Tab.Button>
                                <Tab.Button value="10">뷰티·미용</Tab.Button>
                                <Tab.Button value="11">쿠킹·베이킹</Tab.Button>
                                <Tab.Button value="12">승무원·취업</Tab.Button>
                                <Tab.Button value="13">어학</Tab.Button>
                            </Tab.List>
                        </FlexInner>
                    </FlexInner>
                    <Tab.Panel className={main.BestPickPanel} value="1">
                        <CategoryBestSwiper />
                    </Tab.Panel>
                    <Tab.Panel value="2">탭 2번 내용</Tab.Panel>
                    <Tab.Panel value="3">탭 3번 내용</Tab.Panel>
                    <Tab.Panel value="4">4</Tab.Panel>
                    <Tab.Panel value="4">5</Tab.Panel>
                    <Tab.Panel value="4">6</Tab.Panel>
                    <Tab.Panel value="4">6</Tab.Panel>
                </Tab>
            </div>
        </MainSectionWrapper>
    );
}
