'use client'
import ErrorText from '@/components/ErrorText';
import { registerSchema, RegisterSchemaType } from '@/lib/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

export default function SignupPage() {
    const router = useRouter()
    const { handleSubmit, control } = useForm({
        mode: "all",
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });
    const handleSignUp: SubmitHandler<RegisterSchemaType> = (data: RegisterSchemaType) => {
        router.push("/signin");
    }
    return (
        <>
            <div className="text-2xl  text-center my-5">Register your account</div>
            <div className='rounded-xl border-gray-200 border px-8 py-10 shadow-sm ' >
                <form onSubmit={handleSubmit(handleSignUp)} className="flex flex-col gap-4 mt-4">
                    <Controller name='email' control={control}
                        render={({ field, fieldState: { error } }) => {
                            return (<div>
                                <label className='text-black/70 '>Email</label>
                                <input
                                    {...field}
                                    value={field.value}
                                    type='email'
                                    className='border  rounded-md p-2 w-full mt-2'
                                    placeholder='Enter your email'
                                />
                                {error && <ErrorText message={error.message!} />}
                            </div>)
                        }} />

                    <Controller name='password' control={control}
                        render={({ field, fieldState: { error } }) => {
                            return (<div>
                                <label className='text-black/70 '>Password</label>
                                <input
                                    {...field}
                                    value={field.value}
                                    type='password'
                                    className='border  rounded-md p-2 w-full mt-2'
                                    placeholder='Enter your email'
                                />
                                {error && <ErrorText message={error.message!} />}
                            </div>)
                        }} />
                    <div className="text-center mt-2">
                        <button type="submit" className='text-white bg-blue-500 w-full p-2 border rounded-md cursor-pointer' >
                            Sign Up
                        </button>
                        <div className='mt-2'>
                            <span className='text-black'>Already have an account ?</span>
                            <Link href={"/signin"} className='text-blue-500 underline'> Login now</Link>
                        </div>
                    </div>
                </form>
            </div >
        </ >
    );
}
