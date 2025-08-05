import { Wrap, Container, Header, Footer } from '@/app/layouts';

export default function RootLayout({ children }) {
    return (
        <Wrap>
            <Header />
            <Container>{children}</Container>
            <Footer />
        </Wrap>
    );
}
