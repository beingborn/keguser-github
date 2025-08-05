'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import { IcoArrowLeft, IcoArrowRight, IcoArrowFirst, IcoArrowEnd } from '@/app/assets/icons';
import styles from '@/app/components/Pagination/Pagination.module.css';

/**
 * @params
 * totalItems       : 전달받은 데이터 수
 * itemCountPerPage : 한 페이지에 보여줄 데이터 개수
 * pageCount        : 보여줄 페이지 개수
 * currentPage      : 현재 페이지
 *
 * @description
 *  <Pagination
 *      totalItems={totalBooks}
 *       currentPage={page && parseInt(page) > 0 ? parseInt(page) : 1}
 *      pageCount={5}
 *      itemCountPerPage={50}
 *  />
 */

export function Pagination({ totalItems = 50, itemCountPerPage = 5, pageCount = 5, currentPage = 1 }) {
    const [start, setStart] = useState(1);
    const totalPages = Math.ceil(totalItems / itemCountPerPage);
    const noPrev = false;
    const noLast = false;

    return (
        <div className={styles.PaginationWrapper}>
            <ul className={styles.Pagination}>
                {!noPrev && (
                    <>
                        <li className={styles.PaginationItem} aria-label="처음으로">
                            <Link href="#">
                                <IcoArrowFirst size="20" />
                            </Link>
                        </li>
                        <li className={styles.PaginationItem} aria-label="이전">
                            <Link href="#">
                                <IcoArrowLeft size="20" />
                            </Link>
                        </li>
                    </>
                )}
                {[...Array(pageCount)].map((a, i) => {
                    if (start + i <= totalPages) {
                        return (
                            <li
                                key={i}
                                className={clsx(styles.PaginationItem, styles.PaginationNum, { [styles.isActive]: currentPage === start + i })}
                            >
                                <Link href="#">{start + i}</Link>
                            </li>
                        );
                    }
                })}
                {!noLast && (
                    <>
                        <li className={styles.PaginationItem} aria-label="다음">
                            <Link href="#">
                                <IcoArrowRight size="20" />
                            </Link>
                        </li>
                        <li className={styles.PaginationItem} aria-label="마지막으로">
                            <Link href="#">
                                <IcoArrowEnd size="20" />
                            </Link>
                        </li>
                    </>
                )}
            </ul>
        </div>
    );
}
