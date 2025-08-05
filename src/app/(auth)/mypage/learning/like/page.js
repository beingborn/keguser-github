'use client';

/*
    ID   :   MPK_001
    NAME :   좋아요
    DATE :   2025. 07. 25.
*/

import { SwiperSlide } from 'swiper/react';
import styles from '@/app/(auth)/mypage/mypage.module.css';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import { LikeButton } from '@/app/components/LikeButton/LikeButton';
import EdgeButtonSwiper from '@/app/components/Swiper/EdgeButtonSwiper';
import { SectionTitle, SectionSubTitle } from '@/app/components/Title/SectionTitle';
import { Text } from '@/app/components/Typography/Typography';

function LecturerCard({ category, name, news, qna, newLecture }) {
    return (
        <BgCard variant="fill" page="like" radius>
            <BgCard.Top>
                <LikeButton />
            </BgCard.Top>
            <BgCard.Content>
                <Card.Category category={category} />
                <Card.LecturerName name={name + '강사'} />
                <div className={styles.LecturerCardNewInfo}>
                    <div>
                        <Text>{news}</Text>
                        <Text weight="regular" color="txt-dark-sec">
                            새소식
                        </Text>
                    </div>
                    <div>
                        <Text>{qna}</Text>
                        <Text weight="regular" color="txt-dark-sec">
                            Q&A
                        </Text>
                    </div>
                    <div>
                        <Text>{newLecture}</Text>
                        <Text weight="regular" color="txt-dark-sec">
                            신규 강의
                        </Text>
                    </div>
                </div>
            </BgCard.Content>
        </BgCard>
    );
}

export default function page() {
    return (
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
                <SectionTitle title="좋아요" />
                <article>
                    <SectionSubTitle title="좋아요 강의" />
                    <EdgeButtonSwiper slidesPerView={4}>
                        {Array.from({ length: 8 }).map((_, idx) => (
                            <SwiperSlide key={idx}>
                                <Card>
                                    <Card.Thumbnail src="/temp/class.jpg" responsive>
                                        <LikeButton />
                                    </Card.Thumbnail>
                                    <Card.Category category="디자인·CG" subCategory="입문" />
                                    <Card.Title title="쉽고 재밌게 배우는 모션그래픽 : 애프터이펙트1" />
                                    <Card.LecturerName name="신진솔" />
                                </Card>
                            </SwiperSlide>
                        ))}
                    </EdgeButtonSwiper>
                </article>
                <article>
                    <SectionSubTitle title="좋아요 강사" />
                    <EdgeButtonSwiper>
                        {Array.from({ length: 20 }).map((_, idx) => (
                            <SwiperSlide key={idx}>
                                <LecturerCard category="디자인·CG" name="홍길동" news={12} qna={1} newLecture={3} />
                            </SwiperSlide>
                        ))}
                    </EdgeButtonSwiper>
                </article>
            </div>
        </section>
    );
}
