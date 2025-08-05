/*
    ID   :   UTM_001
    NAME :   이용약관
    DATE :   2025. 07. 28.
*/

import styles from '@/app/(public)/terms/terms.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { Tab } from '@/app/components/Tab/Tab';
import { InfoTable, TableRow, TableHead, TableCell } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function page() {
    return (
        <>
            <section>
                <FlexInner>
                    <FlexBox gap={4} direction="col" full>
                        <SectionTitle title="약관 및 정책" align="center" />
                        <Tab defaultValue="1">
                            <Tab.List variant="noRadiusBox">
                                <Tab.Button value="1">통합서비스 이용약관</Tab.Button>
                                <Tab.Button value="2">블러 이용약관</Tab.Button>
                                <Tab.Button value="3">개인정보 처리방침</Tab.Button>
                                <Tab.Button value="4">환불정책</Tab.Button>
                            </Tab.List>
                            <Tab.Panel value="1">
                                {/* 
                                    1. 들여쓰기 
                                    2. before Counter를 통해 지정 variant에 따라 가 > 나 > 다, 1, 2, 3, 특수문자 1,2,3 등 조항 출력하기
                                */}
                                <div className={styles.Term}>
                                    <h3>제 1장 총칙</h3>
                                    <section>
                                        <h4>제 1조 목적</h4>
                                        <p>
                                            회원 가입 약관은 서비스 제공자와 사용자 간의 권리, 의무 및 책임 사항을 규정하는 문서입니다. 일반적으로
                                            회원 가입 시 동의를 구하며, 서비스 이용범위, 개인 정보 처리 방침, 책임 제한들을 명시합니다.
                                        </p>
                                    </section>
                                    <section>
                                        <h4>제 2조 용어의 정의</h4>
                                        <p>본 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
                                        <ul className={styles.TermList}>
                                            <li>1. 본 약관은 서비스 화면에 게시하거나 기타의 방법으로 공지함으로써 효력이 발생합니다.</li>
                                            <li>
                                                2. 회사는 필요하다고 인정되는 경우 본 약관을 변경할 수 있으며, 변경된 약관은 전항과 같은 방법으로
                                                효력이 발생합니다. 
                                            </li>
                                            <li>
                                                3. 회원은 변경된 약관에 동의하지 않을 경우 회원 탈퇴를 할 수 있으며, 변경된 약관의 효력 발생일로부터
                                                7일 이후에도 거부 의사를 표시하지 않고 서비스를 계속 이용할 경우 변경된 약관에 동의한 것으로
                                                간주됩니다. 
                                            </li>
                                        </ul>
                                    </section>
                                    <section>
                                        <h4>제3조 (회원 가입 및 탈퇴)</h4>
                                        <ul className={styles.TermList}>
                                            <li>
                                                1.회원 가입은 서비스를 이용하고자 하는 자가 본 약관에 동의하고, 회사가 정한 가입 절차에 따라 가입
                                                신청을 완료함으로써 성립합니다.
                                                <ul>
                                                    <li>
                                                        가. 온라인 디지털 교육 콘텐츠: 클래스, 로드맵(과정 묶음), 연계 클래스 등 형태로 제공되는
                                                        온라인 동영상 교육 콘텐츠와 첨부파일, 게시글, 강의노트 등 다양한 형태의 비영상형 교육 콘텐츠
                                                    </li>
                                                    <li>
                                                        나. 온라인 디지털 교육 콘텐츠: 클래스, 로드맵(과정 묶음), 연계 클래스 등 형태로 제공되는
                                                        온라인 동영상 교육 콘텐츠와 첨부파일, 게시글, 강의노트 등 다양한 형태
                                                    </li>
                                                </ul>
                                            </li>
                                            <li>
                                                2. 회원은 언제든지 서비스 내에서 탈퇴를 요청할 수 있으며, 탈퇴 즉시 모든 서비스 이용 권한을
                                                상실합니다. 
                                            </li>
                                        </ul>
                                        <InfoTable colored label="임시 정보 테이블" colgroup={['20%', '20%', '20%', '20%', '20%']}>
                                            <thead>
                                                <tr>
                                                    <TableHead rowSpan={2}>수강 시작일</TableHead>
                                                    <TableHead colSpan={3}>수강 시작일</TableHead>
                                                    <TableHead rowSpan={2}>수강 시작일</TableHead>
                                                </tr>
                                                <tr>
                                                    <TableHead>수강 시작일 1-1</TableHead>
                                                    <TableHead>수강 시작일 1-2</TableHead>
                                                    <TableHead>수강 시작일 1-3</TableHead>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <TableCell>2025.04.25 14:25:10</TableCell>
                                                    <TableCell>2025.04.25 14:25:10</TableCell>
                                                    <TableCell>2025.04.25 14:25:10</TableCell>
                                                    <TableCell>2025.04.25 14:25:10</TableCell>
                                                    <TableCell>2025.04.25 14:25:10</TableCell>
                                                </tr>
                                            </tbody>
                                        </InfoTable>
                                    </section>
                                    <h3>제 2장 칙칙</h3>
                                    <ul className={styles.TermList}>
                                        <li>1. 본 약관은 서비스 화면에 게시하거나 기타의 방법으로 공지함으로써 효력이 발생합니다.</li>
                                        <li>
                                            2. 회사는 필요하다고 인정되는 경우 본 약관을 변경할 수 있으며, 변경된 약관은 전항과 같은 방법으로 효력이
                                            발생합니다. 
                                        </li>
                                        <li>
                                            3. 회원은 변경된 약관에 동의하지 않을 경우 회원 탈퇴를 할 수 있으며, 변경된 약관의 효력 발생일로부터 7일
                                            이후에도 거부 의사를 표시하지 않고 서비스를 계속 이용할 경우 변경된 약관에 동의한 것으로 간주됩니다. 
                                        </li>
                                    </ul>
                                </div>
                            </Tab.Panel>
                            <Tab.Panel value="2">일러스트</Tab.Panel>
                            <Tab.Panel value="3">드로잉</Tab.Panel>
                            <Tab.Panel value="4">패션 디자인</Tab.Panel>
                        </Tab>
                    </FlexBox>
                </FlexInner>
            </section>
        </>
    );
}
