'use client';

import { useEffect, useState } from 'react';

export default function useLoginTest() {
    const [isLogin, setIsLogin] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleStorage = () => {
                const newValue = localStorage.getItem('login') === 'true';
                setIsLogin(newValue);
            };

            window.addEventListener('storage', handleStorage);
            return () => window.removeEventListener('storage', handleStorage);
        }
    });

    const toggleLogin = () => {
        if (typeof window !== 'undefined') {
            const newValue = !isLogin;
            localStorage.setItem('login', String(newValue));
            setIsLogin(newValue);

            window.dispatchEvent(new Event('storage')); // 수동 동기화
        }
    };

    return {
        isLogin,
        toggleLogin,
    };
}
