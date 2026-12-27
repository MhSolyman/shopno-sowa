export default function SectionHeading({ title, href, linkLabel = "সব দেখুন →" }) {
  return <div className="section-heading"><h2>{title}</h2><a href={href}>{linkLabel}</a></div>;
}
