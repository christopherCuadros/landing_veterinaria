import { type FC } from "react";
import { IoMdAdd } from "react-icons/io";
import type { IFaq } from "../../types/IFaq";
import { FaMinus } from "react-icons/fa";

interface Props {
  item: IFaq;
  isActive: boolean;
  onToggle: (id: number) => void;
}

const DropDownFaq: FC<Props> = ({ item, isActive, onToggle }) => {
  return (
    <div className={`p-3 rounded-xl transition-all duration-300 ${isActive ? "bg-primary" : "bg-accent-yellow-light"}`}>
      <div className="w-full flex justify-between items-center">
        <p className={`font-baloo text-xl font-bold ${isActive ? "text-accent-yellow-light" : "text-primary"}`}>
          {item.title}
        </p>
        <button
          onClick={() => onToggle(item.id)}
          className={`rounded-full p-1 text-xl transition-colors duration-300 ${
            isActive ? "bg-accent-yellow-light text-primary" : "bg-primary text-accent-yellow-light"
          }`}
        >
          {isActive? <FaMinus />:<IoMdAdd />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isActive ? "max-h-96 mt-3" : "max-h-0"
        }`}
      >
        <div className="text-white font-montserrat text-sm">{item.content}</div>
      </div>
    </div>
  );
};

export default DropDownFaq;
