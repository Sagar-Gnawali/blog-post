'use client';
import Loader from '@/components/Loader';
import { usePosts } from '@/hooks/usePosts';
import { useQuery } from '@tanstack/react-query';
import React, { use } from 'react'

export default function Blog({ params }: { params: Promise<{ id: number }> }) {
    const { getPost } = usePosts();
    const { id } = use(params)
    const { isLoading, data } = useQuery({ queryKey: ['post', id], queryFn: () => getPost(id) })
    if (isLoading) return <Loader />

    return (
        <div className="bg-gradient-to-b from-sky-50  py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-10 ">
                <h1 className="text-4xl font-extrabold text-gray-800 "> Blog Details</h1>
                <p className="mt-2 text-lg text-gray-500">Read the full post below</p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden transition hover:shadow-xl duration-300">
                <div className="p-8">
                    <h2 className="text-3xl font-semibold text-gray-900 mb-4 border-b pb-2">{data?.title}</h2>
                    <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                        {data?.body}
                    </p>

                    <div className="mt-6 flex justify-between text-sm text-gray-500 border-t pt-4">
                        <p>📌 Post ID: <span className="font-medium text-gray-700">{data?.id}</span></p>
                        <p>👤 User ID: <span className="font-medium text-gray-700">{data?.userId}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
