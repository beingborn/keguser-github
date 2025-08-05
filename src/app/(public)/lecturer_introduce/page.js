'use client';

/*
    ID   :   
    NAME :   강사 소개 페이지
    DATE :   2025. 08. 01
*/

import { useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import { Button } from '@/app/components/Button/Button';
import { Card } from '@/app/components/Card/Card';
import { CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { LikeButton } from '@/app/components/LikeButton/LikeButton';
import MoreButton from '@/app/components/MoreButton/MoreButton';
import ProductListFilter from '@/app/components/ProductListFilter/ProductListFilter';
import { SummaryHeader, SummaryCard, SummaryStats } from '@/app/components/SummaryStats';
import EdgeButtonSwiper from '@/app/components/Swiper/EdgeButtonSwiper';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { SectionSubTitle } from '@/app/components/Title/SectionTitle';
import LecturerProfile from '@/app/dialog/LecturerProfile';
import AsideLayout from '@/app/layouts/AsideLayout/AsideLayout';

export default function Page() {
    const [filterValues, setFilterValues] = useState(['online']);

    function LecturerStatus() {
        return (
            <SummaryCard>
                <SummaryHeader name="이정아" image={<img src="/temp/teacher.jpg" width="56" height="56" alt="강사 이정아님" />} />
                <SummaryStats
                    items={[
                        { label: '누적 수강생 수', value: '4,500' },
                        { label: '개설 강좌', value: '40' },
                        { label: '완강/진행중', value: '30/10' },
                        { label: '강의 평점', value: '4.5' },
                    ]}
                />
                <Button type="button" size="md">
                    좋아요
                </Button>
                <FlexBox justify="center">
                    <LecturerProfile trigger={<MoreButton label="강사 프로필" />} />
                </FlexBox>
            </SummaryCard>
        );
    }

    return (
        <AsideLayout aside={<LecturerStatus />}>
            <section>
                {/* 
                    이민혁 :: 2025.07.29 
                    스와이퍼 오류로 인해 Flex 컴포넌트 사용 불가.. 
                    원인 찾지 못해 임시 div 처리
                */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3.2rem',
                    }}
                >
                    <SectionTitle title="강의 목록" />
                    <ProductListFilter
                        left={
                            <CheckboxGroup values={filterValues} onChange={setFilterValues} type="single">
                                <Chip size="sm" variant="filter" value="online">
                                    최신 강좌
                                </Chip>
                                <Chip size="sm" variant="filter" value="offline">
                                    인기 강좌
                                </Chip>
                            </CheckboxGroup>
                        }
                    />
                    <article>
                        <SectionSubTitle title="클래스" />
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
                    </article>
                    <article>
                        <SectionSubTitle title="좋아요 강사" />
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
                    </article>
                </div>
            </section>
        </AsideLayout>
    );
}
