"use client";
import { useState } from "react";
import Image from "next/image";

const Footer = () => {
    const [email, setEmail] = useState("");
    // ❌ আগে এই স্টেটটি মিসিং ছিল, যার কারণে কোড ক্র্যাশ করছিল
    const [subscribed, setSubscribed] = useState(false);

    return (
        <div>
            <footer id="about" className="site-footer">
                <div className="container-wide footer-grid">
                    <div>
                        <Image
                            src="/logo.png"
                            width={120}
                            height={90}
                            alt="স্বপ্ন ছোঁয়া"
                            className="footer-logo"
                        />
                        <p>আসল মিষ্টি করি, যত্নে তৈরি খাবারের স্বাদ পৌঁছে দিই আপনাদের কাছে। স্বপ্ন ছোঁয়া — ঘরের স্বাদ, সবার জন্য।</p>
                    </div>
                    <div>
                        <h3>দ্রুত লিংক</h3>
                        <a href="/">হোম</a>
                        <a href="#products">সকল পণ্য</a>
                        <a href="#categories">মিষ্টি</a>
                        <a href="#categories">পিঠা</a>
                        <a href="#contact">যোগাযোগ</a>
                    </div>
                    <div>
                        <h3>আমাদের সাথে থাকুন</h3>
                        <p className="socials">
                            <a href="#contact">f</a>
                            <a href="#contact">▶</a>
                            <a href="#contact">◎</a>
                            <a href="#contact">♪</a>
                        </p>
                    </div>
                    <div id="contact">
                        <h3>নিউজলেটার</h3>
                        <p>নতুন পণ্য ও অফারের খবর পেতে</p>
                        <form className="subscribe-form" onSubmit={e => { e.preventDefault(); setSubscribed(true); setEmail(""); }}>
                            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="আপনার ইমেইল লিখুন" />
                            <button>সাবস্ক্রাইব করুন</button>
                        </form>
                        {subscribed && <small className="subscribed">ধন্যবাদ! সাবস্ক্রিপশন গ্রহণ করা হয়েছে।</small>}
                    </div>
                </div>
                <div className="copyright">
                    <div className="container-wide">
                        © ২০২৫ স্বপ্ন ছোঁয়া Home Made Food. সর্বস্বত্ব সংরক্ষিত।
                        <span>প্রাইভেসি নীতি　|　শর্তাবলি　|　যোগাযোগ</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
