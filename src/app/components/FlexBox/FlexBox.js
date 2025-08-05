// direction > flex-direction
// wrap      > flex-wrap
// justify   > justify-content
// align     > align-items
// inline    > display: inline-flex
// gap       > gap
// grow      > flex-grow

import clsx from 'clsx';
import styles from '@/app/components/FlexBox/FlexBox.module.css';

export default function FlexBox({ children, direction, wrap = false, justify, align, inline = false, gap, grow = false, full, variant, className }) {
    const classes = clsx(
        styles.FlexBox,
        inline && styles.inlineFlex,
        gap && styles.gap,
        wrap ? styles.nowrap : styles.wrap,
        styles[direction],
        styles[`justify${capitalizeFirstLetter(justify)}`],
        styles[`align${capitalizeFirstLetter(align)}`],
        styles[variant],
        grow && styles.grow,
        full && styles.full,
        className
    );

    return (
        <div className={classes} style={gap ? { '--gap': `${gap}rem` } : null}>
            {children}
        </div>
    );
}

// 첫글자 대문자 변환 함수 Props justify='center' 전달 시 Center로 변환해 스타일 적용
function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}
