/*
    ID   :   UPT_003
    NAME :   제휴문의 문의보기 (답변보기)
    DATE :   2025. 07. 29.
*/

import DialogBasic from '@/app/components/Dialog/Dialog';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FileUpload } from '@/app/components/Form/FileUpload';
import { InfoItem, InfoList } from '@/app/components/InfoList/InfoList';
import { TableRow, RowTable } from '@/app/components/Table/Table';

export default function PartnershipView({ trigger }) {
    const answer = (
        <div>
            <p>안녕하세요.</p>
            <p>블러서비스지원팀입니다.</p>
            <p>답변입니다.</p>
            <p>블러서비스지원팀입니다.</p>
            <p>안녕하세요.</p>
        </div>
    );

    const attachFile = (
        <FlexBox direction="col" gap={2}>
            <FileUpload test="회사소개서.jpg" />
            <InfoList type="slash" variant="dialog">
                <InfoItem>첨부파일 등록 시 주민등록번호, 운전면허번호, 계좌번호 등 개인정보를 포함한 파일을 업로드 하시면 안됩니다.</InfoItem>
                <InfoItem>첨부 가능한 파일은 이미지파일(jpg.gif), zip, hwp이며 5Mb 이상은 업로드 할 수 없습니다.</InfoItem>
            </InfoList>
        </FlexBox>
    );

    return (
        <div>
            <DialogBasic title="의견 남기기" trigger={trigger} hiddenCancel>
                <RowTable label="테이블 설명" variant="dialog">
                    <TableRow label="문의유형" value="단체/제휴/기업문의" />
                    <TableRow label="제목" value="제휴문의드립니다." />
                    <TableRow label="문의내용" value="제휴문의드립니다" />
                    <TableRow label="첨부파일" value={attachFile} />
                    <TableRow label="답변" value={answer} />
                </RowTable>
            </DialogBasic>
        </div>
    );
}
