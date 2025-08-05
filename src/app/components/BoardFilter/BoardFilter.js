import FlexBox from '../FlexBox/FlexBox';

export default function BoardFilterWrapper({ children }) {
    return (
        <FlexBox align="center" gap={1.2}>
            {children}
        </FlexBox>
    );
}
