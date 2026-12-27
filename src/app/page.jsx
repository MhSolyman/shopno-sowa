"use client";

import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { money } from "@/data/store-data";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import TrustStrip from "@/components/TrustStrip";
import Product from "@/components/Product";

export default function Home() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([
    { name: "all", label: "সব পণ্য", image: "/products/category-misti.webp" }
  ]);


  useEffect(() => {
    fetch('http://localhost:5000/category')
      .then(res => res.json())
      .then(data => {
        const databaseCategories = data.map(item => ({

          id: item.category_id,
          name: item.category_name,
          label: item.category_name,
          // এখানে category_Image এর বদলে ছোট হাতের category_image দেওয়া হয়েছে
          image: item.category_image || "/products/category-misti.webp"
        }));

        setCategories([
          { name: "all", label: "সব পণ্য", image: "/products/category-misti.webp" },
          ...databaseCategories
        ]);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);










  useEffect(() => {
    fetch('http://localhost:5000/products')
      .then(res => res.json())
      .then(data => {
        // ডাটাবেজের ফিল্ডের সাথে আপনার ফ্রন্টএন্ডের আগের ফরম্যাট ম্যাচ করা
        const databaseProducts = data.map(item => ({
          id: item.product_id,                  // product_id -> id
          name: item.product_name,              // product_name -> name
          category: item.category_id,           // category_id -> category
          price: Number(item.price),            // সংখ্যায় কনভার্ট করার জন্য
          details: item.details || "",          // details ফিল্ড
          image: item.product_image || "/products/roshogolla.webp" // product_image -> image
        }));

        setProducts(databaseProducts);
        setLoading(false);
      })
      .catch(err => {
        console.error("প্রোডাক্ট আনতে সমস্যা হয়েছে:", err);
        setLoading(false);
      });
  }, []); // খালি অ্যারে দেওয়ার কারণে শুধুমাত্র পেজ লোডে একবার রান হবে


  const [category, setCategory] = useState("সব");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");

  const [subscribed, setSubscribed] = useState(false);
  const filtered = useMemo(() => products.filter(p => (category === "সব" || p.category === category) && `${p.name} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase())), [category, search]);
  const cartItems = products.filter(p => cart[p.id]);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  function notify(message) { setToast(message); window.setTimeout(() => setToast(""), 2400); }
  function add(id) { setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 })); notify(`${products.find(p => p.id === id)?.name} কার্টে যোগ হয়েছে`); }
  function changeQty(id, delta) { setCart(old => { const next = (old[id] || 0) + delta; const copy = { ...old }; if (next <= 0) delete copy[id]; else copy[id] = next; return copy; }); }
  if (loading) return <p>Loading...</p>;
  return <main>

    <section id="home" className="container-wide hero-section">
      <div className="hero-copy"><Image src="/logo.png" width={205} height={140} alt="স্বপ্ন ছোঁয়া" className="hero-logo" />
        <h1>ঘরের স্বাদে,<br /><em>সবার জন্য…</em></h1>
        <p>প্রতিটি খাবারে ভালোবাসার ছোঁয়া</p>
        <a href="#products" className="order-btn">এখনই অর্ডার করুন <b>➜</b>
        </a>
      </div>
      <div className="hero-photo"><Image src="/products/hero-food.webp" alt="বাংলার ঐতিহ্যবাহী মিষ্টি ও পিঠা" fill priority sizes="(max-width: 700px) 100vw, 60vw" />
      </div>
      <div className="hero-benefits"><div>
        <span>♨</span><b>ঘরোয়া<br />উপকরণ</b>
      </div>
        <div>
          <span>✓</span><b>নিরাপদ ও<br />স্বাস্থ্যকর</b>
        </div>
        <div>
          <span>🚚</span><b>সারা দেশে<br />ডেলিভারি</b>
        </div>
        <div>
          <span>♡</span><b>গ্রাহক সন্তুষ্টি<br />আমাদের লক্ষ্য</b>
        </div>
      </div>
    </section>
    <section id="offers" className="container-wide offer-row">
      <div className="delivery-banner">
        <span className="delivery-art">♧</span>
        <div>
          <h2>সারা দেশে হোম ডেলিভারি</h2>
          <p>আপনার প্রিয় খাবার পৌঁছে যাবে<br />আপনার দোরগোড়ায়।</p>
        </div>
      </div>
      <div className="discount-banner">
        <div>
          <small>বিশেষ অফার</small>
          <h2>৫% পর্যন্ত ছাড়</h2><p>নির্বাচিত মিষ্টি ও পিঠায়</p>
          <a href="#products">এখনই কিনুন</a>
        </div>
        <Image src="/products/offer-food.webp" alt="বিশেষ মিষ্টির আয়োজন" fill sizes="50vw" />
        <span className="limited">Limited<br />Time</span>
      </div>
    </section>

    <section id="categories" className="container-wide section-block categories-section">
      <SectionHeading title="ক্যাটাগরি সমূহ" href="#products" />
      <div className="category-grid">
        {categories.map(c =>
          <CategoryCard key={c.name} category={c} selected={category === c.name} onSelect={(name) => { setCategory(name); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }} />)}
      </div>
    </section>


    <section id="products" className="container-wide section-block"><SectionHeading title="আমাদের জনপ্রিয় পণ্য" href="#categories" />
      <div className="product-grid">{products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} onAdd={add} money={money} />)}
      </div>{products.length === 0 && <p className="empty-result">কোনো পণ্য পাওয়া যায়নি। অন্য নামে খুঁজে দেখুন।</p>}
    </section>



    <TrustStrip />


    <div className={`drawer-overlay ${cartOpen ? "show" : ""}`} onClick={() => setCartOpen(false)} /><aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-label="শপিং কার্ট"><div className="drawer-title"><h2>আপনার শপিং কার্ট</h2><button onClick={() => setCartOpen(false)}>✕</button></div><div className="cart-scroll">{cartItems.length ? cartItems.map(p => <div className="cart-line" key={p.id}><Image src={p.image} width={64} height={64} alt={p.name} /><div className="cart-product"><b>{p.name}</b><small>{money(p.price)}</small><div><button onClick={() => changeQty(p.id, -1)}>−</button><span>{cart[p.id].toLocaleString("bn-BD")}</span><button onClick={() => changeQty(p.id, 1)}>+</button></div></div><b>{money(p.price * cart[p.id])}</b></div>) : <div className="cart-empty"><span>🛒</span><b>আপনার কার্ট এখনো খালি</b><p>পছন্দের খাবার কার্টে যোগ করুন।</p></div>}</div><div className="drawer-bottom"><p><span>সাবটোটাল</span><b>{money(total)}</b></p><small>ডেলিভারি চার্জ চেকআউটের সময় যোগ হবে।</small><button onClick={() => count ? notify("ডেমো অর্ডার প্রস্তুত! লাইভ অর্ডারের জন্য backend যুক্ত করতে হবে।") : notify("আগে পছন্দের খাবার কার্টে যোগ করুন")}>অর্ডার সম্পন্ন করুন →</button></div></aside>
    {toast && <div role="status" className="toast-message">{toast}</div>}
  </main>;
}
