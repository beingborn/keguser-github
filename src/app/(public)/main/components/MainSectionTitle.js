import { SectionTitle } from '@/app/components/Title/SectionTitle';
import main from '@/app/(public)/main/main.module.css';

export default function MainSectionTitle({ title, align }) {
    return (
        <div className={main.MainSectionTitle}>
            <SectionTitle title={title} align={align} />
        </div>
    );
}
