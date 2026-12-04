'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({href,children}) => { 
    const pathname = usePathname() ; 
    const isActive = href === pathname
    return <Link href={href}
    className={`text-sm sm:text-base transition-colors pb-1 ${isActive ? "text-blue-600 font-semibold border-b-2 border-blue-600" : "text-slate-600 hover:text-slate-900 font-medium" }`}
    >{children}</Link>
};

export default NavLink;