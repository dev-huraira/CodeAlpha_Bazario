import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

const PageTransition = ({ children }) => {
  const [className, setClassName] = useState("page-enter");

  useEffect(() => {
    const timer = setTimeout(() => {
      setClassName("page-enter-active");
    }, 20);
    return () => clearTimeout(timer);
  }, []);

  return <div className={className}>{children}</div>;
};

const Layout = ({ children, useContainer = true }) => {
  const location = useLocation();

  return (
    <main className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Navbar />
      <div className={useContainer ? "flex-1 w-full max-w-7xl mx-auto px-4 lg:px-6 py-6" : "flex-1 w-full"}>
        <PageTransition key={location.pathname}>
          {children}
        </PageTransition>
      </div>
      <Footer />
      <ScrollToTop />
    </main>
  );
};


export default Layout;
