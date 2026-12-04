'use client'
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';
import { FaGoogle } from "react-icons/fa";

const RegisterPage = () => {
    const { register,
        handleSubmit, formState:{errors}} = useForm()

    const handelRegisterFun = (data) => {
       console.log(data)
    }
    return (
        <div className='container mx-auto min-h-[80vh] flex bg-gray-200 justify-center items-center px-4'>

            <div className='w-full max-w-md p-8 rounded-2xl bg-slate-200 shadow-lg'>

                <h2 className='font-bold text-3xl mb-6 text-center'>
                    Register Your Account
                </h2>

                <form onSubmit={handleSubmit(handelRegisterFun)} className='flex flex-col gap-3'>

                    
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">
                          Name
                        </legend>
                        <input
                            type="text"
                            {...register("name",{required:"Name is requried"})}
                            className="input w-full"
                            placeholder="Type your Name"
                        />
                   {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
                    </fieldset>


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
                           Photo URL
                        </legend>
                        <input
                            type="text"
                            {...register("photo",{required:"Photo url is requried"})}
                            className="input w-full"
                            placeholder="Type your photo url"
                        />
                   {errors.photo && <p className='text-red-500'>{errors.photo.message}</p>}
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
                        Register
                    </button>

                </form>


            </div>
        </div>
    );
};

export default RegisterPage;
