'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const LoginPage = () => {
    const { register,
        handleSubmit, formState:{errors}} = useForm() 


        const [isShowpassword,setisShowpassword] = useState(false)

    const handelLoginFun = async (data) => {
       console.log(data) 
        
       const { data:res, error } = await authClient.signIn.email({
    email:data.email, 
    password: data.password,
    rememberMe: true, 
    callbackURL: "/", 
});

    } 
    const handelGoogleSignin = async ()=>{
      const data = await authClient.signIn.social({
    provider: "google",
  });
    }
    return (
        <div className='min-h-[82vh] flex bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/60 justify-center items-center px-4 sm:px-6 py-10'>

            <div className='w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-200/60'>

                <h2 className='font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 mb-6 text-center'>
                    Login to Your Account
                </h2>

                <form onSubmit={handleSubmit(handelLoginFun)} className='flex flex-col gap-3.5'>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Email Address
                        </legend>
                        <input
                            type="email"
                            {...register("email",{required:"Email is required"})}
                            className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600 focus:bg-white"
                            placeholder="Type your email"
                        />
                   {errors.email && <p className='text-xs text-red-500 mt-1'>{errors.email.message}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-semibold text-slate-700">
                            Password
                        </legend>
                        <div className="relative">
                            <input
                                type= { isShowpassword ? "text" :"password"}
                                  {...register("password",{required:"Password field is required"})}
                                className="input input-bordered w-full rounded-xl bg-slate-50 border-slate-300 text-slate-900 pr-10 focus:border-blue-600 focus:bg-white"
                                placeholder="Type your password"
                            /> 
                            <span className='absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-slate-800' onClick={() => setisShowpassword(!isShowpassword)}>
                             {  isShowpassword?  <FaEye></FaEye> :<FaEyeSlash></FaEyeSlash>}
                            </span>
                        </div>
                               {errors.password && <p className='text-xs text-red-500 mt-1'>{errors.password.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl font-semibold mt-2 shadow-sm">
                        Login
                    </button>

                </form>

                <div className='flex items-center gap-3 my-5'>
                    <div className='flex-1 h-px bg-slate-200'></div>
                    <p className='text-xs font-medium uppercase tracking-wider text-slate-400'>or</p>
                    <div className='flex-1 h-px bg-slate-200'></div>
                </div>

                <button onClick={handelGoogleSignin} className="btn w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-xl font-semibold flex items-center justify-center gap-2">
                    <FaGoogle className="text-blue-600" />
                    Continue with Google
                </button>

                <p className='text-center mt-6 text-sm text-slate-600'>
                    New here?{' '}
                    <Link className='text-blue-600 hover:underline font-semibold' href={"/register"}>
                        Create an account
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default LoginPage;
