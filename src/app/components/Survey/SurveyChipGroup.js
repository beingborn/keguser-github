'use client';

import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/components/Survey/Survey.module.css';
import { useSurveyContext } from '@/app/components/Survey/SurveyContext';
import { BodyText } from '@/app/components/Typography/Typography';

export default function SurveyChipGroup({ children, label }) {
    const { layoutType } = useSurveyContext();

    let SurveyWrapper;

    if (layoutType === 'single') {
        SurveyWrapper = (
            <FlexBox gap={0.4} direction="col" full>
                {children}
            </FlexBox>
        );
    } else if (layoutType === 'category') {
        SurveyWrapper = (
            <FlexBox gap={1.6} direction="col" full>
                {label && <BodyText>{label}</BodyText>}
                <div className={styles.SurveyCategoryCheckGroup}>{children}</div>
            </FlexBox>
        );
    }

    return SurveyWrapper;
}
