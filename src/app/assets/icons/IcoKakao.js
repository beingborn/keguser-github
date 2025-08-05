const IcoKakao = ({ size = 48, ...props }) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 48 48">
        <rect width={48} height={48} fill="#FFD43B" rx={24} />
        <path
            fill="#000"
            fillRule="evenodd"
            d="M24.001 13.2c-6.39 0-11.571 4.003-11.571 8.939 0 3.07 2.003 5.776 5.055 7.386l-1.284 4.69c-.114.414.36.744.724.504l5.628-3.714q.711.071 1.448.073c6.39 0 11.571-4.003 11.571-8.94 0-4.935-5.18-8.938-11.57-8.938"
            clipRule="evenodd"
        />
    </svg>
);
export default IcoKakao;
