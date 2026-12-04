
'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const RegisterPage = () => {
    const { register,
        handleSubmit, formState: { errors } } = useForm()
    const [isShowpassword, setisShowpassword] = useState(false)


    const handelRegisterFun = async (data) => {
        console.log(data)
        const { email, name, photo, password } = data;


        const { data: res, error } = await authClient.signUp.email({
            name: name,
            email: email,
            password: password,
            image: photo,
            callbackURL: "/",
        });
        console.log(res, error)
        if (error) {
            alert(error.message)
        }
        if (res) {
            alert("Signup Succussfull")
        }
    }
    return (
        <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4 sm:px-6 py-10'>

            <div className='w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-200/60'>

                <h2 className='font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 mb-6 text-center'>
                    Create Your Account
                </h2>

                <form onSubmit={handleSubmit(handelRegisterFun)} className='flex flex-col gap-3.5'>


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
                            Email Address
                        </legend>
                        <input
                            type="email"
                            {...register("email", { required: "Email is required" })}
                            className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600 focus:bg-white"
                            placeholder="Type your email"
                        />
                        {errors.email && <p className='text-xs text-red-500 mt-1'>{errors.email.message}</p>}
                    </fieldset>


                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Photo URL
                        </legend>
                        <input
                            type="text"
                            {...register("photo", { required: "Photo URL is required" })}
                            className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600 focus:bg-white"
                            placeholder="Type your photo URL"
                        />
                        {errors.photo && <p className='text-xs text-red-500 mt-1'>{errors.photo.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Password
                        </legend>
                        <div className="relative">
                            <input
                                type={isShowpassword ? "text" : "password"}
                                {...register("password", { required: "Password field is required" })}
                                className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 pr-10 focus:border-blue-600 focus:bg-white"
                                placeholder="Type your password"
                            />
                            <span className='absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-slate-800' onClick={() => setisShowpassword(!isShowpassword)}>
                                {isShowpassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                            </span>
                        </div>

                        {errors.password && <p className='text-xs text-red-500 mt-1'>{errors.password.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl font-semibold mt-2 shadow-sm">
                        Register
                    </button>

                </form>

                <p className='text-center mt-6 text-sm text-slate-600'>
                    Already have an account?{' '}
                    <Link className='text-blue-600 hover:underline font-semibold' href={"/login"}>
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default RegisterPage;
