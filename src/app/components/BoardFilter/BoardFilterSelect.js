import { FormSelect } from '@/app/components/Form/Form';

export default function BoardFilterSelect({ grow, children }) {
    return (
        <FormSelect size="sm" className="BoardFilterItem" grow={grow}>
            {children}
        </FormSelect>
    );
}
