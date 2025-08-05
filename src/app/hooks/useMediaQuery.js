'use client';
import { useEffect, useState } from 'react';

export function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(query);
        const listener = () => setMatches(media.matches);

        listener(); // 진입 시 최초 실행
        media.addEventListener('change', listener); // 리사이징 시 media 업데이트

        return () => media.removeEventListener('change', listener); // 컴포넌트 언마운트 시 event 제거
    }, [query]);

    return matches;
}
