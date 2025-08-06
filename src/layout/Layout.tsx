import { useEffect } from "react";
import FloatWhatsapp from "../components/UI/FloatWhatsapp";
import Footer from "../components/UI/Footer";
import Header from "../components/UI/Header";
import Home from "../pages/Home";
import AOS from "aos";
import "aos/dist/aos.css";

const Layout = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <>
      <Header />
      <Home />
      <Footer />
      <FloatWhatsapp />
    </>
  );
};
export default Layout;
