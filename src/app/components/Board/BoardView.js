import styles from '@/app/components/Board/Board.module.css';
import { Button, ButtonGroup } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Text } from '@/app/components/Typography/Typography';

export default function BoardView({ children }) {
    return <div className={styles.BoardView}>{children}</div>;
}

export function Header({ title, createdAt, updatedAt, views }) {
    return (
        <div className={styles.BoardViewHeader}>
            {title && (
                <Text variant="h3" size="7">
                    {title}
                </Text>
            )}
            <div className={styles.BoardViewInfo}>
                {createdAt && <span>등록일 {createdAt}</span>}
                {updatedAt && <span>수정일 {updatedAt}</span>}
                {views && <span>조회수 {views}</span>}
            </div>
        </div>
    );
}

export function Body({ children }) {
    return <div className={styles.BoardViewBody}>{children}</div>;
}

export function Navigation() {
    return (
        <FlexBox full align="center" justify="between">
            <Button variant="secondary" fixedWidth>
                목록
            </Button>
            <ButtonGroup>
                <Button variant="secondary" fixedWidth>
                    이전 글
                </Button>
                <Button variant="secondary" fixedWidth>
                    다음 글
                </Button>
            </ButtonGroup>
        </FlexBox>
    );
}

export function MetaList({ fileName = '당첨자 명단.pdf' }) {
    return (
        <ul className={styles.BoardViewMetaList}>
            <li>
                <span>첨부파일</span>
                <a href="#" className={styles.BoardAttachFile}>
                    {fileName}
                </a>
            </li>
        </ul>
    );
}

BoardView.Header = Header;
BoardView.Body = Body;
BoardView.MetaList = MetaList;
BoardView.Navigation = Navigation;
