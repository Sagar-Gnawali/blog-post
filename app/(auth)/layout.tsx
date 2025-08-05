import { Key } from "lucide-react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <div className="w-full max-w-screen-sm flex items-center justify-center">
                <div className="w-4/5">
                    <div className="mb-4 text-center flex justify-center">
                        <Key className="" color="blue" size={40} />
                    </div>
                    <div>{children}</div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;