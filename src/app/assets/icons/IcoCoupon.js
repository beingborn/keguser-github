const IcoCoupon = ({ size = 24, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 44 44">
        <g clipPath="url(#a)">
            <path
                fill="#2189FF"
                d="M17.608 1.509a1.99 1.99 0 0 1 1.927.52l15.942 15.943-.054.018 5.735 5.736c.773.773.782 2.012.02 2.774L26.576 41.103c-.762.761-2 .752-2.774-.021l-21.7-21.7a1.98 1.98 0 0 1-.527-1.916l.215-1.041-.01-.009L4.294 4.301l.039-.183zM9.67 9.723a3.166 3.166 0 0 0 .01 4.476 3.167 3.167 0 0 0 4.477.01 3.166 3.166 0 0 0-.012-4.475 3.165 3.165 0 0 0-4.475-.01"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="#fff" d="M.18.182h43.636v43.636H.18z" />
            </clipPath>
        </defs>
    </svg>
);
export default IcoCoupon;
