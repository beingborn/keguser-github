'use client';

import { Container, Header, Footer, Wrap } from '@/app/layouts';

export default function RootLayout({ children }) {
    return (
        <Wrap>
            <Header />
            <Container>{children}</Container>
            <Footer />
        </Wrap>
    );
}
