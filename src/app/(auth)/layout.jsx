import Footer from '@/components/shares/Footer';
import Navber from '@/components/shares/Navber';
import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div>
            <Navber>
            </Navber> 
            {children}
            
        </div>
    );
};

export default AuthLayout;