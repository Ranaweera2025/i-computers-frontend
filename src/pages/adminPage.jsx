import { NavLink, Route, Routes } from "react-router-dom";
import { ClipboardList, Package, Star, Users } from "lucide-react";
import AdminProductsPage from "./admin/adminProductsPage";
import AdminAddProductPage from "./admin/adminAddProductPage";
import AdminEditProductPage from "./admin/adminEditProductPage";
import AdminOrdersPage from "./admin/adminOrdersPage";

// Sidebar items (styling/navigation only, same routes as before)
const navItems = [
    { to: "/admin/", label: "Orders", icon: ClipboardList, end: true },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/users", label: "Users", icon: Users },
    { to: "/admin/reviews", label: "Reviews", icon: Star },
];

export default function AdminPage(){
    return(
        <div className="ic-body w-full h-screen flex items-center bg-[#050505] relative overflow-hidden">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Sora:wght@500;600;700&display=swap');
                .ic-body { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }
                .ic-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
            `}</style>

            {/* Ambient purple glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(500px circle at 0% 0%, rgba(139,92,246,0.18), transparent 60%)",
                }}
            />

            {/* Sidebar */}
            <div className="relative w-[72px] md:w-[240px] shrink-0 h-full flex flex-col p-3 md:p-5 text-white">

                {/* Brand */}
                <div className="hidden md:block mb-8 mt-1 px-1">
                    <div className="leading-tight ml-3">
                        <p className="ic-display text-base font-semibold tracking-tight"> I-Computers</p>
                        <p className="text-[11px] text-white/45">Control Panel</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-1.5 mt-2 md:mt-0">
                    {navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            title={label}
                            className={({ isActive }) =>
                                "group flex items-center justify-center md:justify-start gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium border transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300 " +
                                (isActive
                                    ? "text-white bg-violet-500/20 border-violet-400/40 shadow-[0_8px_24px_rgba(139,92,246,0.25)]"
                                    : "text-white/60 border-transparent hover:text-white hover:bg-white/[0.06]")
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon
                                        size={18}
                                        className={isActive ? "text-violet-300" : "text-white/50 group-hover:text-violet-300 transition-colors"}
                                    />
                                    <span className="hidden md:inline">{label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Content */}
            <div className="relative flex-1 min-w-0 h-full py-3 pr-3">
                <div
                    className="w-full h-full rounded-2xl overflow-hidden"
                    style={{
                        border: "1px solid rgba(255,255,255,0.1)",
                        boxShadow: "0 30px 90px rgba(0,0,0,0.6)",
                    }}
                >
                    <Routes>
                        <Route path="/" element ={<AdminOrdersPage/>} />
                        <Route path="/products" element ={<AdminProductsPage/>} />
                        <Route path="/add-product" element ={<AdminAddProductPage/>} />
                        <Route path="/edit-product" element ={<AdminEditProductPage/>} />
                        <Route path="/users" element ={<h1 className="p-6 text-white">Users Dashboard</h1>} />
                        <Route path="/reviews" element ={<h1 className="p-6 text-white">Reviews Dashboard</h1>} />
                    </Routes>
                </div>
            </div>
        </div>
    )
}