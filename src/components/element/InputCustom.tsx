import type { FC } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  register?: UseFormRegisterReturn;
  errorMessage?: string
}

const InputCustom: FC<Props> = ({ label, errorMessage, register, ...inputProps }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-white font-baloo text-sm">{label}</label>}
      <input
        type="text"
        placeholder="Ingresa tu email ..."
        className="outline-none bg-white text-gray-500 font-montserrat px-2 py-2 rounded text-sm"
        {...inputProps}
        {...register}
      />
      {
        errorMessage && (
          <span className="text-white text-sm">Mensaje de error</span>
        )
      }
    </div>
  );
};
export default InputCustom;
