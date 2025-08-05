module.exports = {
    svgo: true,
    expandProps: 'start',
    svgProps: {
        width: '{size}', // size Props 설정
        height: '{size}',
    },
    svgoConfig: {
        plugins: [
            {
                name: 'preset-default',
                params: {
                    overrides: {
                        removeViewBox: false,
                    },
                },
            },
        ],
    },

    template: require('./svgr-template'), // 생성 시 기본 템플릿 참조
};
