
'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const RegisterPage = () => {
    const { register,
        handleSubmit, formState:{errors}} = useForm()
          const [isShowpassword,setisShowpassword] = useState(false)


    const handelRegisterFun = async (data) => {
       console.log(data) 
       const {email,name,photo,password} = data ;


    const {data: res ,error}  = await authClient.signUp.email({
        name: name, 
    email: email, 
    password: password, 
    image: photo, 
    callbackURL: "/", 
    });
    console.log(res,error)
       if(error){
        alert(error.message)
       }  
       if(res){
        alert("Signup Succussfull")
       } 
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

                    <fieldset className="fieldset relative">
                        <legend className="fieldset-legend">
                            Password
                        </legend>
                        <input
                              type= { isShowpassword ? "text" :"password"}
                              {...register("password",{required:"Password field is required"})}
                            className="input w-full"
                            placeholder="Type your password"
                        />  
                         <span className='absolute right-4 top-4 cursor-pointer' onClick={() => setisShowpassword(!isShowpassword)}>
                                                 {  isShowpassword?  <FaEye></FaEye> :<FaEyeSlash></FaEyeSlash>}
                                                </span>
                        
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
