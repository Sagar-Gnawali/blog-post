import { redirect } from "next/navigation";
import DeleteBlog from "./delete-blog";
import EditBlog from "./edit-blog";

export interface BlogProps {
    blog: {
        title: string;
        id: number;
        body: string;
    };
}
const BlogList = ({ blog }: BlogProps) => {
    return (
        <div>
            <div className="px-4 h-[100%] flex flex-col p-5  flex-wrap items-center  hover:bg-slate-50 gap-5">
                <div className="text-end flex w-full justify-end">
                    <EditBlog blog={blog} />
                    <div className="cursor-pointer ml-2">
                        <DeleteBlog id={blog.id} />
                    </div>
                </div>
                <div>
                    <p className="text-xl text-slate-300 my-3">
                        {`BLOG - ${blog.id}`.toUpperCase()}
                    </p>
                </div>
                <p>{blog.title.slice(0, 30)}</p>
                <p>{blog.body.slice(0, 90)}<span className="text-blue-400 cursor-pointer" onClick={() => redirect(`/blog/${blog.id}`)}>..see more</span></p>
            </div>
        </div>
    );
};

export default BlogList;
