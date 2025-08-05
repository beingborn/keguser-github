const IcoHamburger = ({ size = 24, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 24 24">
        <path stroke="#fff" strokeLinecap="round" strokeOpacity={0.87} strokeWidth={1.5} d="M20 18H4m16-6H4m16-6H4" />
    </svg>
);
export default IcoHamburger;
