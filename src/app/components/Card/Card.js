'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/components/Card/Card.module.css';
import { CardProvider, useCardContext } from '@/app/components/Card/CardContext';
import { ImageBox } from '@/app/components/Image/Image';
import { Text } from '@/app/components/Typography/Typography';

export function Card({ path = '#', variant, size, children, direction = 'col' }) {
    return (
        <CardProvider variant={variant}>
            <Link href={path} className={clsx(styles.Card, styles[size], styles[direction])}>
                {children}
            </Link>
        </CardProvider>
    );
}

function Thumbnail({ src = 'https://placehold.co/600x400', width = 600, height = 400, responsive = false, alt = '예시 이미지', children }) {
    const imageProps = responsive ? { fill: true } : { width, height };
    const imgBoxClassName = clsx(styles.CardImgBox, {
        [styles.responsive]: responsive,
    });

    return (
        <ImageBox className={clsx(styles.CardImg, imgBoxClassName)}>
            <Image src={src} {...imageProps} alt={alt} />
            {children}
        </ImageBox>
    );
}

function Like({ like }) {
    return <>{like && <span>{like ? '❤️' : '♡'}</span>}</>;
}

function Date({ date }) {
    return <>{date && <span className={styles.CardDate}>{date}</span>}</>;
}

function Category({ category, subCategory }) {
    return (
        <div className={styles.CardCategory}>
            <span>{category}</span>
            {subCategory && <span>{subCategory}</span>}
        </div>
    );
}

function Title({ title }) {
    const { variant } = useCardContext();

    return <strong className={clsx(styles.CardTitle, styles[variant])}>{title}</strong>;
}

function Price({ price }) {
    return <span className={styles.CardPrice}>{price}원</span>;
}

function CardIndex({ index }) {
    return (
        <Text variant="span" weight="bold" size="4" className="index">
            {index}
        </Text>
    );
}

function LecturerName({ name, className }) {
    const { page } = useCardContext();

    return <span className={clsx(styles.CardLecturerName, styles[page], className)}>{name}</span>;
}

function Discount({ rate }) {
    return <span className={styles.CardDiscount}>{rate}%</span>;
}

Card.Thumbnail = Thumbnail;
Card.Like = Like;
Card.Category = Category;
Card.Title = Title;
Card.LecturerName = LecturerName;
Card.Index = CardIndex;
Card.Price = Price;
Card.Discount = Discount;
Card.Date = Date;
