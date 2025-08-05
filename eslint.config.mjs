import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.config({
        extends: ['next/core-web-vitals', 'prettier'],
        plugins: ['import'],
        rules: {
            '@next/next/no-img-element': 'off',
            'import/order': [
                'error',
                {
                    groups: [
                        'builtin', // Node.js의 내장 모듈
                        'external', // 외부 라이브러리 (ex React)
                        'internal', // 절대 경로 또는 특정 내부 경로
                        'parent', // 상위 디렉토리에서 가져온 모듈
                        'sibling', // 같은 디렉토리에서 가져온 모듈
                        'index', // 디렉토리의 index 파일? (ex import x from './')
                        'unknown', // 위로 분류 되지 않는 나머지
                    ],
                    pathGroupsExcludedImportTypes: ['@tanstack*'],
                    alphabetize: {
                        order: 'asc',
                        caseInsensitive: true,
                    },
                },
            ],
        },
    }),
];

export default eslintConfig;
