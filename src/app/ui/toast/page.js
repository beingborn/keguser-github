'use client';

import { useRef } from 'react';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import ToastBasic, { ToastProviderWithBasic } from '@/app/components/Toast/Toast';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    const toastRef = useRef(null);

    function handleClick() {
        toastRef.current?.createToast('⚠️', '메가톤 메씨입니까?', '어느 메씨입니까? 메로나 메씨입니다.');
    }

    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Toast</h2>
            <FlexBox>
                <ToastProviderWithBasic>
                    <Button variant="secondary" size="sm" onClick={handleClick}>
                        Toast
                    </Button>
                    <ToastBasic ref={toastRef} />
                </ToastProviderWithBasic>
            </FlexBox>
        </div>
    );
}
