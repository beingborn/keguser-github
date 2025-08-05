const IcoArrowLeft = ({ size = 24, color = '#fff', ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 20 20">
        <path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.87} d="m12 15-5-5 5-5" />
    </svg>
);
export default IcoArrowLeft;
