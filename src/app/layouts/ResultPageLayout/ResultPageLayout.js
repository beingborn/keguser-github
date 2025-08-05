import { BottomActionGroup } from '@/app/components/Button/BottomActionGroup';
import FlexInner from '@/app/components/FlexBox/FlexBox';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { BodyText } from '@/app/components/Typography/Typography';
import styles from '@/app/layouts/layouts.module.css';

export default function ResultPageLayout({ pageTitle, subTitle, desc, actions, children }) {
    return (
        <FlexInner size="sm" direction="col">
            <div className={styles.ResultLayoutInner}>
                <div className={styles.ResultLayoutHeader}>
                    {pageTitle && <SectionTitle align="center" title={pageTitle} />}
                    {subTitle && <h3>{subTitle}</h3>}
                </div>
                <div className={styles.ResultLayoutBody}>
                    {desc && (
                        <BodyText align="center" emphasis>
                            {desc}
                        </BodyText>
                    )}
                    {children}
                </div>
                <BottomActionGroup flexible>{actions}</BottomActionGroup>
            </div>
        </FlexInner>
    );
}
