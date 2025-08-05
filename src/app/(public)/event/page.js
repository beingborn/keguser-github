'use client';

/*
    ID   :   EOL_001
    NAME :   진행중인 이벤트 목록
    DATE :   2025. 07. 28.
*/

import { Card } from '@/app/components/Card/Card';
import EmptyMessage from '@/app/components/EmptyMessage/EmptyMessage';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Row } from '@/app/components/Grid/Grid';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Tab } from '@/app/components/Tab/Tab';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <section>
            <FlexMainConts>
                <SectionTitle title="이벤트" />
                <Tab defaultValue="1">
                    <Tab.List variant="line">
                        <Tab.Button value="1">진행중인 이벤트</Tab.Button>
                        <Tab.Button value="2">당첨자 발표</Tab.Button>
                        <Tab.Button value="3">종료된 이벤트</Tab.Button>
                    </Tab.List>
                    <Tab.Panel value="1">
                        <Row columns={3} spacing={2} rowGap={3.2}>
                            {Array.from({ length: 20 }).map((_, idx) => (
                                <Card key={idx} path="/event/detail">
                                    <Card.Thumbnail src="/temp/event.jpg" responsive />
                                    <Card.Title title="신규 수강생들을 위한 블러 웰컴 선물" />
                                    <Card.Date date="2025.06.30~2025.07.30" />
                                </Card>
                            ))}
                        </Row>
                        {/* Case. 진행중인 이벤트가 없을 시 */}
                        <EmptyMessage title="이벤트" />
                        <Pagination />
                    </Tab.Panel>
                    <Tab.Panel value="2">
                        <Row columns={3} spacing={2} rowGap={3.2}>
                            {Array.from({ length: 20 }).map((_, idx) => (
                                <Card key={idx} path="/event/detail">
                                    <Card.Thumbnail src="/temp/event.jpg" responsive />
                                    <Card.Title title="신규 수강생들을 위한 당첨자 발표" />
                                    <Card.Date date="2025.06.30~2025.07.30" />
                                </Card>
                            ))}
                        </Row>
                        <Pagination />
                    </Tab.Panel>
                    <Tab.Panel value="3">
                        <Row columns={3} spacing={2} rowGap={3.2}>
                            {Array.from({ length: 20 }).map((_, idx) => (
                                <Card key={idx} path="/event/detail">
                                    <Card.Thumbnail src="/temp/event.jpg" responsive />
                                    <Card.Title title="종료된 이벤트" />
                                    <Card.Date date="2025.06.30~2025.07.30" />
                                </Card>
                            ))}
                        </Row>
                        <Pagination />
                    </Tab.Panel>
                </Tab>
            </FlexMainConts>
        </section>
    );
}
