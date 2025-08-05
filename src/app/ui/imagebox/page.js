import Image from 'next/image';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { ImageBox } from '@/app/components/Image/Image';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>ImageBox</h2>
            내부 Image에 일관적인 border-radius를 적용하는 컴포넌트입니다.
            <FlexBox gap="2">
                <ImageBox>
                    <Image src="https://placehold.co/600x400" width="300" height="200" alt="임시 이미지" />
                </ImageBox>
            </FlexBox>
        </div>
    );
}
