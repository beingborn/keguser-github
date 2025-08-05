import FlexBox from '@/app/components/FlexBox/FlexBox';

export default function SurveyWrapper({ children }) {
    return (
        <form>
            <FlexBox direction="col" gap={3.2}>
                {children}
            </FlexBox>
        </form>
    );
}
