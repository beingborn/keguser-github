'use client';

/*
    ID   :   UFQ_001
    NAME :   FAQ
    DATE :   2025. 07. 29.
*/

import FaqAnswer from '@/app/(public)/support/faq/components/FaqAnswer';
import { AccordionWrapper, Accordion, AccordionPanel, AccordionHeader } from '@/app/components/Accordion/Accordion';
import { AccordionProvider } from '@/app/components/Accordion/AccordionContext';
import BoardFilter from '@/app/components/BoardFilter';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Tab } from '@/app/components/Tab/Tab';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="FAQ" />
                <BoardFilter>
                    <BoardFilter.Input placeholder="도움말을 검색해 보세요." grow />
                </BoardFilter>
                <Tab defaultValue="1">
                    <Tab.List variant="noRadiusBox" itemCount={5}>
                        <Tab.Button value="1">회원정보</Tab.Button>
                        <Tab.Button value="2">사이트이용</Tab.Button>
                        <Tab.Button value="3">강좌 수강</Tab.Button>
                        <Tab.Button value="4">결제</Tab.Button>
                        <Tab.Button value="5">환불</Tab.Button>
                        <Tab.Button value="6">오류문의</Tab.Button>
                        <Tab.Button value="7">평생교육바우처</Tab.Button>
                        <Tab.Button value="8">교재/강의</Tab.Button>
                        <Tab.Button value="9">학습플레이어</Tab.Button>
                        <Tab.Button value="10">모바일/기타</Tab.Button>
                    </Tab.List>
                    <Tab.Panel value="1">
                        <AccordionProvider variant="faq">
                            <AccordionWrapper gap={1.6}>
                                <Accordion>
                                    <AccordionHeader title="Q. 회원가입 중인데 인증번호가 오지 않습니다." />
                                    <AccordionPanel>
                                        <FaqAnswer>
                                            <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                            <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                            <p>
                                                2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인
                                                부탁드립니다.
                                            </p>
                                            <p>3&#41; 휴대폰에서 1588 문자 차단이 되어 있는지 확인바랍니다.(통신사로 확인요청)</p>
                                            <br />
                                            <p>* 위 사항을 확인하셨는데도 계속된 오류 시 고객센터(1588-1588)으로 문의 부탁드립니다."</p>
                                            <p>[고객센터]</p>
                                            <p>대표번호: 1588-1588 (내선 1-3번)</p>
                                        </FaqAnswer>
                                    </AccordionPanel>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader title="Q. 개인정보 보유기간은 언제까지인가요?" />
                                    <AccordionPanel>
                                        <FaqAnswer>
                                            <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                            <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                            <p>
                                                2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인
                                                부탁드립니다.
                                            </p>
                                            <p>3&#41; 휴대폰에서 1588 문자 차단이 되어 있는지 확인바랍니다.(통신사로 확인요청)</p>
                                            <br />
                                            <p>* 위 사항을 확인하셨는데도 계속된 오류 시 고객센터(1588-1588)으로 문의 부탁드립니다."</p>
                                            <p>[고객센터]</p>
                                            <p>대표번호: 1588-1588 (내선 1-3번)</p>
                                        </FaqAnswer>
                                    </AccordionPanel>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader title="Q. 회원가입을 한 개인정보는 안전하게 보호되나요?" />
                                    <AccordionPanel>
                                        <FaqAnswer>
                                            <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                            <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                            <p>
                                                2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인
                                                부탁드립니다.
                                            </p>
                                            <p>3&#41; 휴대폰에서 1588 문자 차단이 되어 있는지 확인바랍니다.(통신사로 확인요청)</p>
                                            <br />
                                            <p>* 위 사항을 확인하셨는데도 계속된 오류 시 고객센터(1588-1588)으로 문의 부탁드립니다."</p>
                                            <p>[고객센터]</p>
                                            <p>대표번호: 1588-1588 (내선 1-3번)</p>
                                        </FaqAnswer>
                                    </AccordionPanel>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader title="Q. 탈퇴는 어떻게 하나요?" />
                                    <AccordionPanel>
                                        <FaqAnswer>
                                            <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                            <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                            <p>
                                                2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인
                                                부탁드립니다.
                                            </p>
                                            <p>3&#41; 휴대폰에서 1588 문자 차단이 되어 있는지 확인바랍니다.(통신사로 확인요청)</p>
                                            <br />
                                            <p>* 위 사항을 확인하셨는데도 계속된 오류 시 고객센터(1588-1588)으로 문의 부탁드립니다."</p>
                                            <p>[고객센터]</p>
                                            <p>대표번호: 1588-1588 (내선 1-3번)</p>
                                        </FaqAnswer>
                                    </AccordionPanel>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader title="Q. 회원가입은 어떻게 하나요?" />
                                    <AccordionPanel>
                                        <FaqAnswer>
                                            <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                            <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                            <p>
                                                2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인
                                                부탁드립니다.
                                            </p>
                                            <p>3&#41; 휴대폰에서 1588 문자 차단이 되어 있는지 확인바랍니다.(통신사로 확인요청)</p>
                                            <br />
                                            <p>* 위 사항을 확인하셨는데도 계속된 오류 시 고객센터(1588-1588)으로 문의 부탁드립니다."</p>
                                            <p>[고객센터]</p>
                                            <p>대표번호: 1588-1588 (내선 1-3번)</p>
                                        </FaqAnswer>
                                    </AccordionPanel>
                                </Accordion>
                            </AccordionWrapper>
                        </AccordionProvider>
                    </Tab.Panel>
                </Tab>
                <Pagination />
            </FlexMainConts>
        </section>
    );
}
