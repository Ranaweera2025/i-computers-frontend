import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    function handleLogin(){
        console.log("Email: ", email);
        console.log("Password: ", password);
        //backend localhost:3000/users/login

        axios.post(import.meta.env.VITE_API_URL+"/users/login",{
            email : email,
            password : password
        }).then((response)=>{

            console.log(response.data);
            localStorage.setItem("token" , response.data.token);
            //alert("Login successful!");
            toast.success("Login successful!");
            if(response.data.isAdmin){
                //redirect to admin dashboard
                //window.location.href = "/admin"
                
                navigate("/admin")
            }else{
                //redirect to homepage
                //window.location.href = "/"
                navigate("/")
            }

        }).catch((error)=>{
            //alert(error.response.data.message);
            toast.error(error.response.data.message)
        });
    }

	return (
		<div className="w-full h-screen flex justify-center items-center bg-[url('/login-bg.png')] bg-center bg-cover relative overflow-hidden">

  {/* Gradient overlay for depth */}
  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

  {/* Floating glass orbs */}
  <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

  <div className="w-1/2 hidden md:block" />

  <div className="w-full md:w-1/2 flex justify-center items-center z-10">
    <div
      className="w-[420px] px-10 py-12 rounded-[28px] flex flex-col items-center"
      style={{
        background: "rgba(255, 255, 255, 0.06)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        boxShadow: "0 20px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
      }}
    >

      {/* Logo */}
      <div className="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-white/10 border border-white/20 shadow-inner">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>

      <h1 className="text-3xl font-semibold text-white mb-1 tracking-tight">
        Welcome back
      </h1>
      <p className="text-white/60 text-sm mb-8">Sign in to continue</p>

      {/* Email */}
      <div className="w-full mb-4 relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition">
          {/* icon */}
        </span>

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Email address"
          className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          onFocus={e => {
            e.target.style.background = "rgba(255,255,255,0.12)";
            e.target.style.border = "1px solid rgba(255,255,255,0.35)";
            e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.25)";
          }}
          onBlur={e => {
            e.target.style.background = "rgba(255,255,255,0.07)";
            e.target.style.border = "1px solid rgba(255,255,255,0.15)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Password */}
      <div className="w-full mb-2 relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition">
          {/* icon */}
        </span>

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Password"
          type="password"
          className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          onFocus={e => {
            e.target.style.background = "rgba(255,255,255,0.12)";
            e.target.style.border = "1px solid rgba(255,255,255,0.35)";
            e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.25)";
          }}
          onBlur={e => {
            e.target.style.background = "rgba(255,255,255,0.07)";
            e.target.style.border = "1px solid rgba(255,255,255,0.15)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Forgot */}
      <p className="mb-6 w-full text-center text-white/50 text-[15px] border-b border-white/20 pb-8">
        Forgot password?{" "}
        <Link to="/forgot-password" className="text-indigo-400 hover:text-white underline">
          Reset it
        </Link>
      </p>

      {/* Button */}
      <button
        onClick={handleLogin}
        className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          boxShadow: "0 10px 30px rgba(99,102,241,0.5)",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 15px 40px rgba(99,102,241,0.7)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(99,102,241,0.5)";
        }}
      >
        Sign in
      </button>

      {/* Divider */}
      <div className="w-full flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-white/30 text-xs">or</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Register */}
      <p className="text-white/50 text-[15px]">
        No account?{" "}
        <Link to="/register" className="text-indigo-400 hover:text-white underline">
          Create one
        </Link>
      </p>
    </div>
  </div>
</div>
	);
}
