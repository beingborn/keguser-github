import Badge from '@/app/components/Badge/Badge';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { List } from '@/app/components/List/List';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>List</h2>
            <p style={{ paddingBottom: '2rem' }}>공지사항 게시판 목록등에 활용됩니다. 테이블을 대체하여 사용하는 UI입니다</p>
            <div style={{ maxWidth: '120rem' }}>
                <List>
                    <List.Item>
                        <List.Title
                            title="안녕하세요dqwdqwdwdwdqwdqwndddwqdqwdddqwdqwdqwdqdwdwdddddddddddjbkdjqbwkdjbqwkdbqwkbdwqdqwdqwdqwdqwdqwdqwdqwdqw"
                            path="#"
                        />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date />
                    </List.Item>
                </List>
            </div>
            <h2 className={styles.uiTitle}>List Line</h2>
            <div style={{ maxWidth: '120rem' }}>
                <List variant="line">
                    <List.Item>
                        <Badge position="static" variant="primary" label="오프라인" />
                        <List.Title title="안녕하세요dkdqw" path="#" />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <Badge position="static" variant="primary" label="오프라인" />
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <Badge position="static" variant="primary" label="오프라인" />
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date isRecent />
                    </List.Item>
                    <List.Item>
                        <Badge position="static" variant="primary" label="오프라인" />
                        <List.Title title="안녕하세요" path="#" />
                        <List.Date />
                    </List.Item>
                </List>
            </div>
        </div>
    );
}
