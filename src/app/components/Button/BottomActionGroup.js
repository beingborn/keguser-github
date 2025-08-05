import clsx from 'clsx';
import { cloneElement, Children, Fragment } from 'react';
import FlexBox from '../FlexBox/FlexBox';
import { Button } from './Button';
import styles from '@/app/components/Button/Button.module.css';

export function BottomActionGroup({ children, justify = 'center', flexible = false }) {
    const flatButtons = Children.toArray(children);

    const Buttons = flexible
        ? flatButtons.map(child => {
              if (child.type !== Fragment) {
                  return cloneElement(child, { fixedWidth: false });
              }
              return child;
          })
        : flatButtons;

    return (
        <FlexBox align="center" justify={justify} gap={1.2} className={clsx(styles.BottomActionGroup, flexible && styles.flexible)}>
            {Buttons}
        </FlexBox>
    );
}

export function BottomActionButton({ children, fixedWidth = true, ...props }) {
    return (
        <Button fixedWidth={fixedWidth} size="lg" {...props}>
            {children}
        </Button>
    );
}
