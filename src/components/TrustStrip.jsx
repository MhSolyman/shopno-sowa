const benefits = [
  ["♡", "ঘরোয়া ও তাজা খাবার", "স্বাদ আপনাদের জন্য"],
  ["🚚", "দ্রুত ডেলিভারি", "সারা দেশে"],
  ["♢", "নিরাপদ পেমেন্ট", "বিকাশ, নগদ, ক্যাশ"],
  ["♧", "২৪/৭ সাপোর্ট", "আমরা আছি আপনার পাশে"],
];

export default function TrustStrip() {
  return (
    <section className="trust-strip"><div className="container-wide trust-grid">
      {benefits.map(([icon, title, desc]) => <div key={title}><span>{icon}</span><p><b>{title}</b><small>{desc}</small></p></div>)}
    </div></section>
  );
}
