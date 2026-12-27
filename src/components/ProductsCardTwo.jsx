import Link from 'next/link';
import React from 'react';
import Image from "next/image";

const ProductsCardTwo = ({ product }) => {
    const { product_name, category_name, price, product_id, details, product_image } = product;
    return (
        <div className=''>
            <div className=''>

                <article className="product-card">
                    <div className="product-image">

                        <Image alt='aa' src={product_image} fill sizes="(max-width: 700px) 50vw, 20vw" />
                    </div>
                    <div className="product-info">
                        <h3>{product_name}</h3>
                        <p><b>{price}</b></p>
                        <button>🛒 অর্ডার করুন</button>

                    </div>
                    <div className="product-info"> <Link href={`/products/${product_id}`}> <button className='py-5' >বিস্তারিত</button></Link></div>


                </article>
            </div>
        </div>
    );
};

export default ProductsCardTwo;
