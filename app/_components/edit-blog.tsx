import { useDisclosure } from '@/hooks/useDisclouser'
import { SquarePen } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { EditBolgSchema, editBolgSchema } from '@/lib/schema';
import { BlogProps } from './blog-list';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usePosts } from '@/hooks/usePosts';
import { Modal } from '@/components/Modal';
import ErrorText from '@/components/ErrorText';

export default function EditBlog({ blog }: BlogProps) {
    const { updatePost } = usePosts();
    const { isOpen, onClose, onOpen } = useDisclosure();
    const queryClient = useQueryClient();
    const { handleSubmit, control, reset } = useForm({
        mode: "all",
        resolver: zodResolver(editBolgSchema),
        defaultValues: {
            ...blog
        }
    });
    const onSubmit: SubmitHandler<EditBolgSchema> = (data: EditBolgSchema) => {
        console.log(data)
        mutate(data);
    }
    const { mutate, isPending } = useMutation({
        mutationFn: (data: EditBolgSchema) =>
            updatePost(data.id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            onClose();
            reset();
        }
    })
    return (
        <>
            <SquarePen size={23} onClick={onOpen} className="cursor-pointer" />
            <Modal isOpen={isOpen} onClose={onClose}>
                <p className='text-xl mb-2'>Edit blog</p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Controller name='title' control={control}
                        render={({ field, fieldState: { error } }) => {
                            return (<div>
                                <label className='text-black/70 '>Title</label>
                                <input
                                    {...field}
                                    value={field.value}
                                    type='textare'
                                    className='border  rounded-md p-2 w-full mt-2'
                                    placeholder='Enter title'
                                />
                                {error && <ErrorText message={error.message!} />}
                            </div>)
                        }} />

                    <Controller name='body' control={control}
                        render={({ field, fieldState: { error } }) => {
                            return (<div className='mt-3'>
                                <label className='text-black/70'>Description</label>
                                <input
                                    {...field}
                                    value={field.value}
                                    type='tel'
                                    className='border  rounded-md p-2 w-full mt-2'
                                    placeholder='Description'
                                />
                                {error && <ErrorText message={error.message!} />}
                            </div>)
                        }} />
                    <div className="text-center mt-4 flex gap-5">
                        <button onClick={() => {
                            onClose();
                            reset();

                        }} type="submit" className='text-gray-500  w-full p-2 border rounded-md cursor-pointer' >
                            Cancel
                        </button>
                        <button disabled={isPending} type="submit" className='text-white bg-blue-500 w-full p-2 border rounded-md cursor-pointer' >
                            Edit
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    )
}
