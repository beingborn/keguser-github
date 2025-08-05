const IcoGoogle = ({ size = 48, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 48 48">
        <rect width={48} height={48} fill="#fff" rx={24} />
        <mask
            id="a"
            width={24}
            height={24}
            x={12}
            y={12}
            maskUnits="userSpaceOnUse"
            style={{
                maskType: 'luminance',
            }}
        >
            <path fill="#fff" d="M36 12H12v24h24z" />
        </mask>
        <g mask="url(#a)">
            <path
                fill="#4285F4"
                d="M35.72 24.273c0-.851-.076-1.67-.218-2.455H24.2v4.642h6.458a5.52 5.52 0 0 1-2.394 3.622v3.011h3.878c2.269-2.09 3.578-5.166 3.578-8.82"
            />
            <path
                fill="#34A853"
                d="M24.2 36c3.24 0 5.956-1.075 7.942-2.907l-3.878-3.011c-1.075.72-2.45 1.145-4.064 1.145-3.125 0-5.77-2.11-6.715-4.947h-4.009v3.109a12 12 0 0 0 10.724 6.61"
            />
            <path
                fill="#FBBC04"
                d="M17.485 26.28A7.2 7.2 0 0 1 17.11 24c0-.791.136-1.56.376-2.28v-3.11h-4.009A12 12 0 0 0 12.2 24c0 1.936.464 3.769 1.276 5.389z"
            />
            <path
                fill="#E94235"
                d="M24.2 16.773c1.762 0 3.344.605 4.587 1.794l3.442-3.442C30.151 13.19 27.435 12 24.2 12c-4.69 0-8.75 2.69-10.724 6.61l4.01 3.11c.943-2.836 3.589-4.947 6.714-4.947"
            />
        </g>
    </svg>
);
export default IcoGoogle;
