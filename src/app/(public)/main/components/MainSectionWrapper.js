import clsx from 'clsx';
import main from '@/app/(public)/main/main.module.css';

export default function MainSectionWrapper({ children, className }) {
    return <section className={clsx(main.section, className)}>{children}</section>;
}
