// 해당 기능: Sr only , Mdonly 등을 컴포넌트로 제어 할 수 있게 함

import useDeviceSize from '@/app/hooks/useDevice';

export function MobileOnly({ children }) {
    const { isMobile } = useDeviceSize();

    return isMobile ? children : null;
}

export function TabletOnly({ children }) {
    const { isTablet } = useDeviceSize();

    return isTablet ? children : null;
}

export function DesktopOnly({ children }) {
    const { isDesktop } = useDeviceSize();

    return isDesktop ? children : null;
}
