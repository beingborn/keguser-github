'use client';

/*
    ID   :   MPI_001 ~ MPI_002
    NAME :   나의 회원정보 - 개인정보 수정
    DATE :   2025. 07. 02
*/

import { useState } from 'react';
import { EasyLogin, PasswordConfirm } from '@/app/(auth)/mypage/components';
import { IcoKakao, IcoNaver, IcoGoogle, IcoApple } from '@/app/assets/icons';
import { BottomActionButton, BottomActionGroup } from '@/app/components/Button/BottomActionGroup';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Radiobox, RadioboxGroup } from '@/app/components/Radiobox/Radiobox';
import { TableRow, RowTable, TableInput, TableButton, CellGroup } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { Text } from '@/app/components/Typography/Typography';

function SocialAccountItem({ icon, name }) {
    return (
        <FlexBox align="center" gap={1.2}>
            <FlexBox align="center" gap={0.8}>
                {icon}
                {name && <span>{name}</span>}
            </FlexBox>
            <TableButton type="button" variant={name ? 'secondary' : 'primary'}>
                {name ? '연결 해제' : '연결하기'}
            </TableButton>
        </FlexBox>
    );
}

export default function Page() {
    const [email, setEmail] = useState('yes');
    const [msg, setMsg] = useState('yes');

    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="개인정보 수정" />
                <PasswordConfirm />
                <EasyLogin />
                {/* 확인 완료 시 */}
                <RowTable label="개인정보 수정 정보 입력">
                    <TableRow label="아이디" value="Hongil88" />
                    <TableRow label="비밀번호">
                        <TableInput placeholder="기존 비밀번호 입력" />
                    </TableRow>
                    <TableRow label="새 비밀번호">
                        <TableInput placeholder="새 비밀번호 입력" />
                    </TableRow>
                    <TableRow label="새 비밀번호 확인">
                        <TableInput placeholder="새 비밀번호 한번 더 입력" />
                    </TableRow>
                    <TableRow label="새 비밀번호 확인" value="홍길동" />
                    <TableRow label="휴대폰 번호">
                        <CellGroup>
                            010-3333-3333 <TableButton type="button">휴대폰 번호 변경</TableButton>
                        </CellGroup>
                    </TableRow>
                    <TableRow label="이메일 주소">
                        <TableInput placeholder="HONG@gmail.com" />
                    </TableRow>
                    <TableRow label="학부모 여부" value="학부모" />
                    <TableRow label="SNS">
                        <CellGroup direction="col">
                            <SocialAccountItem name="홍길동" icon={<IcoKakao />} />
                            <SocialAccountItem icon={<IcoNaver />} />
                            <SocialAccountItem icon={<IcoGoogle />} />
                            <SocialAccountItem icon={<IcoApple />} />
                        </CellGroup>
                    </TableRow>
                    <TableRow
                        label="마케팅 수신 동의 선택"
                        labelAction={
                            <TableButton type="button" variant="secondary">
                                약관 보기
                            </TableButton>
                        }
                    >
                        <CellGroup direction="col">
                            <Text weight="regular">이메일 수신</Text>
                            <RadioboxGroup direction="row" values={email} onChange={setEmail} label="이메일 수신 선택">
                                <Radiobox value="yes">동의</Radiobox>
                                <Radiobox value="no">미동의</Radiobox>
                            </RadioboxGroup>
                        </CellGroup>
                        <CellGroup direction="col">
                            <Text weight="regular">문자 수신</Text>
                            <RadioboxGroup direction="row" values={msg} onChange={setMsg} label="문자 수신">
                                <Radiobox value="yes">동의</Radiobox>
                                <Radiobox value="no">미동의</Radiobox>
                            </RadioboxGroup>
                        </CellGroup>
                    </TableRow>
                </RowTable>
                <BottomActionGroup>
                    <BottomActionButton variant="secondary">취소</BottomActionButton>
                    <BottomActionButton>저장</BottomActionButton>
                </BottomActionGroup>
            </FlexMainConts>
        </section>
    );
}
