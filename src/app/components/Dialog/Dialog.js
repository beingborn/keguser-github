'use client';

import { Dialog } from '@base-ui-components/react/dialog';
import clsx from 'clsx';
import { IcoClose } from '@/app/assets/icons';
import { Button } from '@/app/components/Button/Button';
import styles from '@/app/components/Dialog/Dialog.module.css';

export default function DialogBasic({
    children,
    title = '',
    size = 'md',
    actions,
    trigger,
    hiddenButtons = false,
    hiddenCancel = false,
    hiddenConfirm = false,
}) {
    const DialogGrayProp = { fixedWidth: true, size: 'lg', variant: 'gray' };
    const DialogPriProp = { fixedWidth: true, size: 'lg', variant: 'primary' };

    const DialogButtons = () => {
        if (hiddenButtons) return null;

        const buttons = [];

        if (!hiddenCancel) {
            buttons.push(
                <Dialog.Close
                    key="cancel"
                    render={props => (
                        <Button type="button" {...DialogGrayProp} {...props}>
                            취소
                        </Button>
                    )}
                />
            );
        }

        if (!hiddenConfirm) {
            buttons.push(
                <Button key="confirm" type="button" {...DialogPriProp}>
                    확인
                </Button>
            );
        }

        return (
            <>
                {buttons}
                {actions}
            </>
        );
    };

    return (
        <Dialog.Root>
            <Dialog.Trigger render={trigger} />
            <Dialog.Portal>
                <Dialog.Backdrop className={styles.Backdrop} />
                <Dialog.Popup className={clsx(styles.Dialog, styles[size])}>
                    <div className={styles.DialogHead}>
                        <Dialog.Title className={styles.Title}>{title}</Dialog.Title>
                        <Dialog.Close className={clsx(styles.Icon)}>
                            <IcoClose />
                        </Dialog.Close>
                    </div>
                    <div className={styles.DialogBody}>{children}</div>
                    <div className={styles.DialogFoot}>
                        {/* 취소 버튼 제외 커스텀 시 */}
                        <div className={styles.Actions}>{<DialogButtons />}</div>
                    </div>
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export function DialogButton({ variant = 'primary', size = 'lg', fixedWidth = true, children, ...props }) {
    return (
        <Button variant={variant} size="lg" fixedWidth={fixedWidth} {...props}>
            {children}
        </Button>
    );
}
