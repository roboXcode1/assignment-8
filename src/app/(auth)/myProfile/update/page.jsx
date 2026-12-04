'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const UpdateProfilePage = () => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        if (user) {
            reset({
                name: user.name || '',
                image: user.image || '',
            });
        }
    }, [user, reset]);

    const handelUpdateFun = async (data) => {
        const { name, image } = data;

        const { data: res, error } = await authClient.updateUser({
            image: image,
            name: name,
        });

        if (error) {
            toast.error(error.message);
        }
        if (res) {
            toast.success('Profile updated successfully');
            router.push('/myProfile');
        }
    };

    if (isPending) {
        return (
            <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4'>
                <p className='text-base sm:text-lg font-semibold text-slate-600'>Loading...</p>
            </div>
        );
    }

    return (
        <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4 sm:px-6 py-10'>

            <div className='w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-200/60'>

                <h2 className='font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 mb-6 text-center'>
                    Update Information
                </h2>

                <form onSubmit={handleSubmit(handelUpdateFun)} className='flex flex-col gap-3.5'>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Name
                        </legend>
                        <input
                            type="text"
                            {...register("name", { required: "Name is required" })}
                            className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600 focus:bg-white"
                            placeholder="Type your name"
                        />
                        {errors.name && <p className='text-xs text-red-500 mt-1'>{errors.name.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Image URL
                        </legend>
                        <input
                            type="text"
                            {...register("image", { required: "Image URL is required" })}
                            className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600 focus:bg-white"
                            placeholder="Type your image URL"
                        />
                        {errors.image && <p className='text-xs text-red-500 mt-1'>{errors.image.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl font-semibold mt-2 shadow-sm">
                        Update Information
                    </button>

                </form>

                <p className='text-center mt-6 text-sm'>
                    <Link className='text-blue-600 hover:underline font-semibold' href={"/myProfile"}>
                        Back to My Profile
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default UpdateProfilePage;
