import { TextButton } from '../Button/Button';
import { IcoArrowRight } from '@/app/assets/icons';

export default function MoreButton({ label = '더보기', ...props }) {
    return <TextButton label={label} icon={<IcoArrowRight />} {...props} />;
}
