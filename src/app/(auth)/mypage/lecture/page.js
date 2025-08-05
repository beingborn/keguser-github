/*
    ID   :   MLG_001
    NAME :   나의 강의 
    DATE :   2025. 07. 04.
*/

import { Tab } from '@/app/components/Tab/Tab';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <section>
            <SectionTitle title="나의 강의" />
            <Tab defaultValue="탭1">
                <Tab.List variant="line">
                    <Tab.Button value="탭1">수강 중</Tab.Button>
                    <Tab.Button value="탭2">수강 완료</Tab.Button>
                    <Tab.Button value="탭3">수강 예정</Tab.Button>
                </Tab.List>
                <Tab.Panel value="탭1">탭 1번 내용</Tab.Panel>
                <Tab.Panel value="탭2">탭 2번 내용</Tab.Panel>
                <Tab.Panel value="탭3">탭 3번 내용</Tab.Panel>
            </Tab>
        </section>
    );
}
