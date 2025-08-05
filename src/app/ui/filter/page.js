'use client';

import { useState } from 'react';
import { CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import Divider, { DividerGroup } from '@/app/components/Divider/Divider';
import Filter from '@/app/components/Filter/Filter';
import { FormSelect } from '@/app/components/Form/Form';
import ProductListFilter from '@/app/components/ProductListFilter/ProductListFilter';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    const [filterValues, setFilterValues] = useState([]);

    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Filter</h2>
            <Filter
                left={
                    <CheckboxGroup values={filterValues} onChange={setFilterValues} type="multi">
                        <Chip size="sm" variant="filter" value="online">
                            온라인
                        </Chip>
                        <Chip size="sm" variant="filter" value="offline">
                            오프라인
                        </Chip>
                        <Chip size="sm" variant="filter" value="onlineLive">
                            온라인 Live
                        </Chip>
                        <Chip size="sm" variant="filter" value="blended">
                            블렌디드
                        </Chip>
                        <Chip size="sm" variant="filter" value="class">
                            클래스
                        </Chip>
                        <Chip size="sm" variant="filter" value="loadmap">
                            로드맵
                        </Chip>
                        <Chip size="sm" variant="filter" value="무료">
                            무료
                        </Chip>
                    </CheckboxGroup>
                }
                right={
                    <FormSelect variant="filter">
                        <option value="">인기순</option>
                        <option value="">최신순</option>
                    </FormSelect>
                }
            />
            <DividerGroup>
                <p>테스트</p>
                <small>테스트2</small>
                <h2>테스트2</h2>
            </DividerGroup>
        </div>
    );
}
