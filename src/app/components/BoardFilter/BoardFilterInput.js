import { IcoSearch } from '@/app/assets/icons';
import { FormControl } from '@/app/components/Form/Form';

export default function BoardFilterInput({ grow = true, ...props }) {
    return (
        <FormControl
            size="sm"
            grow
            {...props}
            actions={
                <button type="button">
                    <IcoSearch size="24" />
                </button>
            }
        />
    );
}
