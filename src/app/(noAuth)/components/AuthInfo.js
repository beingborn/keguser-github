import FlexBox from '@/app/components/FlexBox/FlexBox';
import { InfoList } from '@/app/components/InfoList/InfoList';
import { Text } from '@/app/components/Typography/Typography';

export function AuthInfo({ title, children }) {
    return (
        <FlexBox direction="col" gap="1.2">
            <Text variant="strong" size="7" color="txt-dark-sec">
                {title}
            </Text>
            <InfoList type="slash">{children}</InfoList>
        </FlexBox>
    );
}
