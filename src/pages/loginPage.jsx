import axios from "axios";
import { Cpu, Lock, Mail, ShieldCheck, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
// Put the image in src/assets/ (adjust this path to match your project)
import heroImg from "../assets/RGB_PC_Accessories_Collection.png";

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

    const inputBase = {
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.12)",
    };
    const focusIn = (e) => {
        e.target.style.background = "rgba(255,255,255,0.09)";
        e.target.style.border = "1px solid rgba(165,180,252,0.6)";
        e.target.style.boxShadow = "0 0 0 4px rgba(99,102,241,0.22)";
    };
    const focusOut = (e) => {
        e.target.style.background = inputBase.background;
        e.target.style.border = inputBase.border;
        e.target.style.boxShadow = "none";
    };

	return (
		<div className="ic-body w-full min-h-screen flex justify-center items-center bg-[#07070c] relative overflow-hidden">

  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Sora:wght@500;600;700&display=swap');

    .ic-body { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }
    .ic-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }

    @keyframes floatBlob {
        0% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(10vw, 20vh) scale(1.2); }
        66% { transform: translate(-5vw, 10vh) scale(0.8); }
        100% { transform: translate(5vw, -10vh) scale(1.1); }
    }
    @keyframes heroFloat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-14px); }
    }
    @keyframes glowPulse {
        0%, 100% { opacity: 0.55; transform: scale(1); }
        50% { opacity: 0.85; transform: scale(1.06); }
    }
    .login-blob {
        animation: floatBlob 20s infinite alternate ease-in-out;
        transition: margin 0.1s ease-out;
    }
    .hero-float { animation: heroFloat 7s ease-in-out infinite; }
    .hero-glow { animation: glowPulse 6s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
        .login-blob, .hero-float, .hero-glow { animation: none; }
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
  <div className="absolute inset-0 z-0" style={{ filter: "url(#gooey)", opacity: 0.35 }}>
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

  {/* Depth overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-[#0b0b1e]/70 z-[1]" />

  {/* Subtle dot grid */}
  <div
    className="absolute inset-0 z-[1] opacity-[0.07] pointer-events-none"
    style={{
      backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    }}
  />

  {/* Left side: showcase */}
  <div className="w-[58%] h-screen hidden lg:flex flex-col pl-16 pr-6 xl:pl-24 pt-10 z-10 relative">

    {/* Brand wordmark */}
    <div className="flex items-center gap-3">
      <div
        className="ic-display w-11 h-11 rounded-xl flex items-center justify-center text-xl font-bold text-white"
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6 60%, #ec4899)",
          boxShadow: "0 8px 24px rgba(99,102,241,0.45)",
        }}
      >
        i
      </div>
      <span className="ic-display text-xl font-semibold text-white tracking-tight">
        I-Computers
      </span>
      
    </div>

    <h1 className="ic-display mt-10 text-4xl xl:text-5xl font-bold leading-[1.1] tracking-tight text-white">
      Powering your
      <br />
      <span
        className="bg-clip-text text-transparent"
        style={{ backgroundImage: "linear-gradient(135deg, #a5b4fc, #8b5cf6, #ec4899)" }}
      >
        next build
      </span>
    </h1>

    <p className="text-white/55 text-base mt-4 max-w-md leading-relaxed">
      One dashboard for inventory, orders and customers,
      built for speed, clarity and control.
    </p>

    {/* Hero image */}
    <div className="relative mt-4 flex-1 min-h-0 flex items-center justify-center">
      <div
        className="hero-glow absolute w-[70%] h-[70%] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(236,72,153,0.25) 45%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />
      <img
        src={heroImg}
        alt="RGB gaming monitor, keyboard, mouse, headset, speakers and accessories"
        className="hero-float relative max-h-full w-auto max-w-full scale-[1.3] object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
        draggable={false}
      />
    </div>

    {/* Feature pills */}
    <div className="flex flex-wrap gap-3 pb-10">
      {[
        { icon: Cpu, text: "Live inventory" },
        { icon: Zap, text: "Fast order processing" },
        { icon: ShieldCheck, text: "Secure access" },
      ].map(({ icon: Icon, text }, i) => (
        <div
          key={i}
          className="flex items-center gap-2 pl-2 pr-4 py-2 rounded-full text-white/75 text-sm"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-500/20">
            <Icon size={14} className="text-indigo-300" />
          </span>
          {text}
        </div>
      ))}
    </div>
  </div>

  {/* Login card, right side */}
  <div className="w-full lg:w-[42%] flex justify-center items-center z-10 px-4 py-10">
    <div
      className="w-full max-w-[420px] px-8 sm:px-10 py-12 rounded-[28px] flex flex-col items-center"
      style={{
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        boxShadow: "0 30px 90px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22)",
      }}
    >

      {/* Logo */}
      <div
        className="ic-display w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-2xl font-bold text-white"
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6 60%, #ec4899)",
          boxShadow: "0 10px 30px rgba(99,102,241,0.5)",
        }}
      >
        i
      </div>

      <h1 className="ic-display text-3xl font-semibold text-white mb-1 tracking-tight">
        Welcome back
      </h1>
      <p className="text-white/55 text-sm mb-8">Sign in to I-Computers</p>

      {/* Email */}
      <div className="w-full mb-4 relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-indigo-300 transition">
          <Mail size={18} />
        </span>

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Email address"
          className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all duration-300"
          style={inputBase}
          onFocus={focusIn}
          onBlur={focusOut}
        />
      </div>

      {/* Password */}
      <div className="w-full mb-3 relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-indigo-300 transition">
          <Lock size={18} />
        </span>

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Password"
          type="password"
          className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all duration-300"
          style={inputBase}
          onFocus={focusIn}
          onBlur={focusOut}
        />
      </div>

      {/* Forgot */}
      <p className="mb-6 w-full text-right text-white/50 text-sm">
        <Link to="/forgot-password" className="text-indigo-300 hover:text-white transition">
          Forgot password?
        </Link>
      </p>

      {/* Button */}
      <button
        onClick={handleLogin}
        className="ic-display w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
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
      <p className="text-white/50 text-sm">
        No account?{" "}
        <Link to="/register" className="text-indigo-300 hover:text-white underline underline-offset-4">
          Create one
        </Link>
      </p>
    </div>
  </div>
</div>
	);
}