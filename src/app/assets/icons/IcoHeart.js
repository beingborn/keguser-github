const IcoHeart = ({ size = 24, fill = '#202020', stroke = '#fff', fillOpacity = 0.3, strokeOpacity = 0.87, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 24 24">
        <path
            fill={fill}
            fillOpacity={fillOpacity}
            fillRule="evenodd"
            stroke={stroke}
            strokeLinejoin="round"
            strokeOpacity={strokeOpacity}
            strokeWidth={1.5}
            d="M3.808 6.207a4.8 4.8 0 0 1 6.787 0L12 7.612l1.407-1.405a4.8 4.8 0 1 1 6.787 6.787L12 21.189l-8.193-8.195a4.8 4.8 0 0 1 0-6.787Z"
            clipRule="evenodd"
        />
    </svg>
);
export default IcoHeart;
