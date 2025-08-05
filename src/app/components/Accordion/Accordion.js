import clsx from 'clsx';
import { Children } from 'react';
import { isValidElement, cloneElement, useLayoutEffect, useRef, useId } from 'react';
import { IcoArrowDown } from '@/app/assets/icons';
import styles from '@/app/components/Accordion/Accordion.module.css';
import { useAccordionContext } from '@/app/components/Accordion/AccordionContext';
import FlexBox from '@/app/components/FlexBox/FlexBox';

export function AccordionWrapper({ children, gap = 0.8 }) {
    return (
        <FlexBox direction="col" gap={gap}>
            {children}
        </FlexBox>
    );
}

export function Accordion({ children }) {
    const { ids, setIds, variant } = useAccordionContext();
    const accordionId = useId();
    const childrenArray = Children.toArray(children);
    const isReady = ids.includes(accordionId);

    useLayoutEffect(() => {
        setIds(prev => [...prev, accordionId]);
    }, [accordionId]);

    const AccordionHeaderComp = childrenArray.find(child => isValidElement(child) && child.type === AccordionHeader);
    const AccordionPanelComp = childrenArray.find(child => isValidElement(child) && child.type === AccordionPanel);

    return (
        <div className={clsx(styles.Accordion, styles[variant])}>
            {isReady && (
                <>
                    {AccordionHeaderComp && cloneElement(AccordionHeaderComp, { id: accordionId })}
                    {AccordionPanelComp && cloneElement(AccordionPanelComp, { id: accordionId })}
                </>
            )}
        </div>
    );
}

export function AccordionHeader({ title, id }) {
    return (
        <div className={styles.AccordionHeader}>
            <strong>{title}</strong>
            <AccordionTrigger id={id} />
        </div>
    );
}

export function AccordionPanel({ children, id }) {
    const { active } = useAccordionContext();
    const isOpen = active.includes(id);
    const contentHeight = useRef(null);
    const contentActiveHeight = isOpen ? `${contentHeight.current?.scrollHeight / 10 + 0.1}rem` : '0';

    return (
        <div
            ref={contentHeight}
            style={{ '--content-height': isOpen ? contentActiveHeight : '0' }}
            className={clsx(styles.AccordionPanel, isOpen && styles.isActive)}
        >
            <div className={styles.AccordionPanelInner}>{children}</div>
        </div>
    );
}

export function AccordionTrigger({ id }) {
    const { active, handleActive, variant } = useAccordionContext();
    const isActive = active.includes(id);

    return (
        <>
            <button className={clsx(styles.AccordionTrigger, isActive && styles.isActive)} type="button" onClick={() => handleActive(id)}>
                <IcoArrowDown />
            </button>
        </>
    );
}
