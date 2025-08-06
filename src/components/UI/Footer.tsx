import { FaFacebookF } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";
import { scrollToSectionWithHeaderOffset } from "../../utils/ScrollToSection";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#00695C] to-[#00CFB5] py-16">
      <div className="w-[90%] max-w-screen-2xl mx-auto">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Logo y demas */}
          <div className="flex flex-col gap-3">
            <img
              src="/logo-white.webp"
              alt="Logo"
              title="Logo"
              loading="lazy"
              className="max-w-[200px]"
            />
            <p className="font-montserrat text-white">
              Donde el amor por tu mascota es lo primero
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                className="bg-white text-primary rounded-full p-2 text-2xl hover:bg-primary hover:text-white border border-white"
              >
                <FaFacebookF />
              </button>
              <button
                type="button"
                className="bg-white text-primary rounded-full p-2 text-2xl hover:bg-primary hover:text-white border border-white"
              >
                <IoLogoInstagram />
              </button>
              <button
                type="button"
                className="bg-white text-primary rounded-full p-2 text-2xl hover:bg-primary hover:text-white border border-white"
              >
                <IoLogoTiktok />
              </button>
            </div>
          </div>

          {/* Empresa */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-baloo text-3xl font-bold">
              Empresa
            </h5>
            <div className="flex flex-col gap-2 items-start">
              <button
                onClick={() =>
                  scrollToSectionWithHeaderOffset("section-services")
                }
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                Servicios
              </button>
              <button
                onClick={() =>
                  scrollToSectionWithHeaderOffset("section-promociones")
                }
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                Promociones
              </button>
              <button
                onClick={() =>
                  scrollToSectionWithHeaderOffset("section-resenias")
                }
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                Reseñas
              </button>
              <button
                onClick={() =>
                  scrollToSectionWithHeaderOffset("section-contact")
                }
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                Contacto
              </button>
            </div>
          </div>

          {/* Contacto */}
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-baloo text-3xl font-bold">
              Contáctanos
            </h5>
            <div className="flex flex-col gap-2 items-start">
              <button
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                +51 957-857-789
              </button>
              <button
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                contacto@petshop.com
              </button>
              <button
                type="button"
                className="text-white font-montserrat hover:text-accent-yellow font-medium"
              >
                Lu - Sáb 9 am - 6pm
              </button>
            </div>
          </div>
        </div>
        <div className="w-full bg-gradient-to-r from-white/20 via-white to-white/20 h-1 my-5" />
        <p className="font-montserrat text-white text-center">
          Copyrigtht © 2025 Petshop, Inc. Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
};
export default Footer;
