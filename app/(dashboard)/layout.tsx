"use client";
import { PropsWithChildren } from "react";
import SideBar from "./SideBar";
import PrivateRoute from "../_components/private-route";

const DashboardLayout = ({ children }: PropsWithChildren) => {
    return (
        <div className="relative h-screen w-screen bg-slate-50">
            <aside className="absolute left-0 top-0 w-[200px] h-full">
                <SideBar />
            </aside>
            <main className="w-[calc(100vw-200px)] h-full ml-[200px]">
                <div className="p-3 h-full w-full">
                    <div className="rounded-lg border-gray-200 border w-full h-full bg-white">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PrivateRoute(DashboardLayout);