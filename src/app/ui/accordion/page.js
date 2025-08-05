'use client';

import FaqAnswer from '@/app/(public)/support/faq/components/FaqAnswer';
import { AccordionWrapper, Accordion, AccordionPanel, AccordionHeader } from '@/app/components/Accordion/Accordion';
import { AccordionProvider } from '@/app/components/Accordion/AccordionContext';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <style>
                {`
                    .temp {border-radius: 0.8rem; padding: 1.2rem 1.6rem; background-color: var(--txt-dark-thr); color: var(--txt-dark-pri);}
                    .temp + .temp { margin-top: 0.8rem;}
                    .temp.w {color: var(--txt-white-pri); background-color: #fff;}
                `}
            </style>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Accordion Basic</h2>
                <AccordionProvider variant="default">
                    <AccordionWrapper>
                        <Accordion>
                            <AccordionHeader title="아코디언 헤더1" />
                            <AccordionPanel>아코디언 내용1</AccordionPanel>
                        </Accordion>
                        <Accordion>
                            <AccordionHeader title="아코디언 헤더2" />
                            <AccordionPanel>아코디언 내용2</AccordionPanel>
                        </Accordion>
                        <Accordion>
                            <AccordionHeader title="아코디언 헤더3" />
                            <AccordionPanel>아코디언 내용3</AccordionPanel>
                        </Accordion>
                    </AccordionWrapper>
                </AccordionProvider>
                <h2 className={styles.uiTitle}>Accordion FAQ</h2>
                <AccordionProvider variant="faq">
                    <AccordionWrapper>
                        <Accordion>
                            <AccordionHeader title="Q. 개인정보 보유기간은 언제까지인가요?" />
                            <AccordionPanel>
                                <FaqAnswer>
                                    <p>1&#41; 회원가입 시 팝업 차단이 되어 있는지 확인 부탁드립니다.</p>
                                    <p>(차단이 되어 있으면 문자인증 관련 팝업이 뜨지 않음)</p>
                                    <p>2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인 부탁드립니다.</p>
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
                                    <p>2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인 부탁드립니다.</p>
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
                                    <p>2&#41; 휴대폰 인증을 위한 휴대폰 문자발송은 1일 3회만 발송됩니다. 발송 건수 초과하셨는지 확인 부탁드립니다.</p>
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
            </div>
        </>
    );
}
