'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { useState } from 'react';
import { MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import { Button } from '@/app/components/Button/Button';
import { CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import FlexBox from '@/app/components/FlexBox/FlexBox';

function RollingBanner() {
    return (
        <div className={main.RollingBannerWrapper}>
            <div className={main.RollingBanner}>
                <Image src="/images/main/rollingBanner.png" alt="강사 소개 롤링 배너" width={440} height={760} />
            </div>
            <div className={main.RollingBanner} aria-hidden>
                <Image src="/images/main/rollingBanner.png" alt="강사 소개" width={440} height={760} />
            </div>
        </div>
    );
}

export default function Hero() {
    const [survey, setSurvey] = useState([]);

    return (
        <MainSectionWrapper className={main.Hero}>
            <div className={clsx(main.HeroInner)}>
                <div className={clsx(main.HeroLeft)}>
                    <div className={clsx(main.HeroText)}>
                        <p>
                            <span className={clsx(main.HeroText, main.Accent)}>B</span>lend the Ways
                        </p>
                        <p>
                            <span className={clsx(main.HeroText, main.Accent)}>L</span>earn with purpose
                        </p>
                        <p>
                            <span className={clsx(main.HeroText, main.Accent)}>E</span>earn with surpose
                        </p>
                        <p>
                            <span className={clsx(main.HeroText, main.Accent)}>R</span>each new heights
                        </p>
                    </div>
                    <div className={main.HeroSurvey}>
                        <h3 className={main.HeroSurveyTitle}>01. 블러에 방문한 이유를 알려주세요.</h3>
                        <div className={main.HeroSurveyBox}>
                            <CheckboxGroup label="블러 맞춤형 정보" values={survey} type="multi" onChange={setSurvey}>
                                <FlexBox align="start" gap="0.4" direction="col" full>
                                    <Chip variant="survey" value="1" full>
                                        첫 취업을 준비하고 있어요
                                    </Chip>
                                    <Chip variant="survey" value="2">
                                        직무를 바꿔 커리어를 전환하고 싶어요
                                    </Chip>
                                    <Chip variant="survey" value="3">
                                        지금보다 나은 곳으로 이직하고 싶어요
                                    </Chip>
                                    <Chip variant="survey" value="4">
                                        실무에 바로 쓸 수 있는 역량을 키우고 싶어요
                                    </Chip>
                                    <Chip variant="survey" value="5">
                                        창업이나 프리랜서를 준비하고 있어요
                                    </Chip>
                                    <Chip variant="survey" value="6">
                                        커리어 방향이 막막하고 고민돼요
                                    </Chip>
                                    <Chip variant="survey" value="7">
                                        취미로 무언가를 배우고 싶어요
                                    </Chip>
                                    <Chip variant="survey" value="8">
                                        그냥 한 번 둘러보러 왔어요
                                    </Chip>
                                </FlexBox>
                            </CheckboxGroup>
                        </div>
                        <Button type="button" fixedWidth>
                            다음
                        </Button>
                    </div>
                </div>
                <div>
                    <RollingBanner />
                </div>
            </div>
        </MainSectionWrapper>
    );
}
