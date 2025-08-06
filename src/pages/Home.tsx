import type { IService } from "../types/IService";

// Importación de Swiper
// Importaciones Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import CardService from "../components/card/CardService";
import type { IReview } from "../types/IReview";
import CardReview from "../components/card/CardReview";
import type { IFaq } from "../types/IFaq";
import DropDownFaq from "../components/card/DropDownFaq";
import { useState } from "react";
import InputCustom from "../components/element/InputCustom";
import SelectCustom from "../components/element/SelectCustom";
import TextareaCustom from "../components/element/TextAreaCustom";
import { FormSchema, type SchemeFormValidate } from "../schema/Form.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { BsFillSendFill } from "react-icons/bs";
import toast from "react-hot-toast";
import { scrollToSectionWithHeaderOffset } from "../utils/ScrollToSection";
import { openWhatsApp } from "../utils/openWhatsapp";

// Lista de los servicios
const services: IService[] = [
  {
    id: 1,
    imgSrc: "/services/tienda.webp",
    title: "Tienda de Productos",
    content:
      "Encuentra alimentos, juguetes, accesorios y más, seleccionados especialmente para el bienestar de tu mascota",
  },
  {
    id: 2,
    imgSrc: "/services/veterinaria.webp",
    title: "Veterinaria",
    content:
      "Atención médica profesional las 24 horas para cuidar la salud de tu mascota en todo momento.",
  },
  {
    id: 3,
    imgSrc: "/services/guarderia.webp",
    title: "Guardería",
    content:
      "Un lugar seguro y divertido donde tu mascota podrá socializar y descansar mientras tú no estás.",
  },
  {
    id: 4,
    imgSrc: "/services/peluqueria.webp",
    title: "Peluquería y Baño",
    content:
      "Servicios de grooming que cuidan el estilo y la higiene de tu mascota con productos de calidad.",
  },
  {
    id: 5,
    imgSrc: "/services/entrenamiento.webp",
    title: "Entrenamiento",
    content:
      "Clases personalizadas con entrenadores expertos para que tu mascota aprenda con amor y disciplina.",
  },
  {
    id: 6,
    imgSrc: "/services/paseo.webp",
    title: "Paseo de Mascotas",
    content:
      "Caminatas diarias guiadas por cuidadores de confianza que harán feliz a tu peludo.",
  },
];

// Lista de reseñas
const reviews: IReview[] = [
  {
    id: 1,
    imgSrc: "/review/ana.webp",
    name: "Ana Rodriguez",
    position: "Dueña de Max",
    content:
      "“Max llegó algo nervioso, pero lo trataron con tanto cariño que salió feliz, limpio y oliendo riquísimo. ¡Excelente atención!”",
  },
  {
    id: 2,
    imgSrc: "/review/luis.webp",
    name: "Luis Méndez",
    position: "Dueño de Luna",
    content:
      "“Luna suele estresarse fácil, pero aquí fueron tan pacientes que hasta se dejó peinar. ¡Muy profesionales!”",
  },
  {
    id: 3,
    imgSrc: "/review/camila.webp",
    name: "Camila Soto",
    position: "Dueña de Rocky",
    content:
      "“Rocky quedó con un corte increíble, se notó el cuidado en cada detalle. Incluso le tomaron fotos después. ¡Volveremos!”",
  },
  {
    id: 4,
    imgSrc: "/review/jose.webp",
    name: "Jose Ramirez",
    position: "Dueño de Nina",
    content:
      "“El lugar muy limpio, y a Nina la trataron con mucho respeto. Se notó que aman lo que hacen. ¡Gracias!”",
  },
  {
    id: 5,
    imgSrc: "/review/paula.webp",
    name: "Paula Vargas",
    position: "Dueña de Toby",
    content:
      "“Me encantó que atendieran a Toby con tanto cuidado. No es común encontrar lugares para conejos. ¡Súper recomendados!”",
  },
  {
    id: 6,
    imgSrc: "/review/martin.webp",
    name: "Martín Salazar",
    position: "Dueño de Boddy",
    content:
      "“Bobby no se queda quieto nunca, pero supieron manejarlo con paciencia. Lo dejaron hermoso y tranquilo. ¡Gracias totales!”",
  },
];

