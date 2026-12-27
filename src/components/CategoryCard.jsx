import Image from "next/image";

export default function CategoryCard({ category, selected, onSelect }) {
  console.log(category)
  return (
    <button type="button" className={`category-item ${selected ? "selected" : ""}`} onClick={() => onSelect(category.name)}>
      <span className="category-image"><Image src={category.image} alt={category.label} fill sizes="100px" /></span>
      <b>{category.label}</b>
    </button>
  );
}
