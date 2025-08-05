import clsx from 'clsx';
import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import styles from '@/app/components/CircleProgressBar/CircleProgressBar.module.css';

export default function CircleProgressBar({ size = 'sm', total = 10, done = 1, pathColor }) {
    const percent = (done / total) * 100;

    return (
        <div className={clsx(styles.CircleWrapper, styles[size])}>
            <CircularProgressbarWithChildren
                value={percent}
                styles={buildStyles({
                    pathColor: pathColor ? `var(--point-${pathColor})` : 'var(--pri-main)',
                    trailColor: 'var(--line-dark)',
                    strokeLinecap: 'butt',
                })}
            >
                <strong className={styles.CirclePercent}>{percent}%</strong>
                <p className={styles.CircleValue}>
                    <strong>{done}</strong>/{total}
                </p>
            </CircularProgressbarWithChildren>
        </div>
    );
}
