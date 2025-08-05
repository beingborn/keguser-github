import clsx from 'clsx';
import FlexBox from './FlexBox';
import styles from './FlexBox.module.css';

/*
    inner 제외 간격값만 제어 시 inner = {false} 사용 
    ex) <FlexMainConts inner={false}/>
*/

export default function FlexMainConts({ size = 'md', inner = true, children, position, ...props }) {
    return (
        <FlexBox variant={inner && 'inner'} gap={3.2} direction="col" className={clsx(styles[size], styles[position])} {...props}>
            {children}
        </FlexBox>
    );
}
