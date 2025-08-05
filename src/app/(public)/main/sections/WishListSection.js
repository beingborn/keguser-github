import Image from 'next/image';
import Link from 'next/link';
import { SwiperSlide } from 'swiper/react';
import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { ImageBox } from '@/app/components/Image/Image';
import PaginationSwiper from '@/app/components/Swiper/PaginationSwiper';
import { Text } from '@/app/components/Typography/Typography';

const wishListData = [
    {
        imageSrc: '/temp/wishlist.jpg',
        title: '프론트엔드 입문자를 위한 HTML/CSS 마스터 클래스',
        type: '온라인',
        category: '웹 개발',
        description: '기초부터 배워서 나만의 웹사이트 만들기',
        link: '/class/frontend-html-css',
    },
    {
        imageSrc: '/temp/wishlist.jpg',
        title: 'JavaScript 완전 정복: 실무 활용까지',
        type: '블렌디드',
        category: '프로그래밍',
        description: '기초 문법부터 동적 기능 구현까지 한 번에!',
        link: '/class/javascript-master',
    },
    {
        imageSrc: '/temp/wishlist.jpg',
        title: 'Figma로 배우는 UI/UX 디자인 실무',
        type: '온라인',
        category: '디자인',
        description: '디자이너를 위한 실무 중심 Figma 교육',
        link: '/class/figma-uiux',
    },
    {
        imageSrc: '/temp/wishlist.jpg',
        title: '포토샵으로 배우는 브랜딩 디자인',
        type: '온라인',
        category: '디자인',
        description: '브랜드 아이덴티티 제작부터 실전까지',
        link: '/class/photoshop-branding',
    },
];

function WishListSwiper() {
    return (
        <PaginationSwiper>
            {wishListData.map((item, idx) => (
                <SwiperSlide key={idx}>
                    <div className={main.WishListCard}>
                        <ImageBox radius="2" className={main.WishListCardImg}>
                            <Image src={item.imageSrc} alt={item.title} width="220" height="264" />
                        </ImageBox>
                        <div className={main.WishListCardBox}>
                            <Text variant="span" color="txt-dark-sec" weight="600" className={main.WishListCardType}>
                                {item.type}
                            </Text>
                            <Text variant="strong" size="5">
                                {item.title}
                            </Text>
                            <Text variant="span" size="8" weight="regular" color="txt-dark-sec">
                                {item.category}
                            </Text>
                            <Text variant="span" weight="medium" size="8" color="txt-dark-sec" className={main.WishListCardDesc}>
                                {item.description}
                            </Text>
                            <Button size="sm" render={Link} href={item.link} fixedWidth>
                                바로 시작하기
                            </Button>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </PaginationSwiper>
    );
}

export default function WishListSection() {
    return (
        <MainSectionWrapper>
            <FlexInner direction="col">
                <MainSectionTitle title="찜만 하면 뭐해요? 지금이 시작할 타이밍!" align="center" />
                <WishListSwiper />
            </FlexInner>
        </MainSectionWrapper>
    );
}
