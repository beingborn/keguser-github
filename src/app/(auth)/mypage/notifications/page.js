/*
    ID   :   MNT_001
    NAME :   알림
    DATE :   2025. 07. 28.
*/

import styles from '@/app/(auth)/mypage/mypage.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { List } from '@/app/components/List/List';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { BodyText } from '@/app/components/Typography/Typography';
import { Text } from '@/app/components/Typography/Typography';

export default function page() {
    const noRead = 10;

    return (
        <>
            <section>
                <FlexMainConts inner={false}>
                    <SectionTitle title="알림" />
                    <div className={styles.Notifications}>
                        <BodyText>최근 30일동안 받은 알림을 확인할 수 있습니다.</BodyText>
                        <FlexBox className={styles.NotificationsHead} align="center" justify="between">
                            <Text variant="strong" color="txt-dark-pri">
                                읽지 않은 알림&nbsp;
                                <span>{noRead}개</span>
                            </Text>
                            <button type="button">모두 읽음 표시</button>
                        </FlexBox>
                        <div className={styles.NotificationsBody}>
                            <List>
                                <List.Item>
                                    <List.Title title="파이썬 기초 시작 결제 완료" path="#" />
                                    <List.Date isRecent />
                                </List.Item>
                                <List.Item>
                                    <List.Title title="파이썬 기초 Q&A 질문 등록" path="#" />
                                    <List.Date isRecent />
                                </List.Item>
                                <List.Item>
                                    <List.Title title="파이썬 중급 Q&A 답변 완료" path="#" />
                                    <List.Date isRecent />
                                </List.Item>
                                <List.Item>
                                    <List.Title title="파이썬 중급 Q&A 질문 등록" path="#" />
                                    <List.Date />
                                </List.Item>
                                <List.Item>
                                    <List.Title title="파이썬 기초 시작 취소 완료" path="#" />
                                    <List.Date />
                                </List.Item>
                                <List.Item>
                                    <List.Title title="디자인 기초 환불 요청 완료" path="#" />
                                    <List.Date />
                                </List.Item>
                            </List>
                        </div>
                        <List.MoreButton />
                    </div>
                </FlexMainConts>
            </section>
        </>
    );
}
