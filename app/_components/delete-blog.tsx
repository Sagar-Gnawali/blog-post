import React from 'react'
import { useDisclosure } from '@/hooks/useDisclouser'
import { DeleteIcon } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usePosts } from '@/hooks/usePosts';
import { Modal } from '@/components/Modal';

export default function DeleteBlog({ id }: { id: number }) {
    const queryClient = useQueryClient();
    const { deletePost } = usePosts();

    const { mutate, isPending } = useMutation({
        mutationFn: (id: number) => deletePost(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            onClose();
        }
    })
    const { isOpen, onClose, onOpen } = useDisclosure();
    return (
        <>
            <DeleteIcon onClick={onOpen} size={25} className="text-red-800" />
            <Modal isOpen={isOpen} onClose={onClose}>
                <div className='p-5'>
                    <h2 className='text-lg font-medium text-center'>Are you sure to want to delete this?</h2>
                    <div className="text-center mt-4 flex gap-5">
                        <button onClick={() => {
                            onClose();

                        }} type="submit" className='text-gray-500  w-full p-2 border rounded-md cursor-pointer' >
                            No
                        </button>
                        <button onClick={() => {
                            mutate(id);
                        }} disabled={isPending} type="submit" className='text-white bg-red-800 w-full p-2 border rounded-md cursor-pointer' >
                            Yes
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    )
}
