import { useCallback } from "react";
import { BASE_URL } from "@/utils/constant";

export interface BlogTypes {
    title: string;
    body: string;
    id: number;
    userId: number;
}

export const usePosts = () => {
    const getPosts = useCallback(async (): Promise<BlogTypes[]> => {
        const response = await fetch(`${BASE_URL}/posts`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch blogs");
        }

        return response.json();
    }, []);

    const getPost = useCallback(async (id: number): Promise<BlogTypes> => {

        const response = await fetch(`${BASE_URL}/posts/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch blog");
        }

        return response.json();
    }, []);

    const createPost = useCallback(
        async (data: Omit<BlogTypes, "id">): Promise<BlogTypes> => {
            const response = await fetch(`${BASE_URL}/posts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to create blog");
            }

            return response.json();
        },
        []
    );

    const updatePost = useCallback(
        async (id: number, data: BlogTypes): Promise<BlogTypes> => {
            const response = await fetch(`${BASE_URL}/posts/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to update blog");
            }

            return response.json();
        },
        []
    );

    const deletePost = useCallback(async (id: number): Promise<void> => {
        const response = await fetch(`${BASE_URL}/posts/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Failed to delete blog");
        }
    }, []);

    return {
        getPosts,
        getPost,
        createPost,
        updatePost,
        deletePost,
    };
};
