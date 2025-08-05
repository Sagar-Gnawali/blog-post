'use client'
import React from 'react'
import PageHeader from '../_components/page-header'
import { useQuery } from '@tanstack/react-query'
import BlogList from '../_components/blog-list'
import { usePosts } from '@/hooks/usePosts'
import { AddBlog } from '../_components/add-blog'
import Loader from '@/components/Loader'

export default function DashBoard() {
    const { getPosts } = usePosts();

    const { data, isLoading } = useQuery({ queryKey: ['posts'], queryFn: getPosts, refetchOnWindowFocus: false, retry: false })
    if (isLoading) return <Loader />
    return (
        <div>
            <PageHeader title="All Blogs">
                <AddBlog />
            </PageHeader>
            <div className='grid sm:grid-cols-2 md:grid-cols-3 grid-cols-1 gap-3'>
                {
                    data && data.slice(0, 6).map((it) => <div key={it.id}>
                        <BlogList blog={it} />
                    </div>)
                }
            </div>
        </div>
    )
}
