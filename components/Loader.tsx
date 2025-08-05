const Loader = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-white">
            <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-sky-500 border-t-transparent animate-spin"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <span className="text-sky-600 font-bold text-xl animate-bounce">💡</span>
                    </div>
                </div>
                <p className="text-gray-700 text-lg font-medium animate-pulse">
                    Loading, please wait...
                </p>
            </div>
        </div>
    );
};

export default Loader;
