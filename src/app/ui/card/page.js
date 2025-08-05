'use client';

import Badge, { DdayBadge, RankBadge } from '@/app/components/Badge/Badge';
import { BgCard } from '@/app/components/Card/BgCard';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Row } from '@/app/components/Grid/Grid';
import { LikeButton } from '@/app/components/LikeButton/LikeButton';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Card</h2>
            <div>
                <Card>
                    <Card.Thumbnail src="/temp/bestloadmap.jpg" width="258" height="144">
                        <Badge label="블렌디드" position="top-right" offset="0.8" />
                        <Card.Like />
                    </Card.Thumbnail>
                    <Card.Category category="빅테크 > 프로그래밍" />
                    <Card.Title title="제목 입력하기" />
                    <Card.Price price="50000" />
                    <Card.Discount rate="20" />
                </Card>
            </div>
            <h2 className={styles.uiTitle}>Rank Card</h2>
            <div>
                <Card>
                    <Card.Thumbnail src="/temp/bestloadmap.jpg" width="400" height="240">
                        <RankBadge variant="accent" index="1" position="top-left" offset="0" />
                        <Card.Like />
                    </Card.Thumbnail>
                    <Card.Category category="빅테크 > 프로그래밍" />
                    <Card.Title title="제목 입력하기" />
                </Card>
            </div>
            <h2 className={styles.uiTitle}>Row Card</h2>
            <div>
                <Card direction="row">
                    <Card.Index index="1" />
                    <Card.Thumbnail src="/temp/bestclass.jpg" width="139" height="77" />
                    <FlexBox direction="col" align="start" gap="0.4">
                        <Badge variant="gray" position="static" label="블렌디드" />
                        <Card.Title title="기초부터 심화까지 한번에 배우는 모션그래픽" />
                    </FlexBox>
                </Card>
            </div>
            <h2 className={styles.uiTitle}>GradientCard</h2>
            <div style={{ display: 'flex', gap: '2rem', maxWidth: '400px' }}>
                <Row>
                    <BgCard radius>
                        <BgCard.Top>
                            <DdayBadge date="11.08" daysRemain={0} />
                        </BgCard.Top>
                        <BgCard.Content>
                            <Badge label="블렌디드" position="static" />
                            <Card.Title title="기초부터 심화까지 한 번에 배우는 모션그래픽입니다. 텍스트 테스트 텍스트 테스트 텍스트 테스트ㅇㅈㅂㅇㅂㅇㅂㅈㅂㅈㅇ" />
                        </BgCard.Content>
                    </BgCard>
                </Row>
            </div>
            <h2 className={styles.uiTitle}>GradientCard With Like Button</h2>
            <div style={{ display: 'flex', gap: '2rem', maxWidth: '400px' }}>
                <Row>
                    <BgCard radius>
                        <BgCard.Top>
                            <LikeButton />
                        </BgCard.Top>
                        <BgCard.Content>
                            <Card.Title title="기초부터 심화까지 한 번에 배우는 모션그래픽입니다. 텍스트 테스트 텍스트 테스트 텍스트 테스트ㅇㅈㅂㅇㅂㅇㅂㅈㅂㅈㅇ" />
                        </BgCard.Content>
                    </BgCard>
                </Row>
            </div>
            <h2 className={styles.uiTitle}>BgFillCard</h2>
            <div style={{ display: 'flex', gap: '2rem', maxWidth: '400px' }}>
                <Row>
                    <BgCard variant="fill" radius>
                        <BgCard.Content>
                            <Card.Category category="블렌디드" />
                            <Card.Title title="기초부터 심화까지" />
                        </BgCard.Content>
                    </BgCard>
                </Row>
            </div>
        </div>
    );
}
