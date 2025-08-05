import ErrorText from '@/components/ErrorText';
import { Modal } from '@/components/Modal';
import { useDisclosure } from '@/hooks/useDisclouser';
import { usePosts } from '@/hooks/usePosts';
import { CreateBolgSchema, createBolgSchema } from '@/lib/schema';
import { getRandomNumber } from '@/utils/randomNumber';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PlusIcon } from 'lucide-react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

export const AddBlog = () => {
    const { isOpen, onClose, onOpen } = useDisclosure();
    const { createPost } = usePosts();
    const queryClient = useQueryClient();
    const { handleSubmit, control, reset } = useForm({
        mode: "all",
        resolver: zodResolver(createBolgSchema),
        defaultValues: {
            title: '',
            body: '',
            userId: getRandomNumber(),
        }
    });
    const { mutate } = useMutation({
        mutationFn: (data: CreateBolgSchema) => createPost(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            onClose();
            reset();
        }
    })
    const onSubmit: SubmitHandler<CreateBolgSchema> = (data: CreateBolgSchema) => {
        mutate(data);
    }
    return (
        <div>
            <button
                className="text-white bg-black p-1 rounded-md"
            >
                <PlusIcon onClick={() => onOpen()} className='cursor-pointer' size={14} />
            </button>
            <Modal isOpen={isOpen} onClose={() => {
                onClose();
                reset();
            }} >
                <p className='text-xl mb-2'>Add new blog</p>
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
                        <button type="submit" className='text-white bg-blue-500 w-full p-2 border rounded-md cursor-pointer' >
                            Create
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
