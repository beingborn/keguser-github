import Link from 'next/link';
import { MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';

const quickMenus = [
    { label: '얼리버드', path: '/', icon: '/svg/ico_earlybird.svg' },
    { label: '시그니처', path: '/', icon: '/svg/ico_signature.svg' },
    { label: '이벤트', path: '/', icon: '/svg/ico_event.svg' },
    { label: 'AI', path: '/', icon: '/svg/ico_ai.svg' },
    { label: '오프라인', path: '/', icon: '/svg/ico_offline.svg' },
    { label: '쿠폰함', path: '/', icon: '/svg/ico_coupon.svg' },
];

export default function QuickMenuSection() {
    return (
        <MainSectionWrapper>
            <FlexInner direction="col">
                <ul className={main.QuickMenuList}>
                    {quickMenus.map(menu => (
                        <li key={menu.label} className={main.QuickMenuItem}>
                            <Link href={menu.path}>
                                <span className={main.QuickIcon}>
                                    <img src={menu.icon} alt={menu.label} width="44" height="44" />
                                </span>
                                {menu.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </FlexInner>
        </MainSectionWrapper>
    );
}
