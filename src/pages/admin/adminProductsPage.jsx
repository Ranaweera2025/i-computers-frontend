import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import axios from "axios";
import { BiEdit } from "react-icons/bi";
import LoadingAnimation from "../../components/loadingAnimation";
import ProductDeleteModal from "../../components/productDeleteModal";

// Shared style token (styling only)
const thCls = "text-left font-medium px-5 py-4 text-[11px] text-white/50 whitespace-nowrap";

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [isProductsAreLoaded, setIsProductsAreLoaded] = useState(false);

    useEffect(
        () => {
            if (!isProductsAreLoaded) {
                const token = localStorage.getItem("token");

                axios.get(import.meta.env.VITE_API_URL + "/products", {
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                }).then(
                    (response) => {
                        setProducts(response.data);
                        setIsProductsAreLoaded(true);
                    }
                ).catch(
                    (error) => {
                        console.log(error);
                    }
                );
            }
        },
        [isProductsAreLoaded]
    );

    return (
        <div
            className="ic-body w-full h-full overflow-y-scroll p-4 md:p-6 relative bg-[#050505]"
            style={{ colorScheme: "dark" }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Sora:wght@500;600;700&display=swap');
                .ic-body { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }
                .ic-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
            `}</style>

            {/* Ambient lime glow + dot grid */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(600px circle at 8% 0%, rgba(139,92,246,0.14), transparent 60%), radial-gradient(500px circle at 100% 100%, rgba(139,92,246,0.07), transparent 60%)",
                }}
            />
            <div
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                }}
            />

            {/* Header */}
            <div
                className="sticky top-0 z-20 w-full min-h-[88px] rounded-2xl text-white flex items-center justify-between px-6 py-4 mb-6"
                style={{
                    background: "rgba(10,10,10,0.75)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
            >
                <div className="flex items-center gap-4">
                    
                    <div>
                        <h1 className="ic-display text-lg md:text-xl font-semibold tracking-tight">Products</h1>
                        <p className="text-white/50 text-[13px]">Manage your store inventory with ease</p>
                    </div>
                </div>
                <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl"
                    style={{
                        background: "rgba(139,92,246,0.08)",
                        border: "1px solid rgba(139,92,246,0.3)",
                    }}
                >
                    <span className="text-[13px] text-white/60">Total products</span>
                    <span className="ic-display text-base font-semibold text-violet-300">{products.length}</span>
                </div>
            </div>

            {
                isProductsAreLoaded ?
                    <div
                        className="relative w-full overflow-x-auto rounded-[24px]"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            backdropFilter: "blur(30px)",
                            WebkitBackdropFilter: "blur(30px)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            boxShadow: "0 30px 90px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.12)",
                        }}
                    >
                        <table className="w-full min-w-[1200px] text-[13px] text-white/80">
                            <thead className="bg-white/[0.04]">
                                <tr>
                                    <th className={thCls}>Image</th>
                                    <th className={thCls}>Product ID</th>
                                    <th className={thCls}>Name</th>
                                    <th className={thCls}>Price</th>
                                    <th className={thCls}>Labelled Price</th>
                                    <th className={thCls}>Brand</th>
                                    <th className={thCls}>Model</th>
                                    <th className={thCls}>Category</th>
                                    <th className={thCls}>Availability</th>
                                    <th className={thCls}>Stock</th>
                                    <th className={thCls}>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    products.map((item) => {
                                        return (
                                            <tr
                                                key={item.productId}
                                                className="border-t border-white/10 hover:bg-violet-500/[0.06] transition-colors duration-200"
                                            >
                                                <td className="px-5 py-4">
                                                    <img
                                                        src={item.images[0]}
                                                        alt={item.name}
                                                        className="w-16 h-16 object-cover rounded-xl border border-white/15 bg-white/10"
                                                    />
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="inline-block rounded-lg bg-white/[0.07] border border-white/10 px-2.5 py-1 text-[11px] font-medium text-white/70">
                                                        {item.productId}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="font-medium text-white">{item.name}</div>
                                                </td>

                                                <td className="ic-display px-5 py-4 font-semibold text-violet-300 whitespace-nowrap">
                                                    Rs. {item.price}
                                                </td>

                                                <td className="px-5 py-4 text-white/40 line-through whitespace-nowrap">
                                                    Rs. {item.labelledPrice}
                                                </td>

                                                <td className="px-5 py-4 text-white/75">
                                                    {item.brand || "-"}
                                                </td>

                                                <td className="px-5 py-4 text-white/60">
                                                    {item.model || "-"}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="inline-block rounded-full border border-white/20 bg-white/[0.06] text-white/80 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap">
                                                        {item.category}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-block rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                                                            item.isAvailable
                                                                ? "bg-violet-500/15 text-violet-300 border-violet-400/40"
                                                                : "bg-red-500/15 text-red-300 border-red-400/30"
                                                        }`}
                                                    >
                                                        {item.isAvailable ? "Available" : "Unavailable"}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="ic-display font-semibold text-white">{item.stock}</span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <ProductDeleteModal
                                                            product={item}
                                                            refresh={() => {
                                                                setIsProductsAreLoaded(false);
                                                            }}
                                                        />
                                                        <Link
                                                            to="/admin/edit-product"
                                                            state={item}
                                                            className="group w-9 h-9 rounded-xl border border-violet-400/40 bg-violet-500/10 flex items-center justify-center hover:bg-violet-500 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
                                                        >
                                                            <BiEdit className="text-lg text-violet-300 group-hover:text-white cursor-pointer transition-colors" />
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                    :
                    <div className="relative">
                        <LoadingAnimation />
                    </div>
            }

            <Link
                to="/admin/add-product"
                className="fixed bottom-8 right-8 z-30 w-[64px] h-[64px] flex justify-center items-center text-white text-2xl rounded-2xl hover:scale-105 hover:-translate-y-0.5 transition-transform duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    boxShadow: "0 15px 40px rgba(139,92,246,0.45), inset 0 1px 0 rgba(255,255,255,0.5)",
                }}
                aria-label="Add product"
            >
                <FaPlus />
            </Link>
        </div>
    );
}