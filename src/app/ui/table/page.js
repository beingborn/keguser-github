'use client';

import { useState } from 'react';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormControl, FormSelect } from '@/app/components/Form/Form';
import { Table, TableHead, TableCell, TableRow, RowTable, TableInput } from '@/app/components/Table/Table';
import { InfoTable } from '@/app/components/Table/Table';
import styles from '@/app/ui/ui.module.css';

const columns = [
    { id: 'name', label: '이름', align: 'left' },
    { id: 'age', label: '나이', align: 'left' },
    { id: 'country', label: '지역', align: 'center' },
];

const data = [
    { name: '이민혁', age: 30, country: '왕십리' },
    { name: '이민수', age: 25, country: '마장동' },
    { name: '이민철', age: 35, country: '불광동' },
];

const noData = [];

export default function Page() {
    const [title, setTitle] = useState('');

    return (
        <>
            <style>
                {`
                    .temp-wrap {display: flex;  gap: 20px;}
                    .temp {max-width: 800px;}
                `}
            </style>

            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Table</h2>
                <div className="temp">
                    <FlexBox gap="2.4" align="center">
                        <Table label="테이블 설명" columns={columns} data={data} colgroup={['20%', '20%', 'auto']} />
                        <Table label="테이블 설명" columns={columns} data={data} colgroup={['20%', '20%', 'auto']} variant="dialog" />
                    </FlexBox>
                </div>
                <h2 className={styles.uiTitle}>Table No Data</h2>
                <div className="temp">
                    <FlexBox gap="2.4" align="center">
                        <Table label="테이블 설명" columns={columns} data={noData} colgroup={['20%', '20%', 'auto']} />
                        <Table label="테이블 설명" columns={columns} data={noData} colgroup={['20%', '20%', 'auto']} variant="dialog" />
                    </FlexBox>
                </div>
                <h2 className={styles.uiTitle}>RowTable</h2>

                <div className="temp">
                    <FlexBox gap="2.4" align="center">
                        <RowTable label="테이블 설명">
                            <TableRow required label="제목1" value="내용1" />
                            <TableRow label="제목2" value="내용2" />
                        </RowTable>
                        <h2 className={styles.uiTitle}>RowTable &gt; With Form</h2>
                        <RowTable label="테이블 설명">
                            <TableRow
                                label="제목1"
                                value={<FormControl type="text" value={title} onChange={setTitle} variant="table" placeholder="제목을 입력하세요." />}
                            />
                            <TableRow
                                label="제목2"
                                value={
                                    <FormSelect variant="table">
                                        <option value="">드롭다운</option>
                                        <option value="">드롭다운2</option>
                                        <option value="">드롭다운3</option>
                                        <option value="">드롭다운4</option>
                                    </FormSelect>
                                }
                            />
                        </RowTable>
                        <h2 className={styles.uiTitle}>RowTable &gt; Dialog</h2>
                        <RowTable label="테이블 설명" variant="dialog">
                            <TableRow label="제목1" value="내용1 입력하세요" />
                            <TableRow label="제목2" value="내용2 입력하세요" />
                            <TableRow label="제목3" value="내용3" />
                        </RowTable>
                        <h2 className={styles.uiTitle}>Bordered Table</h2>
                        <Table variant="bordered" label="테이블" columns={columns} data={data} colgroup={['23.33%', '23.33%', 'auto']} />
                        <h2 className={styles.uiTitle} style={{ width: '100%' }}>
                            Colored Table
                        </h2>
                        <p>Row Table : 기본 배경 색상 있음</p>/<p>Info Table : 정보성 테이블로써 약관등에 사용 (colored) 속성 추가 필요</p>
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
                    </FlexBox>
                </div>
            </div>
        </>
    );
}
