import React from 'react';

const Product = ({ product, onAdd, money }) => {
    const { product_name, category_name, price } = product;

    return (
        <article className="product-card">
            <div className="product-image">


            </div>
            <div className="product-info">
                <h3>{product_name}</h3>
                <p><b>৳ {price}</b></p>
                <button onClick={() => onAdd(id)}>🛒 &nbsp;অর্ডার করুন</button>
            </div>
        </article>
    );
};

export default Product;