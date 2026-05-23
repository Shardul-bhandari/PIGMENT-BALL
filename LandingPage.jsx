import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
        <div className="text-2xl font-bold text-indigo-700 tracking-wider">PIGMENT BALL</div>
        <Link 
          to="/login" 
          className="bg-indigo-600 text-white px-8 py-2.5 rounded-full font-medium hover:bg-indigo-700 transition-all shadow-md"
        >
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center mt-32 px-4">
        <h1 className="text-6xl font-extrabold text-slate-900 leading-tight">
          All-in-One Management <span className="text-indigo-600">Simplified.</span>
        </h1>
        <p className="mt-6 text-xl text-slate-600 max-w-2xl">
          Manage your HR, Payroll, Attendance, and Taxes through a single, powerful interface. Built for growth.
        </p>
      </main>
    </div>
  );
};

export default LandingPage;