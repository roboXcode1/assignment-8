'use client'
import React, { useState } from 'react';
import NavLink from './NavLink';
import { FaBars, FaGraduationCap, FaTimes } from 'react-icons/fa'; 
import { authClient } from '@/lib/auth-client';


const Navber = () => { 
    const { data: session ,isPending } = authClient.useSession()  
    const user  = session?.user
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    console.log(session)
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
            <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3.5">

                {/* Logo */}
                <NavLink href={'/'}>
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                            <FaGraduationCap size={20} />
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Skillsphere</h2>
                    </div>
                </NavLink>

                {/* Desktop Navigation Links */}
                <ul className="hidden md:flex items-center gap-8">
                    <li>
                        <NavLink href={'/'}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink href={`/course`}>Courses</NavLink>
                    </li>
                    <li>
                        <NavLink href={'/myProfile'}>My Profile</NavLink>
                    </li>
                </ul>

                {/* Desktop Authentication Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    { isPending? <span className="text-sm text-slate-500">Loading...</span> : user ? (
                        <>
                            <p className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-700">{user.name}</p>
                           
                            <NavLink href={'/register'}>
                                <button className="btn btn-sm sm:btn-md bg-slate-900 hover:bg-slate-800 text-white border-none rounded-xl" onClick={async () => await authClient.signOut()}>Log Out</button>
                            </NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink href={'/login'}>
                                <button className="btn btn-sm sm:btn-md btn-ghost text-slate-700 hover:bg-slate-100 rounded-xl">Login</button>
                            </NavLink>
                            <NavLink href={'/register'}>
                                <button className="btn btn-sm sm:btn-md bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl shadow-sm">Register</button>
                            </NavLink>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="btn btn-ghost btn-sm text-slate-700 md:hidden"
                >
                    {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>

            </div>

            {/* Mobile Dropdown Menu */}
            {isMenuOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-4 md:hidden">
                    <ul className="flex flex-col gap-3" onClick={() => setIsMenuOpen(false)}>
                        <li>
                            <NavLink href={'/'}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink href={`/course`}>Courses</NavLink>
                        </li>
                        <li>
                            <NavLink href={'/myProfile'}>My Profile</NavLink>
                        </li>
                    </ul>

                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                        { isPending? <span className="text-sm text-slate-500">Loading...</span> : user ? (
                            <>
                                <p className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 w-full">{user.name}</p>
                               
                                <NavLink href={'/register'}>
                                    <button className="btn btn-sm bg-slate-900 hover:bg-slate-800 text-white border-none rounded-xl" onClick={async () => { setIsMenuOpen(false); await authClient.signOut(); }}>Log Out</button>
                                </NavLink>
                            </>
                        ) : (
                            <>
                                <NavLink href={'/login'}>
                                    <button className="btn btn-sm btn-ghost border border-slate-300 text-slate-700 rounded-xl" onClick={() => setIsMenuOpen(false)}>Login</button>
                                </NavLink>
                                <NavLink href={'/register'}>
                                    <button className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl" onClick={() => setIsMenuOpen(false)}>Register</button>
                                </NavLink>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navber;
