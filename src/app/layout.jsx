
import Header from "@/components/Header";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  title: "স্বপ্ন ছোঁয়া | Home Made Food",
  description: "ঘরের স্বাদে তৈরি মিষ্টি, পিঠা ও দেশি খাবার।",
  applicationName: "স্বপ্ন ছোঁয়া"
};

export default function RootLayout({ children }) {
  return <html lang="bn" data-theme="shopno">
    <body>
      <Header></Header>
      {children}
      <Footer></Footer>
    </body></html>;

}
