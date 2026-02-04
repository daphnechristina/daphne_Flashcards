"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function SignInPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen w-full font-fredoka bg-[#F1F1F1] overflow-hidden">
      {/* Left Teal Section with Character */}
      <div className="hidden lg:flex w-1/2 bg-[#36D7B7] relative items-center justify-center rounded-r-[100px]">
        <div className="absolute top-10 left-10">
          <img src="/logored.png" alt="Logo" className="h-10 w-auto" />
        </div>
        <img 
          src="/logo1.png" 
          alt="Mascot" 
          className="w-4/5 h-auto z-10 drop-shadow-[10px_10px_0px_rgba(0,0,0,0.2)]"
        />
        {/* Background decorative curve */}
        <div className="absolute inset-0 bg-white/10 opacity-20 pointer-events-none" style={{ clipPath: 'ellipse(80% 100% at 0% 50%)' }}></div>
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[480px] bg-white border-[3px] border-black rounded-[40px] p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <h1 className="text-4xl font-bold mb-8 text-black">Sign in</h1>
          
          <form className="space-y-5">
            <div>
              <label className="block text-black text-sm mb-2">Enter your username or email address</label>
              <input 
                type="text" 
                placeholder="Username or email address"
                className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-[#EC265F] outline-none transition-colors"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-black">Enter your Password</label>
                <button type="button" className="text-xs font-bold text-slate-400">Show</button>
              </div>
              <input 
                type="password" 
                placeholder="Password"
                className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-[#EC265F] outline-none transition-colors"
              />
              <button type="button" className="text-[#EC265F] text-xs font-bold mt-2 hover:underline">Forgot Password?</button>
            </div>

            <button 
              className="w-full bg-[#EC265F] text-white font-bold py-3 rounded-full border-b-4 border-black/20 active:border-b-0 active:translate-y-1 transition-all"
            >
              Sign in
            </button>
          </form>

          <div className="relative my-8 text-center">
            <span className="bg-white px-4 text-xs font-bold text-slate-400 relative z-10 uppercase">or</span>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200"></div>
          </div>

          <button className="w-full text-black border-2 border-slate-200 py-3 rounded-full flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors">
            <img src="/google.png" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          <button 
            onClick={() => router.push('/signup')}
            className="w-full mt-6 text-sm font-bold text-slate-500 hover:text-black transition-colors"
          >
            New to KonnichiWow? <span className="text-[#EC265F]">Join now</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}