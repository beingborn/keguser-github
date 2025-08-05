const IcoCircleClose = ({ size = 24, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 20 20">
        <rect width={20} height={20} fill="#404040" rx={10} />
        <path
            fill="#fff"
            fillOpacity={0.77}
            d="M14.23 6.131a.45.45 0 0 1 .637.637L11.135 10.5l3.732 3.732a.45.45 0 0 1-.637.637L10.5 11.136 6.768 14.87a.45.45 0 0 1-.637-.637L9.862 10.5 6.131 6.768a.45.45 0 0 1 .637-.637l3.731 3.732z"
        />
    </svg>
);
export default IcoCircleClose;
