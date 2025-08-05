'use client';

/*
    ID   :   MMO_001
    NAME :   강의 메모
    DATE :   2025. 07. 25.
*/

import { AccordionWrapper, Accordion, AccordionPanel, AccordionHeader } from '@/app/components/Accordion/Accordion';
import { AccordionProvider } from '@/app/components/Accordion/AccordionContext';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { FormSelect } from '@/app/components/Form/Form';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="강의 메모" />
                <FlexBox align="center" gap={1.6}>
                    <FormSelect size="sm" defaultValue="ex">
                        <option value="ex" disabled>
                            강의 전체
                        </option>
                        <option value="">클래스</option>
                        <option value="">로드맵</option>
                    </FormSelect>
                    <FormSelect size="sm" grow defaultValue="ex">
                        <option value="ex" disabled>
                            강의명 전체
                        </option>
                        <option value="ex">쉽고 재밌게 배우는 모션 그래픽</option>
                        <option value="">한 입에 먹어버리는 타입스크립트</option>
                    </FormSelect>
                </FlexBox>
                <AccordionProvider variant="default">
                    <AccordionWrapper>
                        <Accordion>
                            <AccordionHeader title="[클래스] 포토샵 기초 배우기" />
                            <AccordionPanel>안녕하세요</AccordionPanel>
                        </Accordion>
                        <Accordion>
                            <AccordionHeader title="[클래스] 포토샵 기초 배우기" />
                            <AccordionPanel>안녕하세요</AccordionPanel>
                        </Accordion>
                        <Accordion>
                            <AccordionHeader title="[클래스] 디자이너 입문 과정" />
                            <AccordionPanel>안녕하세요</AccordionPanel>
                        </Accordion>
                    </AccordionWrapper>
                </AccordionProvider>
            </FlexMainConts>
        </section>
    );
}
