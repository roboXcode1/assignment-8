
import React from 'react';
import NavLink from './NavLink';
import { FaGraduationCap } from 'react-icons/fa'; 


const Navber = () => {
    return (
        <div className="flex justify-between items-center px-6 py-4">

            {/* Logo */}
            <div className="flex items-center gap-2">
                 <FaGraduationCap className='text-blue-500' size={35} />
                <h2 className="text-2xl ">Skillsphere</h2>
            </div>

            {/* Navigation Links */}
            <ul className="flex items-center gap-6">
                <li>
                    <NavLink href={'/'}>Home</NavLink>
                </li>
                <li>
                    <NavLink href={`/course`}>Course</NavLink>
                </li>
                <li>
                    <NavLink href={'/myProfile'}>My Profile</NavLink>
                </li>
            </ul>

            {/* Authentication Buttons */}
            <div className="flex items-center gap-3">
                <NavLink href={'/login'}>
                     <button className="btn border">Login</button>
                </NavLink>
              <NavLink href={'/register'}>
                   <button className="btn border">Register</button>
              </NavLink>
            </div>

        </div>
    );
};

export default Navber;
