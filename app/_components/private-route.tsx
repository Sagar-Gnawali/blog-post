"use client";

import React, { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { useToken } from "@/hooks/useToken";
import Loader from "@/components/Loader";

const PrivateRoute = (WrappedComponent: React.ComponentType) => {
    const Wrapper = (props: React.ComponentProps<typeof WrappedComponent>) => {
        const { isAuth } = useToken();
        const [loading, setLoading] = useState(true);
        useEffect(() => {
            if (!isAuth()) {
                redirect("/signin");
            } else {
                setLoading(false);
            }
        }, [isAuth]);

        if (loading) {
            return (
                <Loader />
            );
        }
        return <WrappedComponent {...props} />;
    };

    return Wrapper;
};

export default PrivateRoute;
