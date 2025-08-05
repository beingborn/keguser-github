import styles from '@/app/(noAuth)/auth.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';

export default function AuthLayout({ children }) {
    return (
        <div className={styles.AuthWrapper}>
            <FlexInner direction="col" justify="center">
                <FlexBox direction="col" gap="4" align="center">
                    {children}
                </FlexBox>
            </FlexInner>
        </div>
    );
}
