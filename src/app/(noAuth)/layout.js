import AuthLayout from '@/app/(noAuth)/layout/AuthLayout';
import { Wrap, Container, Header, Footer } from '@/app/layouts';

export default function RootLayout({ children }) {
    return (
        <Wrap>
            <Header />
            <Container>
                <AuthLayout>{children}</AuthLayout>
            </Container>
            <Footer />
        </Wrap>
    );
}
