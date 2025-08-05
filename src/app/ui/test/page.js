import { FormSelect } from '@/app/components/Form/Form';

// 컴포넌트 테스트
export default function page() {
    return (
        <div>
            <FormSelect>
                <option value="1">페이지1</option>
                <option value="1">페이지2</option>
                <option value="1">페이지3</option>
                <option value="1">페이지4</option>
            </FormSelect>

            <select style={{ color: 'black', padding: '12px' }}>
                <option value="1">페이지</option>
                <option value="2">페이지1</option>
                <option value="3">페이지2</option>
                <option value="4">페이지3</option>
                <option value="5">페이지4</option>
            </select>
        </div>
    );
}
