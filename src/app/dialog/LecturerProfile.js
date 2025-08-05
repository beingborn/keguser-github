/*
    ID   :   
    NAME :   강사 프로필
    DATE :   2025. 07. 81.
*/

import DialogBasic from '@/app/components/Dialog/Dialog';

export default function LecturerProfile({ trigger }) {
    return <DialogBasic title="OOO 강사 프로필" trigger={trigger} hiddenCancel></DialogBasic>;
}
