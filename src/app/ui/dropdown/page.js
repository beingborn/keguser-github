import Image from 'next/image';
import DropDown from '@/app/components/Dropdown/Dropdown';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { ImageBox } from '@/app/components/Image/Image';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Dropdown</h2>
            {/* 실제 컴포넌트 삽입 */}
            <FlexBox gap="2">
                <DropDown label="DropDown Test">
                    <DropDown.Item>Get Up!</DropDown.Item>
                    <DropDown.Item>Inside Out</DropDown.Item>
                    <DropDown.Item>NightBeats</DropDown.Item>
                    <DropDown.Item>New Playlist</DropDown.Item>
                </DropDown>
            </FlexBox>
        </div>
    );
}
