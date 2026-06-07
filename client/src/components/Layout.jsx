import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children, useContainer = true }) => {
  return (
    <main className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Navbar />
      <div className={useContainer ? "flex-1 w-full max-w-7xl mx-auto px-4 lg:px-6 py-6" : "flex-1 w-full"}>
        {children}
      </div>
      <Footer />
    </main>
  );
};

export default Layout;
