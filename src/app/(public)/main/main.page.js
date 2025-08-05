'use client';

/*
    ID   :   UMN_001
    NAME :   메인화면
    DATE :   2025. 06. 29
*/

import { TopBanner, FloatingMenu } from '@/app/(public)/main/components';
import {
    HeroSection,
    QuickMenuSection,
    WishListSection,
    CustomClassSection,
    BestPickSection,
    BestRoadMapSection,
    EventBannerSection,
    ReservationSection,
    FreeClassSection,
    BestClassSection,
    BottomBannerSection,
} from '@/app/(public)/main/sections';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { Row } from '@/app/components/Grid/Grid';
import useLoginTest from '@/app/hooks/useLoginTest';
import { Container, Header, Footer, Wrap } from '@/app/layouts';

function MainLayout({ children }) {
    return (
        <Wrap>
            <Header />
            <Container variant="main">{children}</Container>
            <Footer />
        </Wrap>
    );
}

export default function MainPage() {
    const { isLogin } = useLoginTest();

    return (
        <MainLayout>
            <TopBanner />
            <HeroSection />
            <QuickMenuSection />
            {isLogin && (
                <>
                    <WishListSection />
                    <CustomClassSection />
                </>
            )}
            <FlexInner direction="col">
                <Row columns={2} spacing={3.2} sm={1} md={1}>
                    <BestRoadMapSection />
                    <BestClassSection />
                </Row>
            </FlexInner>
            <BestPickSection />
            <EventBannerSection />
            <ReservationSection />
            <FreeClassSection />
            <BottomBannerSection />
            <FloatingMenu />
        </MainLayout>
    );
}
