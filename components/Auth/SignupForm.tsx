"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen w-full font-fredoka bg-[#F1F1F1] overflow-hidden">
      {/* Left Teal Section (Same as Sign In) */}
      <div className="hidden lg:flex w-1/2 bg-[#36D7B7] relative items-center justify-center rounded-r-[100px]">
        <div className="absolute top-10 left-10">
          <img src="/logored.png" alt="Logo" className="h-10 w-auto" />
        </div>
        <img src="/logo1.png" alt="Mascot" className="w-4/5 h-auto z-10 drop-shadow-[10px_10px_0px_rgba(0,0,0,0.2)]" />
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[520px] bg-white border-[3px] border-black rounded-[40px] p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <h1 className="text-4xl font-bold mb-8 text-black">Sign up</h1>
          
          <form className="space-y-5">
            <div>
              <label className="block text-sm text-black mb-2">Email address</label>
              <input type="email" placeholder="Email address" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-black mb-2">Username</label>
                <input type="text" placeholder="Username" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-sm text-black mb-2">Contact Number</label>
                <input type="text" placeholder="Contact Number" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-black">Password</label>
                <button type="button" className="text-xs font-bold text-slate-400">Show</button>
              </div>
              <input type="password" placeholder="Password" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none" />
            </div>

            <button className="w-full bg-[#EC265F] text-white font-bold py-3 rounded-full border-b-4 border-black/20 hover:brightness-105 transition-all">
              Sign up
            </button>
          </form>

          <div className="relative my-6 text-center">
            <span className="bg-white px-4 text-xs font-bold text-slate-400 relative z-10 uppercase">or</span>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200"></div>
          </div>

          <button className="w-full border-2 border-slate-200 py-3 rounded-full text-black flex items-center justify-center gap-3 hover:bg-slate-50">
            <img src="/google.png" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          <button 
            onClick={() => router.push('/login')}
            className="w-full mt-6 text-sm font-bold text-[#EC265F] hover:underline"
          >
            Already on KonnichiWow? Sign in
          </button>
        </motion.div>
      </div>
    </div>
  );
}