'use client';

import clsx from 'clsx';
import { useState } from 'react';
import { IcoHeart } from '@/app/assets/icons';
import styles from '@/app/components/LikeButton/LikeButton.module.css';

export function LikeButton({ position = 'top-right', offset = 1 }) {
    const [liked, setLiked] = useState(false);
    const inlineStyle = position && offset ? { '--offset': `${offset}rem` } : null;

    return (
        <button
            className={clsx(styles.LikeButton, position && styles[position])}
            style={inlineStyle}
            type="button"
            onClick={() => setLiked(!liked)}
            aria-label={liked ? '좋아요 취소' : '좋아요'}
        >
            <IcoHeart
                {...(liked && {
                    fill: '#FF3C46',
                    fillOpacity: 1,
                    stroke: '#FF3C46',
                    strokeOpacity: 1,
                })}
            />
        </button>
    );
}
