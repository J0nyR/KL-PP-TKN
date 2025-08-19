import React from 'react';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
  return (
    <div className="bg-gray-100 text-gray-900 font-sans flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};