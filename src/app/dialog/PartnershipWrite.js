/*
    ID   :   UPT_002
    NAME :   제휴문의 문의하기(글쓰기)
    DATE :   2025. 07. 29.
*/

import DialogBasic from '@/app/components/Dialog/Dialog';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FileUpload } from '@/app/components/Form/FileUpload';
import { FormControl, FormSelect } from '@/app/components/Form/Form';
import { InfoItem, InfoList } from '@/app/components/InfoList/InfoList';
import { TableRow, RowTable, TableCell } from '@/app/components/Table/Table';

export default function PartnershipWrite({ trigger }) {
    const attachFile = (
        <FlexBox direction="col" gap={2}>
            <FileUpload id="voc-write" />
            <InfoList type="slash" variant="dialog">
                <InfoItem>첨부파일 등록 시 주민등록번호, 운전면허번호, 계좌번호 등 개인정보를 포함한 파일을 업로드 하시면 안됩니다.</InfoItem>
                <InfoItem>첨부 가능한 파일은 이미지파일(jpg.gif), zip, hwp이며 5Mb 이상은 업로드 할 수 없습니다.</InfoItem>
            </InfoList>
        </FlexBox>
    );

    return (
        <div>
            <DialogBasic title="의견 남기기" trigger={trigger}>
                <RowTable label="테이블 설명" variant="dialog">
                    <TableRow
                        label="문의유형"
                        required
                        value={
                            <FormSelect variant="table" theme="white">
                                <option value="">선택</option>
                                <option value="">단체/제휴/기업문의</option>
                                <option value="">콘텐츠 제휴</option>
                                <option value="">기타</option>
                            </FormSelect>
                        }
                    />
                    <TableRow label="제목" required value={<FormControl type="text" variant="table" />} />
                    <TableRow label="문의내용" required value={<textarea></textarea>} />
                    <TableRow label="첨부파일" value={attachFile} />
                </RowTable>
            </DialogBasic>
        </div>
    );
}
