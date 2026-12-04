import Footer from '@/components/shares/Footer';
import Navber from '@/components/shares/Navber';
import React from 'react';

const MainLayout = ({children}) => {
    return (
        <div>
             <Navber></Navber>
             {children}
              <Footer></Footer>
        </div>
    );
};

export default MainLayout;