import Image from 'next/image';
import Link from 'next/link';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import styles from '@/app/layouts/Footer/Footer.module.css';

export default function Footer() {
    return (
        <>
            <footer className={styles.FooterWrapper}>
                <FlexInner direction="col" className={styles.FooterInner} gap="1.2">
                    <Link href="/" className={styles.FooterLogo}>
                        <Image src="/logo/logo_bler.svg" alt="블러" width={64} height={20} />
                    </Link>
                    <ul className={styles.FooterLink}>
                        <li>
                            <Link href="#">이용약관</Link>
                        </li>
                        <li>
                            <Link href="#">
                                <b>개인정보보호방침</b>
                            </Link>
                        </li>
                        <li>
                            <Link href="#">고객센터</Link>
                        </li>
                        <li>
                            <Link href="#">FAQ</Link>
                        </li>
                    </ul>
                    <div className={styles.Address}>
                        <p>(주)코리아교육그룹</p>
                        <ul>
                            <li>대표: 김영우</li>
                            <li>주소: 서울시 강남구 강남대로 286(3,4층)</li>
                            <li>사업자번호: 214-87-88737</li>
                            <li>TEL: 1588-6222</li>
                            <li>FAX: 02-6959-0789</li>
                            <li>Email: yourm4@koreaedugroup.com</li>
                        </ul>
                        <ul>
                            <li>통신판매업번호: 제 2019-서울강남-01371호</li>
                            <li>평생교육시설 신고: 제원-408호 에스비에스아카데미 사이버평생교육원</li>
                            <li>개인정보책임자: 김이룬</li>
                        </ul>
                    </div>
                    <p className={styles.Copy}>Copyright © 2025 Korea Education Group. Co. All Rights Reserved.</p>
                </FlexInner>
            </footer>
        </>
    );
}
