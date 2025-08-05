import Link from 'next/link';
import React from 'react';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>UI Component List</h2>
                <div>
                    <ul className={styles.uiList}>
                        <li>
                            <Link href="./ui/accordion">Accordion</Link>
                        </li>
                        <li>
                            <Link href="./ui/badge">Badge</Link>
                        </li>
                        <li>
                            <Link href="./ui/button">Button</Link>
                        </li>
                        <li>
                            <Link href="./ui/board">Board</Link>
                        </li>
                        <li>
                            <Link href="./ui/box">Box</Link>
                        </li>
                        <li>
                            <Link href="./ui/card">Card</Link>
                        </li>
                        <li>
                            <Link href="./ui/circle-progress-bar">CircleProgressBar</Link>
                        </li>
                        <li>
                            <Link href="./ui/dropdown">Dropdown</Link>
                        </li>
                        <li>
                            <Link href="./ui/dialog">Dialog</Link>
                        </li>
                        <li>
                            <Link href="./ui/flexBox">FlexBox</Link>
                        </li>
                        <li>
                            <Link href="./ui/form">Form</Link>
                        </li>
                        <li>
                            <Link href="./ui/grid">Grid</Link>
                        </li>
                        <li>
                            <Link href="./ui/imagebox">ImgBox</Link>
                        </li>
                        <li>
                            <Link href="./ui/infolist">InfoList</Link>
                        </li>
                        <li>
                            <Link href="./ui/list">List</Link>
                        </li>
                        <li>
                            <Link href="./ui/pagination">Pagination</Link>
                        </li>
                        <li>
                            <Link href="./ui/sidebar">Sidebar</Link>
                        </li>
                        <li>
                            <Link href="./ui/swiper">Swiper</Link>
                        </li>
                        <li>
                            <Link href="./ui/tab">Tab</Link>
                        </li>
                        <li>
                            <Link href="./ui/table">Table</Link>
                        </li>
                        <li>
                            <Link href="./ui/typography">Typhography</Link>
                        </li>
                        <li>
                            <Link href="./ui/toast">Toast</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
