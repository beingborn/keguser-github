'use client';

import { FormGroup } from '@/app/components/Form/Form';
import { SurveyProvider } from '@/app/components/Survey/SurveyContext';

export default function SurveySection({ question, option, children, layoutType = 'single' }) {
    console.log(layoutType);

    return (
        <SurveyProvider layoutType={layoutType}>
            <FormGroup label={question} option={option} control={children} />
        </SurveyProvider>
    );
}
