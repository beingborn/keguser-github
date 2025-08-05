import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Tab } from '@/app/components/Tab/Tab';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Tab</h2>
                <FlexBox>
                    <Tab defaultValue="탭1">
                        <Tab.List>
                            <Tab.Button value="탭1">디자인·CG</Tab.Button>
                            <Tab.Button value="탭2">코딩·IT</Tab.Button>
                            <Tab.Button value="탭3">게임·웹툰</Tab.Button>
                        </Tab.List>
                        <Tab.Panel value="탭1">탭 1번 내용</Tab.Panel>
                        <Tab.Panel value="탭2">탭 2번 내용</Tab.Panel>
                        <Tab.Panel value="탭3">탭 3번 내용</Tab.Panel>
                    </Tab>
                </FlexBox>
                <h2 className={styles.uiTitle}>Tab Line</h2>
                <FlexBox>
                    <Tab defaultValue="라인1">
                        <Tab.List variant="line">
                            <Tab.Button value="라인1">디자인·CG</Tab.Button>
                            <Tab.Button value="라인2">코딩·IT</Tab.Button>
                            <Tab.Button value="라인3">게임·웹툰</Tab.Button>
                        </Tab.List>
                        <Tab.Panel value="라인1">탭 1번 내용</Tab.Panel>
                        <Tab.Panel value="라인2">탭 2번 내용</Tab.Panel>
                        <Tab.Panel value="라인3">탭 3번 내용</Tab.Panel>
                    </Tab>
                </FlexBox>
                <h2 className={styles.uiTitle}>Tab No Radius</h2>
                <FlexBox>
                    <Tab defaultValue="사각1">
                        <Tab.List variant="noRadiusBox">
                            <Tab.Button value="사각1">디자인·CG</Tab.Button>
                            <Tab.Button value="사각2">코딩·IT</Tab.Button>
                            <Tab.Button value="사각3">게임·웹툰</Tab.Button>
                            <Tab.Button value="사각4">리액트</Tab.Button>
                        </Tab.List>
                        <Tab.Panel value="사각1">탭 1번 내용</Tab.Panel>
                        <Tab.Panel value="사각2">탭 2번 내용</Tab.Panel>
                        <Tab.Panel value="사각3">탭 3번 내용</Tab.Panel>
                        <Tab.Panel value="사각4">리액트</Tab.Panel>
                    </Tab>
                </FlexBox>
                <h2 className={styles.uiTitle}>Tab Text</h2>
                <FlexBox>
                    <Tab defaultValue="텍스트1">
                        <Tab.List variant="text">
                            <Tab.Button value="텍스트1">디자인·CG</Tab.Button>
                            <Tab.Button value="텍스트2">코딩·IT</Tab.Button>
                            <Tab.Button value="텍스트3">게임·웹툰</Tab.Button>
                        </Tab.List>
                        <Tab.Panel value="텍스트1">탭 1번 내용</Tab.Panel>
                        <Tab.Panel value="텍스트2">탭 2번 내용</Tab.Panel>
                        <Tab.Panel value="텍스트3">탭 3번 내용</Tab.Panel>
                    </Tab>
                </FlexBox>
            </div>
        </>
    );
}
