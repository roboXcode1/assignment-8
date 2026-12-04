import Footer from '@/components/shares/Footer';
import Navber from '@/components/shares/Navber';
import React from 'react';

const MainLayout = ({children}) => {
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
             <Navber></Navber>
             <div className="flex-1">
               {children}
             </div>
              <Footer></Footer>
        </div>
    );
};

export default MainLayout;