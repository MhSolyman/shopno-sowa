"use client";

import { useState, useEffect, use } from "react";

export default function ProductPage({ params }) {
    // Client Component-এ params আনবক্স করার সঠিক নিয়ম
    const { ProductId } = use(params);

    const [products, setProducts] = useState("")


    useEffect(() => {
        // আইডিটি সঠিক ফরম্যাটে আছে কিনা তা নিশ্চিত করা


        fetch(`http://localhost:5000/products/${ProductId}`)
            .then((res) => {
                if (!res.ok) throw new Error('প্রোডাক্টটি খুঁজে পাওয়া যায়নি!');
                return res.json();
            })
            .then((data) => {
                setProducts(data);

            })
            .catch((err) => {
                console.log(err)

            });
    }, [ProductId]);











    let product = null;
    let error = null;
    const [qty, setQty] = useState(1);

    const image =
        "https://images.unsplash.com/photo-1793641695629-18f8967d1c65?w=500&auto=format&fit=crop&q=60";

    const changeQty = (value) => {
        setQty((prev) => Math.max(1, prev + value));
    };

    return (<div>
        <main
            style={{
                maxWidth: "1190px",
                margin: "auto",
                padding: "20px",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <div
                style={{
                    fontSize: "13px",
                    color: "#626a75",
                    marginBottom: "16px",
                }}
            >
                ⌂ হোম › মিষ্টি › রসগোল্লা
            </div>

            <section
                style={{
                    display: "grid",
                    gridTemplateColumns: "450px 1fr 280px",
                    gap: "25px",
                }}
            >
                {/* Gallery */}
                <div>
                    <div style={{ position: "relative" }}>
                        <img
                            src={products.product_image}
                            alt="রসগোল্লা"
                            style={{
                                width: "100%",
                                height: "380px",
                                objectFit: "cover",
                                borderRadius: "10px",
                            }}
                        />

                        <span
                            style={{
                                position: "absolute",
                                top: "10px",
                                left: "10px",
                                background: "#e53935",
                                color: "#fff",
                                padding: "6px 12px",
                                borderRadius: "20px",
                            }}
                        >
                            বেস্ট সেলার
                        </span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "10px",
                        }}
                    >
                        {[1, 2, 3, 4].map((item) => (
                            <img
                                key={item}
                                src={image}
                                alt="thumb"
                                style={{
                                    width: "90px",
                                    height: "80px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Product Details */}
                <div>
                    <p
                        style={{
                            color: "#006b3d",
                            fontWeight: "bold",
                        }}
                    >
                        মিষ্টি
                    </p>

                    <h1 style={{ margin: "5px 0" }}>{products.product_name}</h1>

                    <div
                        style={{
                            color: "#f7a900",
                            marginBottom: "10px",
                        }}
                    >
                        ★★★★★
                        <span
                            style={{
                                color: "#555",
                                marginLeft: "6px",
                            }}
                        >
                            4.8 (120 রিভিউ)
                        </span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        <h2
                            style={{
                                color: "#006b3d",
                                margin: 0,
                            }}
                        >
                            {products.price
                            }
                        </h2>

                        <span
                            style={{
                                textDecoration: "line-through",
                                color: "#777",
                            }}
                        >
                            ৳180
                        </span>

                        <span
                            style={{
                                background: "#e53935",
                                color: "#fff",
                                padding: "4px 10px",
                                borderRadius: "20px",
                            }}
                        >
                            17% ছাড়
                        </span>
                    </div>

                    <p
                        style={{
                            lineHeight: "1.8",
                            color: "#555",
                            marginTop: "15px",
                        }}
                    >
                        {products.details}
                    </p>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            marginTop: "20px",
                        }}
                    >
                        <button
                            onClick={() => changeQty(-1)}
                            style={{
                                width: "40px",
                                height: "40px",
                            }}
                        >
                            -
                        </button>

                        <span
                            style={{
                                minWidth: "40px",
                                textAlign: "center",
                                fontWeight: "bold",
                            }}
                        >
                            {qty}
                        </span>

                        <button
                            onClick={() => changeQty(1)}
                            style={{
                                width: "40px",
                                height: "40px",
                            }}
                        >
                            +
                        </button>
                    </div>

                    <button
                        style={{
                            width: "100%",
                            marginTop: "20px",
                            height: "50px",
                            border: 0,
                            borderRadius: "8px",
                            background: "#ff4b10",
                            color: "#fff",
                            fontWeight: "bold",
                            cursor: "pointer",
                        }}
                    >
                        🛒 কার্টে যোগ করুন
                    </button>

                    <button
                        style={{
                            width: "100%",
                            marginTop: "10px",
                            height: "50px",
                            border: "1px solid #006b3d",
                            borderRadius: "8px",
                            background: "#fff",
                            color: "#006b3d",
                            fontWeight: "bold",
                            cursor: "pointer",
                        }}
                    >
                        এখনই অর্ডার করুন
                    </button>
                </div>

                {/* Sidebar */}
                <div
                    style={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px",
                    }}
                >
                    <h3>প্রোডাক্টের বিশেষত্ব</h3>

                    <p>✓ তাজা ও খাঁটি উপকরণ</p>
                    <p>✓ কোনো প্রিজারভেটিভ নেই</p>
                    <p>✓ স্বাস্থ্যসম্মতভাবে তৈরি</p>
                    <p>✓ বিশেষ যত্নে তৈরি</p>

                    <hr />

                    <h3>ডেলিভারি তথ্য</h3>

                    <p>🚚 ঢাকা শহরে ১-২ দিন</p>
                    <p>🚚 সারা দেশে ২-৪ দিন</p>
                    <p>৳ ডেলিভারি চার্জ ৬০ টাকা</p>
                </div>
            </section>
        </main>

    </div>
    );
}