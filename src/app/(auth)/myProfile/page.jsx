'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const MyProfilePage = () => {
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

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
                    My Profile
                </h2>

                {user ? (
                    <div className='flex flex-col items-center gap-4'>
                        {user.image ? (
                            <img
                                src={user.image}
                                alt={user.name || 'Profile image'}
                                className='h-24 w-24 rounded-full object-cover border-2 border-slate-500'
                            />
                        ) : (
                            <FaUserCircle className='text-slate-600' size={96} />
                        )}

                        <div className='w-full space-y-2 rounded-xl bg-white p-4'>
                            <div>
                                <p className='text-xs font-semibold uppercase text-gray-500'>Name</p>
                                <p className='text-lg font-bold'>{user.name}</p>
                            </div>
                            <div>
                                <p className='text-xs font-semibold uppercase text-gray-500'>Email</p>
                                <p className='text-base text-gray-700'>{user.email}</p>
                            </div>
                        </div>

                        <Link href='/myProfile/update' className='w-full'>
                            <button className='btn w-full bg-slate-600 text-white font-bold mt-2'>
                                Update
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className='text-center space-y-4'>
                        <p className='text-gray-600'>Please login to view your profile.</p>
                        <Link href='/login' className='w-full block'>
                            <button className='btn w-full bg-slate-600 text-white font-bold'>
                                Login
                            </button>
                        </Link>
                    </div>
                )}

            </div>
        </div>
    );
};

export default MyProfilePage;
