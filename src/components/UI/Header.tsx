import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { openWhatsApp } from "../../utils/openWhatsapp";
import { scrollToSectionWithHeaderOffset } from "../../utils/ScrollToSection";
import { RiMenuAddFill } from "react-icons/ri";

// Secciones de la pagina
const sectionLinks = [
  {
    name: "Servicios",
    section: "section-services",
  },
  {
    name: "Promociones",
    section: "section-promociones",
  },
  {
    name: "Reseñas",
    section: "section-resenias",
  },
  {
    name: "Contacto",
    section: "section-contact",
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`w-full py-4 fixed top-0 z-40 transition-colors duration-300 ${
          isScrolled ? "bg-primary" : "bg-transparent"
        }`}
      >
        <div className="w-[90%] max-w-screen-2xl mx-auto flex justify-between">
          {/* Logo */}
          <button type="button" className="max-w-[140px]">
            <img
              src="/logo-white.webp"
              alt="Logo Petchop"
              title="Logo Petshop"
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </button>

          {/* Opciones */}
          <nav className="hidden lg:flex gap-4 items-center">
            {sectionLinks.map((link, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollToSectionWithHeaderOffset(link.section)}
                className="font-baloo text-white font-normal text-lg hover:text-accent-yellow active:scale-95 duration-150"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Ubicación y reservar */}
          <div className="hidden lg:flex gap-4 items-center">
            <button
              type="button"
              className="border border-accent-yellow bg-accent-yellow/20 text-white text-xl p-2 rounded-full"
            >
              <FaMapMarkerAlt />
            </button>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  "Hola me gustaría reservar un servicio veterinario"
                )
              }
              className="border border-accent-yellow bg-accent-yellow/20 text-white rounded-md py-1 px-4 font-baloo font-semibold text-lg"
            >
              Reservar
            </button>
          </div>

          <button onClick={toggleMenu} className="text-white text-2xl lg:hidden">
            <RiMenuAddFill />
          </button>
        </div>
      </header>

      <div
        onClick={toggleMenu}
        className={`fixed inset-0 bg-black/90 z-[9999] duration-300 transition-all ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      />

      <div
        className={`fixed inset-0 bg-primary z-[9999] w-[80vw] px-5 py-10 delay-300 flex flex-col gap-5 duration-300 transition-all ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="max-w-[140px]">
          <img
            src="/logo-white.webp"
            alt="Logo Petchop"
            title="Logo Petshop"
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>

        <nav className="flex flex-col items-start gap-2">
          {sectionLinks.map((link, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToSectionWithHeaderOffset(link.section)}
              className="font-baloo text-white font-normal text-lg hover:text-accent-yellow active:scale-95 duration-150"
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="flex gap-4 items-center">
          <button
            type="button"
            className="flex gap-1 items-center border border-accent-yellow bg-accent-yellow/20 text-white text-xl py-1 px-4 rounded-md"
          >
            <FaMapMarkerAlt /> <span className="font-baloo font-semibold text-lg">Ubicación</span>
          </button>

          <button
            type="button"
            onClick={() =>
              openWhatsApp("Hola me gustaría reservar un servicio veterinario")
            }
            className="border border-accent-yellow bg-accent-yellow/20 text-white rounded-md py-1 px-4 font-baloo font-semibold text-lg"
          >
            Reservar
          </button>
        </div>
      </div>
    </>
  );
};
export default Header;
