'use client';

/*
    ID   :   MPO_001
    NAME :   포인트
    DATE :   2025. 07. 25.
*/

import { useState } from 'react';
import styles from '@/app/(auth)/mypage/mypage.module.css';
import { Button } from '@/app/components/Button/Button';
import { CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import { DateRange } from '@/app/components/DatePicker/DatePicker';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { InfoBox } from '@/app/components/InfoBox/InfoBox';
import { InfoItem, InfoList } from '@/app/components/InfoList/InfoList';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Tab } from '@/app/components/Tab/Tab';
import { Table } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

const columns = [
    { id: 'date', label: '적립일', align: 'center' },
    { id: 'type', label: '구분', align: 'center' },
    { id: 'detail', label: '적립 내역', align: 'left' },
    { id: 'point', label: '적립 포인트', align: 'right' },
];

const data = [
    {
        date: '2025.10.30',
        type: '이벤트',
        detail: '여름방학 시즌 참여 이벤트',
        point: '+200p',
    },
    {
        date: '2025.05.25',
        type: '구매',
        detail: '[클래스] 파이썬 기초 입문',
        point: '+155p',
    },
    {
        date: '2025.04.20',
        type: '구매',
        detail: '[로드맵] 파이썬 기초 입문',
        point: '+200p',
    },
    {
        date: '2025.03.18',
        type: '이벤트',
        detail: '직장인을 위한 이벤트',
        point: '+50p',
    },
    {
        date: '2025.03.16',
        type: '구매',
        detail: '[클래스] 디자인 초급 탈출',
        point: '+300p',
    },
];

export default function Page() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [filterValue, setFilterValue] = useState([]);

    function DateRangeSearch() {
        return (
            <div className={styles.DateRangeSearch}>
                <div className={styles.DateRangeSearchInner}>
                    <DateRange startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                    <CheckboxGroup label="적립 내역 날짜 설정" values={filterValue} onChange={setFilterValue} type="single">
                        <Chip size="sm" value="1">
                            7일
                        </Chip>
                        <Chip size="sm" value="2">
                            15일
                        </Chip>
                        <Chip size="sm" value="3">
                            이번달
                        </Chip>
                    </CheckboxGroup>
                    <Button type="button" size="sm">
                        검색
                    </Button>
                </div>
                <Button type="button" size="sm" variant="secondary" className={styles.DateRangeSearchButton}>
                    초기화
                </Button>
            </div>
        );
    }

    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="포인트" />
                <InfoBox>
                    <InfoBox.Item>
                        <InfoBox.Title title="보유 포인트" />
                        <InfoBox.Value value={900} />
                    </InfoBox.Item>
                    <InfoBox.Item>
                        <InfoBox.Title title="사용 포인트" />
                        <InfoBox.Value value={300} />
                    </InfoBox.Item>
                </InfoBox>
                <FlexBox align="end" justify="between">
                    <InfoList type="slash">
                        <InfoItem>포인트 유효기간은 2년입니다. 적립된 포인트를 유효기간 내 사용하지 않으면 자동 소멸됩니다.</InfoItem>
                        <InfoItem>이벤트로 지급된 포인트는 공지한 지급 유효기간의 적용을 받으며, 해당 기간 경과 후 소멸됩니다.</InfoItem>
                        <InfoItem>사용한 포인트에 대한 상품을 환불할 경우 포인트로 재 적립됩니다.</InfoItem>
                    </InfoList>
                    <Button type="button" variant="secondary" fixedWidth>
                        포인트 이용 안내
                    </Button>
                </FlexBox>
                <Tab defaultValue="라인1">
                    <Tab.List variant="line">
                        <Tab.Button value="라인1">적립 내역</Tab.Button>
                        <Tab.Button value="라인2">사용 내역</Tab.Button>
                    </Tab.List>
                    <Tab.Panel value="라인1">
                        <DateRangeSearch />
                        <Table label="적립 내역" columns={columns} data={data} colgroup={['11.2rem', '11.2rem', '30.2rem', '11.2rem']} />
                        <Pagination />
                    </Tab.Panel>
                    <Tab.Panel value="라인2">
                        <DateRangeSearch />
                        <Table label="사용 내역" columns={columns} data={data} colgroup={['11.2rem', '11.2rem', '30.2rem', '11.2rem']} />
                        <Pagination />
                    </Tab.Panel>
                </Tab>
            </FlexMainConts>
        </section>
    );
}
