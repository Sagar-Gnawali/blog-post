const ErrorText = ({ message }: { message: string }) => {
    return (
        <span className="text-red-700 text-sx font-small text-sm/[2px]">
            {message}
        </span>
    );
};

export default ErrorText;
