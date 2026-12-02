import axios from "axios";
import { Cpu, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    // Static random blob layout, generated once per mount
    const blobsData = useMemo(() => {
        return Array.from({ length: 6 }).map(() => ({
            size: Math.random() * 200 + 150,
            left: Math.random() * 80 + 10,
            top: Math.random() * 80 + 10,
            animationDelay: Math.random() * -20,
            animationDuration: Math.random() * 15 + 15,
        }));
    }, []);

    const blobRefs = useRef([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            // Subtle parallax on each blob
            blobRefs.current.forEach((blob, index) => {
                if (blob) {
                    const speed = (index + 1) * 20;
                    blob.style.marginLeft = `${x * speed}px`;
                    blob.style.marginTop = `${y * speed}px`;
                }
            });
        };

        document.addEventListener("mousemove", handleMouseMove);
        return () => document.removeEventListener("mousemove", handleMouseMove);
    }, []);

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
		<div className="w-full h-screen flex justify-center items-center bg-[#050505] relative overflow-hidden">

  <style>{`
    @keyframes floatBlob {
        0% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(10vw, 20vh) scale(1.2); }
        66% { transform: translate(-5vw, 10vh) scale(0.8); }
        100% { transform: translate(5vw, -10vh) scale(1.1); }
    }
    .login-blob {
        animation: floatBlob 20s infinite alternate ease-in-out;
        transition: margin 0.1s ease-out;
    }
  `}</style>

  {/* Gooey filter definition */}
  <svg className="absolute w-0 h-0">
    <defs>
      <filter id="gooey">
        <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
        <feColorMatrix
          in="blur"
          mode="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>
  </svg>

  {/* Liquid metal blob background */}
  <div className="absolute inset-0 z-0" style={{ filter: "url(#gooey)", opacity: 0.6 }}>
    {blobsData.map((data, index) => (
      <div
        key={index}
        ref={(el) => (blobRefs.current[index] = el)}
        className="login-blob absolute rounded-full"
        style={{
          width: `${data.size}px`,
          height: `${data.size}px`,
          left: `${data.left}%`,
          top: `${data.top}%`,
          background: "linear-gradient(135deg, #e0e0e0, #6366f1)",
          filter: "blur(20px)",
          boxShadow: "inset -10px -10px 20px rgba(0,0,0,0.5), 10px 10px 30px rgba(255,255,255,0.15)",
          animationDelay: `${data.animationDelay}s`,
          animationDuration: `${data.animationDuration}s`,
        }}
      />
    ))}
  </div>

  {/* Gradient overlay for depth */}
  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-[1]" />

  {/* Branding side */}
  <div className="w-1/2 h-full hidden md:flex flex-col justify-center pl-20 pr-12 z-10 relative">

    {/* Eyebrow badge */}
    <div
      className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 text-xl font-medium text-white/70 tracking-wide"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.15)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Sparkles size={24} className="text-indigo-400 text-2xl" />
      I-Computers Control Panel
    </div>

    <h1 className="font-extrabold text-2xl leading-[0.95] tracking-tight">
      <span className="text-white">POWERING</span>
      <br />
      <span
        className="bg-clip-text text-transparent text-4xl font-extrabold"
        style={{ backgroundImage: "linear-gradient(135deg, #a5b4fc, #8b5cf6, #6366f1)" }}
      >
        YOUR NEXT
      </span>
    </h1>

    <p className="text-white/50 text-base mt-6 max-w-sm leading-relaxed">
      One dashboard for inventory, orders and customers —
      built for speed, clarity and control.
    </p>

    {/* Feature highlights */}
    <div className="mt-10 flex flex-col gap-4">
      {[
        { icon: Cpu, text: "Real-time inventory & product control" },
        { icon: Zap, text: "Lightning-fast order processing" },
        { icon: ShieldCheck, text: "Enterprise-grade secure access" },
      ].map(({ icon: Icon, text }, i) => (
        <div key={i} className="flex items-center gap-3 text-white/70 text-sm">
          <span
            className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <Icon size={16} className="text-indigo-300" />
          </span>
          {text}
        </div>
      ))}
    </div>

    {/* Divider + subtle stat row */}
   <div className="mt-12 pt-8 flex items-center gap-10 border-t border-white/10">
      <div>
        <p className="text-white text-2xl font-bold">10k+</p>
        <p className="text-white/40 text-xs mt-1">Products managed</p>
      </div>
      <div>
        <p className="text-white text-2xl font-bold">99.9%</p>
        <p className="text-white/40 text-xs mt-1">Uptime</p>
      </div>
      <div>
        <p className="text-white text-2xl font-bold">24/7</p>
        <p className="text-white/40 text-xs mt-1">Support</p>
      </div>
    </div>
  </div>

  {/* Login card, right side */}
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
