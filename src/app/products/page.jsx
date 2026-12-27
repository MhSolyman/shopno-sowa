'use client'
import ProductsCardTwo from "@/components/ProductsCardTwo";
import { useState, useEffect } from "react";

const Products = () => {
    const [productss, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/products')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => console.error(err));
    }, []);

    if (loading) return <p>Loading...</p>;
    return (
        <div id="home" className="container-wide product-grid ">
            {productss.map(data => <ProductsCardTwo key={data.product_id} product={data} />)}

        </div>
    );
};

export default Products;