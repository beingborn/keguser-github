import { useMediaQuery } from '@/app/hooks/useMediaQuery';

export default function useDeviceSize() {
    const isDesktop = useMediaQuery('(min-width: 102.5rem)');
    const isTablet = useMediaQuery('(max-width:1024px)');
    const isMobile = useMediaQuery('(max-width:767px)');

    return { isDesktop, isTablet, isMobile };
}
