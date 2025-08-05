import clsx from 'clsx';
import FlexBox from './FlexBox';
import styles from './FlexBox.module.css';

export default function FlexInner({ size = 'md', children, position, ...props }) {
    return (
        <FlexBox variant="inner" className={clsx(styles[size], styles[position])} {...props}>
            {children}
        </FlexBox>
    );
}