// Lista de preguntas frecuentes
const faqs: IFaq[] = [
  {
    id: 1,
    title: "¿Necesito cita previa para mi mascota?",
    content:
      "Sí, recomendamos agendar tu cita con anticipación para garantizar una atención personalizada y sin tiempos de espera. ",
  },
  {
    id: 2,
    title: "¿Atienden todo tipo de mascotas?",
    content:
      "Principalmente trabajamos con perros y gatos, pero también brindamos servicios básicos a conejos, hamsters y otras mascotas pequeñas. ¡Consulta y te confirmamos!",
  },
  {
    id: 3,
    title: "¿Qué productos utilizan para bañar a las mascotas?",
    content:
      "Usamos productos veterinarios hipoalergénicos, seguros y adaptados al tipo de pelaje y piel de cada mascota. ¡Su bienestar es lo más importante!",
  },
  {
    id: 4,
    title: "¿Puedo quedarme durante el servicio?",
    content:
      "¡Claro! Si deseas, puedes quedarte cerca o esperar en nuestra zona de clientes. Algunas mascotas se sienten más seguras así.",
  },
];

const Home = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setActiveId((prevId) => (prevId === id ? null : id));
  };

  //#region Manejo del formulario
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SchemeFormValidate>({
    resolver: zodResolver(FormSchema),
  });

  const submitForm = (form: SchemeFormValidate) => {
    console.log(form);
    toast.success("Mensaje enviado pronto nos comunicaremos con usted")
    reset()
  };

  //#endregion

  return (
    <main className="min-h-[100vh] w-full overflow-hidden" data-aos="fade" data-aos-duration="1000">
      {/* Banner */}
      <section className="w-full min-h-screen lg:min-h-[740px] relative flex lg:items-end">
        <img
          src="/banner.webp"
          alt="Banner"
          title="Banner"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="w-full h-full absolute inset-0 bg-gradient-to-t from-black/10 to-black/20" />

        {/* Pantalla de escritorio */}
        <div className="w-[90%] max-w-screen-2xl mx-auto relative hidden md:flex">
          <div className="w-full md:hidden lg:flex justify-center" data-aos="fade-right" data-aos-delay="500">
            <img
              src="/perrito-patita.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="max-w-[75%]"
            />
          </div>
          <div className="w-full relative">
            <div className="flex flex-col gap-3 items-start mt-56 lg:mt-5 xl:mt-16" data-aos="zoom-in" data-aos-delay="500">
              <h5 className="font-baloo text-white text-6xl font-extrabold">
                Todo lo que tu <br /> mascota necesita, <br /> en un solo lugar
              </h5>
              <p className="font-montserrat text-white text-xl">
                Nos apasiona verlos felices, sanos y con mucho estilo. ¡Deja que
                nuestros expertos se encarguen de su bienestar!
              </p>
              <button
                type="button"
                onClick={()=>scrollToSectionWithHeaderOffset("section-services")}
                className="border border-accent-yellow bg-accent-yellow/30 rounded-xl py-1 px-5 font-baloo text-xl text-white font-semibold hover:bg-accent-yellow hover:text-primary"
              >
                Explora más
              </button>
            </div>

            <img
              src="/perrito-banner.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="lg:hidden xl:block absolute right-0 bottom-0 max-w-[400px] lg:max-w-[250px]"
            />
          </div>
        </div>

        {/* Pantalla de móvil */}
        <div className="w-[90%] max-w-screen-2xl mx-auto relative flex md:hidden">
          <div className="w-full relative">
            <div className="flex flex-col gap-3 items-start mt-36 sm:mt-24" data-aos="zoom-in" data-aos-delay="200">
              <h5 className="font-baloo text-white text-5xl sm:text-3xl font-extrabold">
                Todo lo que tu <br className="sm:hidden md:block"/> mascota necesita, <br /> en un solo lugar
              </h5>
              <p className="font-montserrat text-white text-x sm:text-base">
                Nos apasiona verlos felices, sanos y con mucho estilo. <br className="md:hidden" /> ¡Deja que
                nuestros expertos se  encarguen de <br className="md:hidden" /> su bienestar!
              </p>
              <button
                type="button"
                onClick={()=>scrollToSectionWithHeaderOffset("section-services")}
                className="border border-accent-yellow bg-accent-yellow/30 rounded-xl py-1 px-5 font-baloo text-xl text-white font-semibold hover:bg-accent-yellow hover:text-primary"
              >
                Explora más
              </button>
            </div>

            <img
              src="/perrito-banner.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="absolute right-0 bottom-0 max-w-[300px] sm:max-w-[200px] sm:-right-5"
            />
          </div>
        </div>

      </section>

      {/* Servicios */}
      <section id="section-services" className="w-[90%] max-w-screen-2xl mx-auto flex flex-col gap-6 py-16">
        {/* Titulo */}
        <div className="flex flex-col gap-2" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
          <h4 className="font-baloo font-extrabold text-5xl text-primary text-center">
            Todo para tu peludo
          </h4>
          <p className="font-montserrat font-normal text-xl text-gray-soft text-center">
            Descubre todo lo que ofrecemos para que tu compañero peludo esté
            feliz, sano y bien cuidado.
          </p>
        </div>

        {/* Servicios */}
        <div data-aos="fade-up" data-aos-delay="300">
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination, Autoplay]}
            className="mySwiper"
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 1.5,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              1280: {
                slidesPerView: 3.5,
                spaceBetween: 10,
              },
            }}
          >
            {services.map((x) => (
              <SwiperSlide key={x.id} className="mb-10">
                <CardService item={x} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Promociones */}
      <section id="section-promociones" className="w-[90%] max-w-screen-2xl mx-auto flex flex-col gap-12 py-16">
        <div className="w-full flex flex-col lg:flex-row gap-6 items-center">
          <div className="w-full" data-aos="fade-right" data-aos-delay="200" data-ao-duration="1000">
            <h5 className="font-baloo font-bold text-6xl text-primary leading-[60px]">
              <span className="text-accent-yellow">¡Guau!</span> Promos <br />{" "}
              de otro nivel
            </h5>
          </div>
          <div className="w-full" data-aos="fade-left" data-aos-delay="200" data-ao-duration="1000">
            <p className="font-montserrat font-medium text-xl text-gray-soft">
              Aprovecha nuestras promociones exclusivas y obtén los mejores
              servicios para tu mascota a precios irresistibles. ¡Solo por
              tiempo limitado!
            </p>
          </div>
        </div>

        {/* Promoción 2 */}
        <div className="w-full flex flex-start mt-10">
          <div className="w-full bg-primary rounded-2xl mx-auto lg:mx-0 min-h-[450px] sm:min-h-0 px-6 py-8 flex flex-col gap-3 items-start max-w-3xl relative">
            <h4 className="font-baloo font-bold text-accent-yellow-light text-3xl">
              Bienvenida peluda
            </h4>
            <p className="font-montserrat text-accent-yellow-light text-lg">
              15% de descuento en tu primer servicio <br /> (baño, corte o
              consulta).
            </p>
            <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre su promoción de 15% de descuento en tu primer servicio")} className="bg-accent-yellow/20 border border-accent-yellow rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-accent-yellow hover:text-primary duration-300">
              ¡Lo Necesito!
            </button>

            <img
              src="/promo-1.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="absolute right-0 bottom-0 max-w-[220px]"
              data-aos="zoom-in" data-aos-delay="200"
            />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-6 md:gap-3 mt-10 items-center">
          <div className="md:w-[45%]">
            <p className="font-montserrat text-lg text-gray-soft">
              Luce genial sin gastar de más. ¡Baños y cortes en promo para
              engreírlos como se merecen!
            </p>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-end gap-6 md:gap-3">
            <div 
              className="bg-gradient-to-t from-accent-yellow to-accent-yellow/20 px-4 py-8 rounded-xl flex flex-col gap-3 items-start w-full max-w-sm relative overflow-hidden"
                data-aos="zoom-in" data-aos-delay="200"
            >
              <h3 className="font-baloo font-bold text-3xl text-primary">
                Cortes con Estilo
              </h3>
              <p className="font-montserrat text-gray-soft text-lg">
                Paquete de corte + <br /> uñas + perfume por <br /> solo S/49
              </p>
              <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre el paquete Cortes con Estilo")} className="bg-primary/20 border border-primary rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-primary hover:text-accent-yellow duration-300">
                ¡Lo Necesito!
              </button>

              <img
                src="/corte-estilo.webp"
                alt="Imagen"
                title="Imagen"
                loading="lazy"
                className="absolute -bottom-5 right-0 md:-right-10 lg:-right-16 max-w-[200px]"
              />
            </div>

            <div 
              className="bg-gradient-to-b from-[#FFD54F] to-[#C89C10] px-4 py-8 rounded-xl flex flex-col gap-3 items-start w-full max-w-sm relative overflow-hidden"
              data-aos="zoom-in" data-aos-delay="300"
            >
              <h3 className="font-baloo font-bold text-3xl text-primary">
                Burbujas y Caricias
              </h3>
              <p className="font-montserrat text-white text-lg">
                2x1 en baño para <br /> mascotas pequeñas <br /> (lunes a
                miércoles)
              </p>
              <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre su promoción Burbujas y Caricias")} className="bg-primary/20 border border-primary rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-primary hover:text-accent-yellow duration-300">
                ¡Lo Necesito!
              </button>

              <img
                src="/burbujas-caricias.webp"
                alt="Imagen"
                title="Imagen"
                loading="lazy"
                className="absolute -bottom-10 -right-5 md:-right-16 max-w-[240px]"
              />
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col-reverse lg:flex-row gap-6 md:gap-3 mt-10 items-center">
          <div className="w-full flex flex-col md:flex-row justify-start gap-3 xl:gap-6">
            <div 
              className="bg-primary px-4 py-8 rounded-xl flex flex-col gap-3 items-start w-full lg:max-w-sm relative overflow-hidden"
              data-aos="zoom-in" data-aos-delay="200"
            >
              <h3 className="font-baloo font-bold text-3xl text-accent-yellow-light">
                Chequeo Sano
              </h3>
              <p className="font-montserrat text-accent-yellow-light text-lg">
                Consulta general a <br /> solo S/25 (precio <br /> regular S/40)
              </p>
              <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre el Chequeo Sano")} className="bg-accent-yellow/20 border border-accent-yellow rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-accent-yellow hover:text-primary duration-300">
                ¡Lo Necesito!
              </button>

              <img
                src="/chequeo-sano.webp"
                alt="Imagen"
                title="Imagen"
                loading="lazy"
                className="absolute -bottom-1 -right-16 lg:-right-24 max-w-[220px]"
              />
            </div>

            <div 
              className="bg-gradient-to-t from-accent-yellow to-accent-yellow/20 px-4 py-8 rounded-xl flex flex-col gap-3 items-start w-full lg:max-w-sm relative overflow-hidden"
              data-aos="zoom-in" data-aos-delay="300"
            >
              <h3 className="font-baloo font-bold text-3xl text-primary">
                Limpieza Dental
              </h3>
              <p className="font-montserrat text-gray-soft text-lg">
                10% de descuento <br /> en limpieza bucal <br /> profesional
              </p>
              <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre Limpieza Dental")} className="bg-primary/20 border border-primary rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-primary hover:text-accent-yellow duration-300">
                ¡Lo Necesito!
              </button>

              <img
                src="/limpieza-dental.webp"
                alt="Imagen"
                title="Imagen"
                loading="lazy"
                className="absolute bottom-0 -right-24 lg:-right-32 max-w-[360px]"
              />
            </div>
          </div>

          <div className="lg:w-[45%]">
            <p className="font-montserrat text-lg text-gray-soft">
              Cuídalo hoy. Descuentos en salud para que tu mascota esté feliz y
              saludable.
            </p>
          </div>
        </div>

        <div className="w-full flex justify-end mt-10">
          <div className="w-full bg-gradient-to-b from-[#FFD54F] to-[#C89C10] rounded-2xl px-6 py-8 flex flex-col gap-3 items-start max-w-3xl mx-auto lg:mx-0 relative">
            <h4 className="font-baloo font-bold text-primary text-3xl">
              Pack Consentidos
            </h4>
            <p className="font-montserrat text-white text-lg">
              15% de descuento en tu primer servicio <br /> (baño, corte o
              consulta).
            </p>
            <button onClick={()=>openWhatsApp("Hola quisiera conocer sobre Pack Consentidos")} className="bg-primary/20 border border-primary rounded-xl py-2 px-4 font-baloo font-semibold text-white hover:bg-primary hover:text-accent-yellow duration-300">
              ¡Lo Necesito!
            </button>

            <img
              src="/promo-2.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="absolute right-0 bottom-0 max-w-[250px]"
              data-aos="zoom-in" data-aos-delay="200"
            />
          </div>
        </div>
      </section>

      {/* Reseñas */}
      <section id="section-resenias" className="w-full relative py-16">
        <img
          src="/banner.webp"
          alt="Fondo"
          title="Imagen"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="bg-gradient-to-t from-black/20 to-black/50 absolute w-full h-full inset-0" />

        <div className="w-[90%] max-w-screen-2xl mx-auto relative flex flex-col gap-12">
          <div className="w-full flex justify-between">
            <h5 className="font-baloo font-bold text-4xl text-accent-yellow-light">
              "Mascotas <span className="text-accent-yellow">FELICES</span>,{" "}
              <br /> familias agradecidas"
            </h5>
          </div>

          <div className="w-full">
            <Swiper
              slidesPerView={1}
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination, Autoplay]}
              className="mySwiper"
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              loop={true}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 10,
                },
                640: {
                  slidesPerView: 1.5,
                  spaceBetween: 10,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
                1280: {
                  slidesPerView: 3.5,
                  spaceBetween: 10,
                },
              }}
            >
              {reviews.map((x) => (
                <SwiperSlide key={x.id} className="mb-10">
                  <CardReview item={x} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section id="section-questions" className="w-[90%] max-w-screen-2xl mx-auto flex flex-col gap-6 py-16">
        <h5 className="font-baloo font-bold text-primary text-5xl" data-aos="fade-up" data-ao-delay="100">
          Tu <span className="text-accent-yellow">TRANQUILIDAD</span> empieza{" "}
          <br /> por saber más
        </h5>

        <div className="w-full flex flex-col lg:flex-row gap-6">
          <div className="w-full">
            <img
              src="/faq.webp"
              alt="Imagen"
              title="Imagen"
              loading="lazy"
              className="w-[80%]"
            />
          </div>

          <div className="w-full flex flex-col gap-4">
            {faqs.map((item) => (
              <DropDownFaq
                key={item.id}
                item={item}
                isActive={activeId === item.id}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="section-contact" className="w-[90%] max-w-screen-2xl mx-auto flex flex-col gap-6 py-16">
        <div className="flex flex-col gap-3">
          <h4 className="text-primary font-baloo font-bold text-5xl text-center">
            ¿Listo para <span className="text-accent-yellow">MIMAR</span> a tu
            engreído?
          </h4>
          <p className="text-gray-soft font-montserrat text-center text-xl">
            Te ayudamos a elegir el mejor servicio para tu engreído. <br />{" "}
            ¡Contáctanos sin compromiso!
          </p>
        </div>

        <form onSubmit={handleSubmit(submitForm)} className="bg-primary rounded-2xl w-full lg:max-w-[80%] mx-auto p-3">
          <h4 className="text-white text-4xl font-baloo font-bold text-center">
            <span className="text-accent-yellow">¿Dudas?</span> Estamos aquí
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 p-2 lg:p-5">
            <InputCustom
              label="Nombre"
              placeholder="********"
              register={register("name")}
              errorMessage={errors.name?.message}
            />
            <InputCustom
              label="Correo"
              placeholder="******"
              register={register("email")}
              errorMessage={errors.email?.message}
            />
            <InputCustom
              label="Teléfono"
              placeholder="********"
              register={register("phone")}
              errorMessage={errors.phone?.message}
            />
            <SelectCustom
              label="Selecciona tu mascota"
              register={register("mascota")}
              errorMessage={errors.mascota?.message}
              options={[
                { value: "Perro", label: "Perro" },
                { value: "Gato", label: "Gato" },
                { value: "Otros", label: "Otros" },
              ]}
            />

            <div className="w-full col-span-full">
              <TextareaCustom
                label="Indica tu consulta"
                placeholder="Escribe aquí tu mensaje..."
                rows={4}
                register={register("message")}
                errorMessage={errors.message?.message}
              />
            </div>

            <div className="w-full flex justify-end col-span-full">
              <button
                  type="button"
                  className="border border-accent-yellow bg-accent-yellow/30 rounded-xl flex gap-3 items-center py-1 px-5 font-baloo text-xl text-white font-semibold hover:bg-accent-yellow hover:text-primary"
                >
                  Enviar
                  <BsFillSendFill />
                </button>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};
export default Home;
