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
            <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4'>
                <p className='text-base sm:text-lg font-semibold text-slate-600'>Loading...</p>
            </div>
        );
    }

    return (
        <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4 sm:px-6 py-10'>

            <div className='w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-200/60'>

                <h2 className='font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 mb-6 text-center'>
                    My Profile
                </h2>

                {user ? (
                    <div className='flex flex-col items-center gap-5'>
                        {user.image ? (
                            <img
                                src={user.image}
                                alt={user.name || 'Profile image'}
                                className='h-24 w-24 rounded-full object-cover ring-4 ring-blue-50 border border-slate-200 shadow-sm'
                            />
                        ) : (
                            <FaUserCircle className='text-slate-400' size={96} />
                        )}

                        <div className='w-full space-y-3 rounded-xl border border-slate-200/80 bg-slate-50 p-4 sm:p-5'>
                            <div>
                                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>Name</p>
                                <p className='text-base sm:text-lg font-bold text-slate-900 break-words'>{user.name}</p>
                            </div>
                            <div className='border-t border-slate-200/70 pt-3'>
                                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>Email</p>
                                <p className='text-sm sm:text-base text-slate-700 break-all'>{user.email}</p>
                            </div>
                        </div>

                        <Link href='/myProfile/update' className='w-full'>
                            <button className='btn w-full bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl font-semibold mt-1 shadow-sm'>
                                Update
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className='text-center space-y-4'>
                        <p className='text-sm sm:text-base text-slate-600'>Please login to view your profile.</p>
                        <Link href='/login' className='w-full block'>
                            <button className='btn w-full bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl font-semibold shadow-sm'>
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
