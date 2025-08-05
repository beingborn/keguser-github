'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Table } from '../components/Table/Table';
import { FormControl } from '@/app/components/Form/Form';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import styles from '@/app/page-management/page-management.module.css';

const columns = [
    { id: 'pageid', label: '화면ID', align: 'center' },
    { id: 'name', label: '화면명', align: 'left' },
    { id: 'path', label: 'URL', align: 'left' },
    { id: 'done', label: '완료 여부', align: 'center' },
    { id: 'description', label: '비고', align: 'left' },
];

const pageStatus = [
    {
        pageid: 'UMN-001',
        name: '공용 컴포넌트 리스트',
        path: <ManagementLink path="/ui" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UMN-001',
        name: '메인',
        path: <ManagementLink path="/" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UNT_001',
        name: '공지사항 목록',
        path: <ManagementLink path="/support/notice" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UNT_002',
        name: '공지사항 상세보기',
        path: <ManagementLink path="/support/notice/detail" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UFQ_001',
        name: 'FAQ',
        path: <ManagementLink path="/support/faq" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'USG_001',
        name: '고객의 소리 목록',
        path: <ManagementLink path="/support/voc" />,
        done: 'O',
        description: 'USG_002, USG_003 포함',
    },
    {
        pageid: 'UPT_001',
        name: '제휴문의 목록',
        path: <ManagementLink path="/support/partnership" />,
        done: 'O',
        description: 'UPT_002, UPT_003 포함',
    },
    {
        pageid: 'UTM_001',
        name: '이용약관',
        path: <ManagementLink path="/term" />,
        done: '',
        description: 'UTM_002, UTM_003, UTM_004 포함',
    },
    {
        pageid: 'ULG-001',
        name: '로그인',
        path: <ManagementLink path="/login" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UID_001',
        name: '로그인 > 아이디 찾기',
        path: <ManagementLink path="/idfind" />,
        done: 'O',
        description: 'UID_002 인증번호 전송폼 포함',
    },
    {
        pageid: 'UID_003',
        name: '로그인 > 아이디 찾기(아이디 찾기 결과)',
        path: <ManagementLink path="/idfind/result" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UPW_001',
        name: '로그인 > 비밀번호 찾기',
        path: <ManagementLink path="/pwfind" />,
        done: 'O',
        description: [<p key="1">UPW_002 인증번호 전송폼</p>, <p key="2">UPW_003 비밀번호 확인 전송폼 포함</p>],
    },
    {
        pageid: 'UMJ_001',
        name: '회원가입 메인',
        path: <ManagementLink path="/signup" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UMJ_002',
        name: '회원가입 메인(만 14세 미만 회원가입 선택했을 경우) > 법정대리인 동의 및 인증',
        path: <ManagementLink path="/signup/youth" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UMJ_003',
        name: '회원가입 메인 > 회원가입 양식',
        path: <ManagementLink path="/signup/form" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'UCI_001',
        name: '회원가입 기본 정보 > 맞춤정보(관심사) 등록(1번 질문)',
        path: <ManagementLink path="/signup/interest" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 알림',
        path: <ManagementLink path="/mypage/notifications" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의 학습 서비스 > 학습 Q&A',
        path: <ManagementLink path="/mypage/learning/qna" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의 학습 서비스 > 강의 메모',
        path: <ManagementLink path="/mypage/learning/memo" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의 학습 서비스 > 좋아요',
        path: <ManagementLink path="/mypage/learning/like" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의 학습 서비스 > 포인트',
        path: <ManagementLink path="/mypage/learning/point" />,
        done: 'O',
        description: '적립내역, 사용내역 탭 포함',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의회원정보 > 개인정보 수정',
        path: <ManagementLink path="/mypage/account/edit-profile" />,
        done: 'O',
        description: '강사 상세 페이지 > 새 소식 포함',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의회원정보 > 부가정보 수정',
        path: <ManagementLink path="/mypage/account/additional-info" />,
        done: 'O',
        description: '',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의회원정보 > 회원탈퇴',
        path: <ManagementLink path="/mypage/account/withdraw" />,
        done: 'O',
        description: '회원 탈퇴 안내 포함',
    },
    {
        pageid: '',
        name: '마이페이지 > 나의회원정보 > 회원탈퇴(정상 탈퇴)',
        path: <ManagementLink path="/mypage/account/withdraw/result" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'LCT_001',
        name: '상품목록페이지 > 카테고리별 상품 목록',
        path: <ManagementLink path="/class/list" />,
        done: '',
        description: '',
    },

    // 이벤트
    {
        pageid: 'EOL_001',
        name: '진행중인 이벤트 목록',
        path: <ManagementLink path="/event" />,
        done: 'O',
        description: 'EPL_001, ECL_001 포함',
    },
    {
        pageid: 'EOD_001',
        name: '진행중인 이벤트 상세 보기',
        path: <ManagementLink path="/event/detail" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'EPD_001',
        name: '당첨자 발표 상세 보기',
        path: <ManagementLink path="/event/winner-detail" />,
        done: 'O',
        description: '',
    },
    {
        pageid: 'EPD_001',
        name: '당첨자 발표 상세 보기',
        path: <ManagementLink path="/event/winner-detail" />,
        done: 'O',
        description: '',
    },

    // 기업 회원
    {
        pageid: '',
        name: '1:1 문의 목록',
        path: <ManagementLink path="/corporate_menu/personal_inquiry" />,
        done: 'O',
        description: '1:1 문의 문의하기, 1:1 문의 답변상세 포함',
    },
];

function ManagementLink({ path }) {
    return (
        <Link target="_blank" href={path} className={styles.ManagementLink}>
            {path}
        </Link>
    );
}

export default function Page() {
    const [searchTerm, setSearchTerm] = useState('');
    const doneLength = pageStatus.filter(page => page.done === 'O').length;
    const filteredPageStatus = pageStatus.filter(page => page.pageid.includes(searchTerm.toUpperCase()) || page.name.includes(searchTerm));

    return (
        <div className={styles.Management}>
            <div className={styles.ManagementHeader}>
                <SectionTitle title="KEG 사용자 페이지 관리" />
                <div className={styles.ManagementRight}>
                    <p>
                        페이지 : <b>{pageStatus.length}</b>
                    </p>
                    <p>
                        완료페이지 : <b>{doneLength}</b>
                    </p>
                    <div>
                        <FormControl size="sm" type="text" placeholder="페이지명, 화면명 입력" value={searchTerm} onChange={setSearchTerm} />
                    </div>
                </div>
            </div>
            <div className={styles.ManagementBody}>
                <Table
                    label="페이지 현황"
                    columns={columns}
                    data={filteredPageStatus}
                    colgroup={['11.2rem', 'auto', '30.2rem', '11.2rem', '30.2rem']}
                />
            </div>
        </div>
    );
}
