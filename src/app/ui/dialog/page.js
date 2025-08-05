import DialogBasic, { DialogButton } from '@/app/components/Dialog/Dialog';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <style>
                {`
                    button.temp {padding: 12px 16px; background-color: var(--pri-main); border-radius: 12px;}
                `}
            </style>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Dialog</h2>
                <FlexBox gap="2">
                    <DialogBasic
                        title="다이얼로그 예시"
                        trigger={
                            <button type="button" className="temp">
                                다이얼로그 액션 기본 버튼 조합
                            </button>
                        }
                    >
                        다이얼로그 예시입니다. 반응형을 지원합니다.
                    </DialogBasic>
                    <DialogBasic
                        title="다이얼로그 버튼 커스텀"
                        trigger={
                            <button type="button" className="temp">
                                다이얼로그 액션 버튼 커스텀
                            </button>
                        }
                        actions={
                            <>
                                <DialogButton variant="gray" type="button">
                                    오른쪽 버튼
                                </DialogButton>
                                <DialogButton type="button">왼쪽 버튼</DialogButton>
                            </>
                        }
                    >
                        다이얼로그 예시입니다. 반응형을 지원합니다.
                    </DialogBasic>
                </FlexBox>
                <h2 className={styles.uiTitle}>Dialog Size</h2>
                <FlexBox gap="2">
                    <DialogBasic
                        title="다이얼로그 사이즈 sm"
                        size="sm"
                        trigger={
                            <button type="button" className="temp">
                                다이얼로그 사이즈 sm
                            </button>
                        }
                    >
                        다이얼로그 사이즈 sm입니다.
                    </DialogBasic>
                    <DialogBasic
                        title="다이얼로그 사이즈 md"
                        size="md"
                        trigger={
                            <button type="button" className="temp">
                                다이얼로그 사이즈 md
                            </button>
                        }
                    >
                        다이얼로그 사이즈 md입니다.
                    </DialogBasic>
                    <DialogBasic
                        title="다이얼로그 사이즈 lg"
                        size="lg"
                        trigger={
                            <button type="button" className="temp">
                                다이얼로그 사이즈 lg
                            </button>
                        }
                    >
                        다이얼로그 사이즈 lg입니다.
                    </DialogBasic>
                </FlexBox>
                <h2 className={styles.uiTitle}>Dialog No title</h2>
                <FlexBox>
                    <DialogBasic
                        size="sm"
                        trigger={
                            <button type="button" className="temp">
                                타이틀이 없는 다이얼로그
                            </button>
                        }
                    >
                        타이틀이 없는 다이얼로그입니다.
                    </DialogBasic>
                </FlexBox>
            </div>
        </>
    );
}
