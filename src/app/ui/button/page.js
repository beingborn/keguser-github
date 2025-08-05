import { Button, OptionButton, OptionButtonGroup } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import MoreButton from '@/app/components/MoreButton/MoreButton';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Button</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="primary" size="xs">
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="sm">
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="md">
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="lg">
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="sm" round>
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="md" round>
                        버튼테스트
                    </Button>
                    <Button variant="primary" size="lg" round>
                        버튼테스트
                    </Button>
                    <Button variant="primary" fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>Secondary</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="secondary" size="xs">
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="sm">
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="md">
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="lg">
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="sm" round>
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="md" round>
                        버튼테스트
                    </Button>
                    <Button variant="secondary" size="lg" round>
                        버튼테스트
                    </Button>
                    <Button variant="secondary" fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>Disabled</h2>
                <FlexBox gap="2.4" align="center">
                    <Button disabled size="xs">
                        버튼테스트
                    </Button>
                    <Button disabled size="sm">
                        버튼테스트
                    </Button>
                    <Button disabled size="md">
                        버튼테스트
                    </Button>
                    <Button disabled size="lg">
                        버튼테스트
                    </Button>
                    <Button disabled size="sm" round>
                        버튼테스트
                    </Button>
                    <Button disabled size="md" round>
                        버튼테스트
                    </Button>
                    <Button disabled size="lg" round>
                        버튼테스트
                    </Button>
                    <Button disabled fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>pointRed</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="pointRed" size="xs">
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="sm">
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="md">
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="lg">
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="sm" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="md" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" size="lg" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointRed" fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>pointYellow</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="pointYellow" size="xs">
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="sm">
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="md">
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="lg">
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="sm" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="md" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" size="lg" round>
                        버튼테스트
                    </Button>
                    <Button variant="pointYellow" fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>Gray</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="gray" size="xs">
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="sm">
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="md">
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="lg">
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="sm" round>
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="md" round>
                        버튼테스트
                    </Button>
                    <Button variant="gray" size="lg" round>
                        버튼테스트
                    </Button>
                    <Button variant="gray" fixedWidth>
                        고정버튼
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>Outline Button</h2>
                <FlexBox gap="2.4" align="center">
                    <Button variant="primary" outline>
                        고정버튼
                    </Button>
                </FlexBox>

                <h2 className={styles.uiTitle}>OptionButton</h2>
                <FlexBox gap="2.4" align="center">
                    <OptionButtonGroup>
                        <OptionButton isActive>버튼테스트</OptionButton>
                        <OptionButton>버튼테스트</OptionButton>
                    </OptionButtonGroup>
                </FlexBox>
                <h2 className={styles.uiTitle}>TextButton - MoreButton</h2>
                <FlexBox gap="2.4" align="center">
                    <MoreButton />
                </FlexBox>
                <h2 className={styles.uiTitle}>FixedLargeButtons</h2>
                <FlexBox gap="2.4" align="center">
                    <Button fixedWidth size="lg" variant="gray">
                        취소
                    </Button>
                    <Button fixedWidth size="lg" variant="primary">
                        등록
                    </Button>
                </FlexBox>
                <h2 className={styles.uiTitle}>Flexible Buttons</h2>
                <FlexBox gap="2" align="center">
                    <Button size="sm">버튼테스트</Button>
                    <Button size="sm" disabled>
                        버튼테스트
                    </Button>
                    <Button size="sm" variant="secondary">
                        버튼테스트
                    </Button>
                    <Button size="sm" variant="secondary" border>
                        버튼테스트
                    </Button>
                </FlexBox>
            </div>
        </>
    );
}
