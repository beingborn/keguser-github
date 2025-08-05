'use client';

/*
    ID   :   UMJ_003
    NAME :   회원가입 3단계 (회원가입 양식)
    DATE :   2025. 06. 16
*/

import { useState } from 'react';
import styles from '@/app/(noAuth)/auth.module.css';
import AuthAlreadyLink from '@/app/(noAuth)/components/AuthAlreadyLink';
import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { EasyLogin } from '@/app/(noAuth)/components/EasyLogin';
import { IcoEyeOff, IcoEyeOn, IcoCircleClose } from '@/app/assets/icons';
import { BottomActionGroup, BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import { Button } from '@/app/components/Button/Button';
import { CheckboxGroup, Chip, Checkbox } from '@/app/components/Checkbox/Checkbox';
import Divider from '@/app/components/Divider/Divider';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormGroup, FormControl } from '@/app/components/Form/Form';
import SectionTitleGroup from '@/app/components/Title/SectionTitle';
import { Text } from '@/app/components/Typography/Typography';

export default function Page() {
    const [id, setId] = useState('');
    const [pw, setPw] = useState('');
    const [pwCheck, setPwCheck] = useState('');
    const [inputType, setInputType] = useState('password');
    const [inputType2, setInputType2] = useState('password');
    const [name, setName] = useState('');
    const [parent, setParent] = useState([]);
    const [phone, setPhone] = useState('');
    const [authNum, setAuthNum] = useState(2580);
    const [terms, setTerms] = useState([]);
    const [email, setEmail] = useState('');

    const handleInputType = () => {
        setInputType(inputType === 'password' ? 'text' : 'password');
    };

    const handleInputType2 = () => {
        setInputType2(inputType2 === 'password' ? 'text' : 'password');
    };

    return (
        <>
            <SectionTitleGroup title="회원가입" />
            <AuthInner>
                <form>
                    <FlexBox direction="col" gap={1.6}>
                        <FormGroup
                            label="아이디"
                            control={<FormControl type="text" value={id} onChange={setId} placeholder="아이디를 입력해 주세요." />}
                            actions={
                                <Button type="button" variant="secondary" fixedWidth>
                                    중복체크
                                </Button>
                            }
                        />
                        <FormGroup
                            label="비밀번호"
                            control={
                                <FormControl
                                    type={inputType}
                                    placeholder="비밀번호를 입력해 주세요."
                                    value={pw}
                                    onChange={setPw}
                                    actions={
                                        <>
                                            <button type="button" onClick={handleInputType}>
                                                {inputType === 'password' ? <IcoEyeOff size="20" /> : <IcoEyeOn size="20" />}
                                            </button>
                                        </>
                                    }
                                />
                            }
                        />
                        <FormGroup
                            label="비밀번호"
                            control={
                                <FormControl
                                    type={inputType2}
                                    placeholder="비밀번호를 다시 입력해 주세요."
                                    value={pwCheck}
                                    onChange={setPwCheck}
                                    actions={
                                        <>
                                            <button type="button" onClick={handleInputType2}>
                                                {inputType2 === 'password' ? <IcoEyeOff size="20" /> : <IcoEyeOn size="20" />}
                                            </button>
                                        </>
                                    }
                                />
                            }
                        />
                        <FormGroup
                            label="휴대폰 인증"
                            control={<FormControl type="tel" value={phone} onChange={setPhone} placeholder="휴대폰 번호를 입력해 주세요." />}
                            actions={
                                <Button type="button" variant="secondary" fixedWidth>
                                    인증번호 전송
                                </Button>
                            }
                        />
                        <FormGroup
                            control={
                                <FormControl
                                    type="number"
                                    value={authNum}
                                    onChange={setAuthNum}
                                    timer="03:00"
                                    actions={
                                        <button type="button">
                                            <IcoCircleClose size="20" />
                                        </button>
                                    }
                                />
                            }
                            actions={
                                <Button type="button" variant="secondary" fixedWidth>
                                    확인
                                </Button>
                            }
                        />
                        <FormGroup
                            control={<FormControl type="tel" value="01033333333" disabled />}
                            actions={
                                <Button type="button" variant="secondary" fixedWidth disabled>
                                    인증완료
                                </Button>
                            }
                        />
                        <FormGroup
                            control={<FormControl type="tel" value="01033333333" disabled />}
                            actions={
                                <Button type="button" variant="secondary" fixedWidth disabled>
                                    재전송
                                </Button>
                            }
                        />
                        <FormGroup
                            label="이름"
                            control={<FormControl type="text" value={name} onChange={setName} placeholder="이름을 입력해 주세요." />}
                        />
                        <FormGroup
                            label="이메일"
                            control={<FormControl type="email" value={email} onChange={setEmail} placeholder="이메일 주소를 입력해 주세요." />}
                            actions={
                                <Button type="button" variant="secondary" fixedWidth>
                                    중복체크
                                </Button>
                            }
                        />

                        <FormGroup
                            label="학부모이신가요?"
                            desc="학부모의 경우, 자녀학습현황을 확인할 수 있습니다."
                            control={
                                <CheckboxGroup values={parent} onChange={setParent} type="single">
                                    <Chip size="md" value="none">
                                        해당 없음
                                    </Chip>
                                    <Chip size="md" value="parent">
                                        학부모입니다.
                                    </Chip>
                                </CheckboxGroup>
                            }
                        />
                        <CheckboxGroup values={terms} direction="col" onChange={setTerms} className={styles.SignUpCheckForm}>
                            <Checkbox value="all">
                                <Text size="6">전체 약관 동의</Text>
                            </Checkbox>
                            <Checkbox value="1">
                                <Text weight="regular">(필수)블러 서비스 이용 약관 동의</Text>
                            </Checkbox>
                            <Checkbox value="2">
                                <Text weight="regular">(필수)개인정보 수집 및 이용 동의</Text>
                            </Checkbox>
                            <Checkbox value="3">
                                <Text weight="regular">(선택)마케팅 수신 동의</Text>
                            </Checkbox>
                        </CheckboxGroup>
                    </FlexBox>
                    <BottomActionGroup>
                        <BottomActionButton>가입하기</BottomActionButton>
                    </BottomActionGroup>
                </form>
            </AuthInner>
            <EasyLogin />
            <Divider direction="col" />
            <AuthAlreadyLink />
        </>
    );
}
