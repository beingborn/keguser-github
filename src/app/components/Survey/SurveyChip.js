import { Chip } from '@/app/components/Checkbox/Checkbox';

export default function SurveyChip({ children, ...props }) {
    return (
        <Chip variant="survey" size="sm" {...props}>
            {children}
        </Chip>
    );
}
