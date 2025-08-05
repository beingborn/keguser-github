'use client';

/*
    ID   :   LCS_001
    NAME :   클래스 상품 목록
    DATE :   2025. 07. 11
*/

import { useState } from 'react';
import { Card } from '@/app/components/Card/Card';
import { CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import { DividerList } from '@/app/components/Divider/Divider';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { FormSelect } from '@/app/components/Form/Form';
import { Row } from '@/app/components/Grid/Grid';
import ProductListFilter from '@/app/components/ProductListFilter/ProductListFilter';
import { Tab } from '@/app/components/Tab/Tab';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

function ClassFilter({ values, onChange }) {
    return (
        <ProductListFilter
            left={
                <CheckboxGroup values={values} onChange={onChange} type="multi">
                    <Chip size="sm" variant="filter" value="online">
                        온라인
                    </Chip>
                    <Chip size="sm" variant="filter" value="offline">
                        오프라인
                    </Chip>
                    <Chip size="sm" variant="filter" value="onlineLive">
                        온라인 Live
                    </Chip>
                    <Chip size="sm" variant="filter" value="blended">
                        블렌디드
                    </Chip>
                    <Chip size="sm" variant="filter" value="class">
                        클래스
                    </Chip>
                    <Chip size="sm" variant="filter" value="loadmap">
                        로드맵
                    </Chip>
                    <Chip size="sm" variant="filter" value="무료">
                        무료
                    </Chip>
                </CheckboxGroup>
            }
            right={
                <FormSelect variant="filter">
                    <option value="">인기순</option>
                    <option value="">최신순</option>
                </FormSelect>
            }
        />
    );
}

export default function Page() {
    const [filterValues, setFilterValues] = useState([]);

    return (
        <section>
            <FlexInner>
                <SectionTitle title="디자인·CG" />
                <Tab defaultValue="1">
                    <Tab.List variant="line" noBottomBorder>
                        <Tab.Button value="1">전체</Tab.Button>
                        <Tab.Button value="2">일러스트</Tab.Button>
                        <Tab.Button value="3">드로잉</Tab.Button>
                        <Tab.Button value="4">패션 디자인</Tab.Button>
                        <Tab.Button value="5">UI/UX 디자인</Tab.Button>
                        <Tab.Button value="6">그래픽 디자인</Tab.Button>
                    </Tab.List>
                    <Tab.Panel value="1">
                        <ClassFilter values={filterValues} onChange={setFilterValues} />
                        <Row columns={3} spacing={2} rowGap={3.2}>
                            {Array.from({ length: 20 }).map((_, idx) => (
                                <Card key={idx}>
                                    <Card.Thumbnail src="/temp/class.jpg" responsive />
                                    <Card.Title title="Javascript 풀스택 로드맵 (+ 트위터 클론앱 만들기)" />
                                    <Card.LecturerName name="김철수" />
                                    <DividerList list={['온라인', '오은비']} />
                                </Card>
                            ))}
                        </Row>
                    </Tab.Panel>
                    <Tab.Panel value="2">일러스트</Tab.Panel>
                    <Tab.Panel value="3">드로잉</Tab.Panel>
                    <Tab.Panel value="4">패션 디자인</Tab.Panel>
                    <Tab.Panel value="5">UI/UX 디자인</Tab.Panel>
                    <Tab.Panel value="6">그래픽 디자인</Tab.Panel>
                </Tab>
            </FlexInner>
        </section>
    );
}
