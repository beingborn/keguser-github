'use client';
import React, { useImperativeHandle, forwardRef } from 'react';
import { Toast } from '@base-ui-components/react/toast';
import styles from '@/app/components/Toast/Toast.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';

// createToast 메서드를 부모에서 쓸 수 있도록 ref로 노출
const ToastBasic = forwardRef((_, ref) => {
    const toastManager = Toast.useToastManager();

    useImperativeHandle(ref, () => ({
        createToast: (icon, title, description) => {
            toastManager.add({ icon, title, description });
        },
    }));

    return (
        <Toast.Portal>
            <Toast.Viewport>
                {toastManager.toasts.map(toast => (
                    <Toast.Root key={toast.id} toast={toast} className={styles.Toast}>
                        <span className={styles.Icon}>{toast.icon}</span>
                        <FlexBox direction="col" gap=".2">
                            <Toast.Title className={styles.Title}>{toast.title}</Toast.Title>
                            <Toast.Description className={styles.Description}>{toast.description}</Toast.Description>
                        </FlexBox>
                        <Toast.Close className={styles.Close} aria-label="Close">
                            ✖️
                        </Toast.Close>
                    </Toast.Root>
                ))}
            </Toast.Viewport>
        </Toast.Portal>
    );
});
ToastBasic.displayName = 'ToastBasic';

// Provider는 외부에서 감싸줌
export function ToastProviderWithBasic({ children }) {
    return <Toast.Provider>{children}</Toast.Provider>;
}

export default ToastBasic;
