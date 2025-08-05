'use client';

import { useState } from 'react';
import { IcoUser, IcoCircleClose } from '@/app/assets/icons';
import { Button } from '@/app/components/Button/Button';
import { Checkbox, CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormGroup, FormControl, FormSelect } from '@/app/components/Form/Form';
import { Radiobox, RadioboxGroup } from '@/app/components/Radiobox/Radiobox';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    const [fruits, setFruits] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [contents, setContents] = useState([]);
    const [auths, setAuths] = useState([]);
    const [age, setAge] = useState('under');

    // Test Data
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('Disabled');
    const [d, setD] = useState('Readonly');
    const [e, setE] = useState('');
    const [f, setF] = useState('');

    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Input</h2>
                <FlexBox direction="col" gap="2.4" align="start">
                    <FormControl value={b} onChange={setB} placeholder="응응스크르" />
                </FlexBox>
                <h2 className={styles.uiTitle}>Select</h2>
                <FlexBox direction="col" gap="2.4" align="start">
                    <FormGroup
                        label="size"
                        control={
                            <FormSelect size="sm">
                                <option value="">1</option>
                                <option value="">2</option>
                                <option value="">3</option>
                                <option value="">4</option>
                            </FormSelect>
                        }
                    />
                    <FormGroup
                        label="With unit"
                        control={
                            <FormSelect size="sm" unit="월">
                                <option value="">1</option>
                                <option value="">2</option>
                                <option value="">3</option>
                                <option value="">4</option>
                            </FormSelect>
                        }
                    />
                </FlexBox>
                <h2 className={styles.uiTitle}>Select &gt; White + in Table</h2>
                <FlexBox>
                    <FormSelect size="sm" unit="월" variant="table" theme="white">
                        <option value="">1</option>
                        <option value="">2</option>
                        <option value="">3</option>
                        <option value="">4</option>
                    </FormSelect>
                </FlexBox>

                <h2 className={styles.uiTitle}>Select &gt; Filter</h2>
                <FlexBox>
                    <FormSelect variant="filter">
                        <option value="">Test1</option>
                        <option value="">Test2</option>
                        <option value="">Test3</option>
                    </FormSelect>
                </FlexBox>

                <h2 className={styles.uiTitle}>Disabled</h2>
                <FlexBox direction="col" gap="2.4">
                    <FormControl value={c} onChange={setC} disabled />
                    <FormControl value={d} onChange={setD} readOnly />
                </FlexBox>
                <h2 className={styles.uiTitle}>Form Group</h2>
                <FlexBox direction="col" gap="2.4" align="start">
                    <FormControl
                        type="id"
                        placeholder="OO을 입력해 주세요."
                        value={e}
                        onChange={setE}
                        label={<IcoUser size="20" />}
                        actions={
                            <button type="button">
                                <IcoCircleClose size="20" />
                            </button>
                        }
                    />
                    <FormGroup
                        label="Default"
                        control={<FormControl type="text" withWrapper value={f} onChange={setF} placeholder="OO을 입력해 주세요." />}
                    />
                    <FormGroup
                        label="With Button"
                        control={
                            <FormControl
                                type="number"
                                placeholder="OO을 입력해 주세요."
                                actions={
                                    <button type="button">
                                        <IcoCircleClose size="20" />
                                    </button>
                                }
                            />
                        }
                        actions={
                            <Button type="button" variant="secondary">
                                재전송
                            </Button>
                        }
                    />
                    <FormGroup
                        label="Error State"
                        control={<FormControl type="text" placeholder="OO을 입력해 주세요." state="error" errorMessage="OO이 틀립니다." />}
                    />
                </FlexBox>

                <h2 className={styles.uiTitle}>Checkbox</h2>
                <FlexBox>
                    <CheckboxGroup label="좋아하는 과일" values={fruits} type="single" onChange={setFruits}>
                        <FlexBox align="center" gap="1.2">
                            <Checkbox value="apple">첫 취업을 준비하고 있어요</Checkbox>
                            <Checkbox value="banana">바나나</Checkbox>
                            <Checkbox value="kiwi">키위</Checkbox>
                        </FlexBox>
                    </CheckboxGroup>
                </FlexBox>
                <h2 className={styles.uiTitle}>옵션 스타일</h2>
                <FlexBox>
                    <div style={{ width: '100%', maxWidth: '574px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <CheckboxGroup label="관심 직무" values={contents} type="multi" onChange={setContents}>
                            <Chip size="sm" value="develop">
                                개발
                            </Chip>
                            <Chip size="sm" value="ux">
                                UX
                            </Chip>
                            <Chip size="sm" value="free">
                                프리랜서
                            </Chip>
                        </CheckboxGroup>
                        <CheckboxGroup label="관심 직무" values={jobs} type="single" onChange={setJobs}>
                            <Chip size="md" value="student">
                                학생
                            </Chip>
                            <Chip size="md" value="designer">
                                디자이너
                            </Chip>
                        </CheckboxGroup>
                        <CheckboxGroup label="관심 직무" values={auths} type="single" onChange={setAuths}>
                            <Chip size="lg" value="student">
                                <p style={{ textAlign: 'center' }}>
                                    보호자 <br />
                                    휴대폰 본인 인증
                                </p>
                            </Chip>
                            <Chip size="lg" value="designer">
                                <p style={{ textAlign: 'center' }}>
                                    보호자 <br />
                                    I-PIN(아이핀)본인 인증
                                </p>
                            </Chip>
                        </CheckboxGroup>
                    </div>
                </FlexBox>
                <h2 className={styles.uiTitle}>Radiobox</h2>
                <FlexBox>
                    <RadioboxGroup label="14세 미만 체크" values={age} onChange={setAge}>
                        <Radiobox value="under">14세 미만</Radiobox>
                        <Radiobox value="over">14세 이상</Radiobox>
                    </RadioboxGroup>
                </FlexBox>
            </div>
        </>
    );
}
