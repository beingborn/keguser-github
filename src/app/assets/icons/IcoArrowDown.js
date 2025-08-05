const IcoArrowDown = ({ size = 24, color = '#fff', opacity = 0.87, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 20 20">
        <path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={opacity} d="m5 8 5 4.58L15 8" />
    </svg>
);
export default IcoArrowDown;
