'use client'
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';
import { FaGoogle } from "react-icons/fa";

const LoginPage = () => {
    const { register,
        handleSubmit, formState:{errors}} = useForm()

    const handelLoginFun = (data) => {
       console.log(data)
    }
    return (
        <div className='container mx-auto min-h-[80vh] flex bg-gray-200 justify-center items-center px-4'>

            <div className='w-full max-w-md p-8 rounded-2xl bg-slate-200 shadow-lg'>

                <h2 className='font-bold text-3xl mb-6 text-center'>
                    Login Your Account
                </h2>

                <form onSubmit={handleSubmit(handelLoginFun)} className='flex flex-col gap-3'>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">
                            Email Address
                        </legend>
                        <input
                            type="email"
                            {...register("email",{required:"Email is requried"})}
                            className="input w-full"
                            placeholder="Type your Email"
                        />
                   {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">
                            Password
                        </legend>
                        <input
                            type="password"
                              {...register("password",{required:"Password field is required"})}
                            className="input w-full"
                            placeholder="Type your password"
                        />
                               {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-slate-600 text-white font-bold mt-2">
                        Login
                    </button>

                </form>

                <div className='flex items-center gap-3 my-4'>
                    <div className='flex-1 h-px bg-gray-400'></div>
                    <p className='text-gray-600'>or</p>
                    <div className='flex-1 h-px bg-gray-400'></div>
                </div>

                <button className="btn w-full border border-gray-500 font-bold flex items-center justify-center gap-2">
                    <FaGoogle />
                    Continue with Google
                </button>

                <p className='text-center mt-5 text-sm'>
                    New here?{' '}
                    <Link className='text-blue-500 font-semibold' href={"/register"}>
                        Create an account
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default LoginPage;
