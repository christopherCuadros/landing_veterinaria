import type { FC } from "react";
import type { IService } from "../../types/IService";
import { openWhatsApp } from "../../utils/openWhatsapp";

const CardService:FC<{item: IService}> = ({item}) => {
  return (
    <div className="relative h-[490px] flex items-end">
      <img src={item.imgSrc} alt={item.title} title={item.title} loading="lazy" className="absolute w-[330px] top-0 left-1/2 -translate-x-1/2" />
      <div className="bg-primary p-5 mt-10 h-[350px] rounded-xl max-w-[290px] flex flex-col justify-end mx-auto gap-4">
        <h4 className="text-accent-yellow-light font-baloo text-2xl font-extrabold text-center">{item.title}</h4>
        <p className="text-accent-yellow-light font-montserrat line-clamp-3 h-[70px]">{item.content}</p>

        <button onClick={()=>openWhatsApp(`Hola me gustaría agendar el servicio de ${item.title}`)} type="button" className="bg-accent-yellow/20 border border-accent-yellow rounded-xl py-1 px-5 font-baloo text-xl duration-200 text-white font-semibold hover:bg-accent-yellow hover:text-primary">
          ¡Lo Necesito!
        </button>

      </div>
    </div>
  );
};

export default CardService;
