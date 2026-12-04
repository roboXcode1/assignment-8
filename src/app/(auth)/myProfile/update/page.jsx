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
            <div className='container mx-auto min-h-[80vh] flex bg-gray-200 justify-center items-center px-4'>
                <p className='text-lg font-semibold'>Loading...</p>
            </div>
        );
    }

    return (
        <div className='container mx-auto min-h-[80vh] flex bg-gray-200 justify-center items-center px-4'>

            <div className='w-full max-w-md p-8 rounded-2xl bg-slate-200 shadow-lg'>

                <h2 className='font-bold text-3xl mb-6 text-center'>
                    Update Information
                </h2>

                <form onSubmit={handleSubmit(handelUpdateFun)} className='flex flex-col gap-3'>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">
                            Name
                        </legend>
                        <input
                            type="text"
                            {...register("name", { required: "Name is requried" })}
                            className="input w-full"
                            placeholder="Type your Name"
                        />
                        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">
                            Image URL
                        </legend>
                        <input
                            type="text"
                            {...register("image", { required: "Image url is requried" })}
                            className="input w-full"
                            placeholder="Type your image url"
                        />
                        {errors.image && <p className='text-red-500'>{errors.image.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-slate-600 text-white font-bold mt-2">
                        Update Information
                    </button>

                </form>

                <p className='text-center mt-5 text-sm'>
                    <Link className='text-blue-500 font-semibold' href={"/myProfile"}>
                        Back to My Profile
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default UpdateProfilePage;
