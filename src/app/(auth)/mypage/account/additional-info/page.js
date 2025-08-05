'use client';

/*
    ID   :   MAI_001
    NAME :   나의 회원정보 - 부가정보 수정
    DATE :   2025. 07. 02
*/

import { useState } from 'react';
import { BottomActionButton, BottomActionGroup } from '@/app/components/Button/BottomActionGroup';
import { CheckboxGroup } from '@/app/components/Checkbox/Checkbox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import Survey from '@/app/components/Survey';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { BodyText } from '@/app/components/Typography/Typography';

export default function Page() {
    const [jobs, setJobs] = useState([]);
    const [conts, setConts] = useState([]);
    const [studyTypes, setStudyTypes] = useState([]);

    return (
        <section>
            <SectionTitle title="부가정보 수정" />
            <div style={{ marginBottom: '1.6rem' }}>
                <BodyText>
                    개인맞춤형 정보 제공을 위한 수집항목 입니다.
                    <br />
                    블러는 홍길동 님에게 딱 맞는 과정과 로드맵을 분석해드리고 있습니다.
                    <br />
                    아래 부가정보를 입력해주시면 분석하는데 도움이 됩니다.
                </BodyText>
            </div>
            <FlexInner size="sm" position="left">
                <Survey>
                    <Survey.Section question="01. 블러에 방문한 이유를 알려주세요." layoutType="single">
                        <CheckboxGroup label="블러 방문 이유" values={jobs} onChange={setJobs} type="single">
                            <Survey.ChipGroup>
                                <Survey.Chip value="student" full>
                                    첫 취업을 준비하고 있어요
                                </Survey.Chip>
                                <Survey.Chip value="1" full>
                                    직무를 바꿔 커리어를 전환하고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="2" full>
                                    지금보다 나은 곳으로 이직하고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="3" full>
                                    실무에 바로 쓸 수 있는 역량을 키우고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="4" full>
                                    실무에서 바로 쓸 수 있는 역량을 키우고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="5" full>
                                    입시준비나 전공공부에 도움받고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="6" full>
                                    커리어 방향이 막막하고 고민돼요
                                </Survey.Chip>
                                <Survey.Chip value="7" full>
                                    취미로 무언가를 배우고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="8" full>
                                    그냥 한 번 둘러보러 왔어요
                                </Survey.Chip>
                            </Survey.ChipGroup>
                        </CheckboxGroup>
                    </Survey.Section>
                    <Survey.Section question="02. 어떤 분야에 관심이 있나요?" option="(복수 선택 가능, 최대 3개)" layoutType="category">
                        <CheckboxGroup label="블러 관심사" values={conts} onChange={setConts} type="multi">
                            <Survey.ChipGroup label="AI/IT">
                                <Survey.Chip value="1">AI</Survey.Chip>
                                <Survey.Chip value="2">IT/프로그래밍</Survey.Chip>
                                <Survey.Chip value="3">게임</Survey.Chip>
                            </Survey.ChipGroup>
                            <Survey.ChipGroup label="창작&콘텐츠 제작">
                                <Survey.Chip value="4">디자인/드로잉</Survey.Chip>
                                <Survey.Chip value="5">영상/3D</Survey.Chip>
                                <Survey.Chip value="6">애니메이션</Survey.Chip>
                                <Survey.Chip value="7">웹툰/웹소설</Survey.Chip>
                                <Survey.Chip value="8">크리에이터</Survey.Chip>
                            </Survey.ChipGroup>
                            <Survey.ChipGroup label="경제">
                                <Survey.Chip value="9">창업/부업/재테크</Survey.Chip>
                            </Survey.ChipGroup>
                            <Survey.ChipGroup label="라이프스타일">
                                <Survey.Chip value="10">창업/부업/재테크</Survey.Chip>
                                <Survey.Chip value="11">요리</Survey.Chip>
                                <Survey.Chip value="12">라이프스타일</Survey.Chip>
                            </Survey.ChipGroup>
                            <Survey.ChipGroup label="기타">
                                <Survey.Chip value="13">커리어/비즈니스</Survey.Chip>
                                <Survey.Chip value="14">자격증</Survey.Chip>
                            </Survey.ChipGroup>
                        </CheckboxGroup>
                    </Survey.Section>
                    <Survey.Section question="03. 어떤 방식의 학습을 선호하시나요?" option="(복수 선택 가능)" layoutType="single">
                        <CheckboxGroup label="학습 선호도" values={studyTypes} onChange={setStudyTypes} type="multi">
                            <Survey.ChipGroup>
                                <Survey.Chip value="student" full>
                                    영상을 보면서 차근차근 학습하는 것을 좋아해요
                                </Survey.Chip>
                                <Survey.Chip value="1" full>
                                    실시간 Live를 통해 편안함과 현장감을 모두 잡고 싶어요
                                </Survey.Chip>
                                <Survey.Chip value="2" full>
                                    현장에서 직접 배우는게 더 집중이 잘 돼요
                                </Survey.Chip>
                                <Survey.Chip value="3" full>
                                    전문가의 코칭이나 피드백이 꼭 필요해요
                                </Survey.Chip>
                                <Survey.Chip value="4" full>
                                    온라인과 오프라인 학습이 균형있게 섞여있는 것이 좋아요
                                </Survey.Chip>
                            </Survey.ChipGroup>
                        </CheckboxGroup>
                    </Survey.Section>
                </Survey>
            </FlexInner>
            <BottomActionGroup justify="start">
                <BottomActionButton>저장</BottomActionButton>
            </BottomActionGroup>
        </section>
    );
}
