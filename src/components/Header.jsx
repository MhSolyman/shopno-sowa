"use client";
import { products, categories, money } from "@/data/store-data";
import Link from 'next/link';
import React from 'react';
import { useState } from "react";
import Image from 'next/image';


const Header = () => {
    const [cartOpen, setCartOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [cart, setCart] = useState({});
    const cartItems = products.filter(p => cart[p.id]);
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const total = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);
    function add(id) { setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 })); notify(`${products.find(p => p.id === id)?.name} কার্টে যোগ হয়েছে`); }
    return (
        <div>
            <div className="top-promo">ঘরের স্বাদ, সবার জন্য — নির্বাচিত পণ্যে ৫% পর্যন্ত ছাড়! <a href="#offers">অফার দেখুন →</a></div>
            <header className="site-header sticky top-0 z-40 bg-white shadow-sm">
                <div className="container-wide header-main">
                    <button className="mobile-menu-btn" aria-label="মেনু" onClick={() => setMobileMenu(v => !v)}>☰</button>
                    <Link href="/" aria-label="স্বপ্ন ছোঁয়া হোম"><Image src="/logo.png" width={125} height={90} priority alt="স্বপ্ন ছোঁয়া Home Made Food" className="brand-logo" /></Link>
                    <form className="search-form" onSubmit={e => { e.preventDefault(); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="কোন খাবার খুঁজছেন?" aria-label="পণ্য খুঁজুন" />
                        <button aria-label="সার্চ">⌕</button>
                    </form>
                    <button className="account-btn" onClick={() => notify("অ্যাকাউন্ট সুবিধা চালু করতে লগইন সিস্টেম যুক্ত করুন")}>
                        <span className="account-icon">♙</span>
                        <span><b>আমার অ্যাকাউন্ট</b><small>লগইন / রেজিস্টার</small></span>
                    </button>
                    <button className="cart-top" onClick={() => setCartOpen(true)}>
                        <span className="cart-icon">🛒<i>{count.toLocaleString("bn-BD")}</i>
                        </span><span><b>কার্ট</b><small>{money(total)}</small></span>
                    </button>
                </div>
                <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}><div className="container-wide nav-inner">{[["⌂  হোম", "/"], ["সকল পণ্য", "/products"], ["মিষ্টি⌄", "#categories"], ["পিঠা⌄", "#categories"], ["স্ন্যাকস", "#products"], ["বিশেষ অফার", "#offers"], ["আমাদের সম্পর্কে", "#about"], ["যোগাযোগ", "#contact"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMobileMenu(false)}>{label}</a>)}</div></nav>
                <div className="mobile-search"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="কোন খাবার খুঁজছেন?" aria-label="পণ্য খুঁজুন" />
                    <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>⌕</button>
                </div>
            </header>

        </div>
    );
};

export default Header;