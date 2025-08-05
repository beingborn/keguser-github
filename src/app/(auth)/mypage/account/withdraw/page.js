'use client';

/*
    ID   :   MWR_001
    NAME :   나의 회원정보 - 회원탈퇴 (탈퇴 사유 선택, 탈퇴 유의 안내)
    DATE :   2025. 07. 03
*/

import { EasyLogin, PasswordConfirm } from '@/app/(auth)/mypage/components';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { FormSelect, FormGroup } from '@/app/components/Form/Form';
import { InfoList, InfoItem } from '@/app/components/InfoList/InfoList';
import { SectionTitle, SectionSubTitle } from '@/app/components/Title/SectionTitle';
import { BodyText } from '@/app/components/Typography/Typography';

export default function page() {
    return (
        <section>
            <FlexMainConts>
                <SectionTitle title="회원 탈퇴" />
                <PasswordConfirm />
                <EasyLogin />
                {/* 비밀번호 확인 완료시 */}
                <BodyText>
                    회원탈퇴를 하면 블러와 사용 중인 서비스(블러 홈페이지 및 관련 학습 서비스)의 회원약관 및 개인정보제공·활용에 관한 동의가 모두
                    철회되며, 모든 회원 서비스 및 웹사이트로부터 탈퇴 되어요.회원 탈퇴를 진행하기 전, 아래 안내사항을 확인해주세요.
                </BodyText>
                <article>
                    <SectionSubTitle title="안내사항" />
                    <InfoList type="bullet" gap={0}>
                        <InfoItem>회원탈퇴를 하면 가입 시 입력한 개인정보는 모두 삭제되며, 삭제된 데이터는 복구되지 않습니다.</InfoItem>
                        <InfoItem>내가 작성한 게시글, 수강평 등과 진행한 설문은 삭제되지 않고 유지됩니다.</InfoItem>
                        <InfoItem>삭제를 원하는 항목이 있는 경우, 탈퇴 전 반드시 삭제하시길 바랍니다.</InfoItem>
                        <InfoItem>탈퇴가 완료된 후에는 회원정보가 삭제되기 때문에 본인 여부를 확인할 수 없습니다.</InfoItem>
                        <InfoItem>게시글을 임의로 삭제해드릴 수 없으니 이 점을 반드시 유의해주시길 바랍니다.</InfoItem>
                    </InfoList>
                </article>
                <article>
                    <SectionSubTitle title="탈퇴사유" />
                    <FormGroup
                        variant="info"
                        emphasis
                        label="블러를 탈퇴하는 사유를 알려주시면 보다 좋은 서비스 제공을 위해 노력하겠습니다."
                        control={
                            <FormSelect defaultValue="ex" wrapSize="fixedWidth">
                                <option value="ex">탈퇴 사유 선택</option>
                                <option value="1">원하는 학습 콘텐츠가 없음</option>
                                <option value="2">학습 콘텐츠 품질 불만족</option>
                                <option value="3">서비스 이용 불편</option>
                                <option value="4">자주 사용하지 않음</option>
                                <option value="5">기타</option>
                            </FormSelect>
                        }
                    />
                </article>
                <FlexBox justify="center" gap={1.2}>
                    <Button variant="secondary" fixedWidth type="button" size="lg">
                        취소
                    </Button>
                    <Button type="button" fixedWidth size="lg">
                        탈퇴
                    </Button>
                </FlexBox>
            </FlexMainConts>
        </section>
    );
}
