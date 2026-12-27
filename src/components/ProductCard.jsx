import Image from "next/image";
import Link from 'next/link';

export default function ProductCard({ product, onAdd, money }) {
  const { id, name, image, badge, price, old } = product;
  return (
    <article className="product-card">
      <div className="product-image">
        {badge && <span className="product-badge">{badge}</span>}
        <Image src={image} alt={name} fill sizes="(max-width: 700px) 50vw, 20vw" />
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p><b>{money(price)}</b>{old && <del>{money(old)}</del>}</p>
        <button onClick={() => onAdd(id)}>🛒 &nbsp;অর্ডার করুন</button>
      </div>
      <div className="product-info"> <Link href={`/products/${id}`}> <button className='py-5' >বিস্তারিত</button></Link></div>

    </article>
  );
}
