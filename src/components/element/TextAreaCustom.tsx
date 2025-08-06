import type { FC } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  register?: UseFormRegisterReturn;
  errorMessage?: string;
}

const TextareaCustom: FC<Props> = ({ label, errorMessage, register, ...textareaProps }) => {

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-white font-baloo text-sm">
          {label}
        </label>
      )}
      <textarea
        placeholder="Ingresa tu mensaje ..."
        className="outline-none bg-white text-gray-500 font-montserrat px-2 py-2 rounded text-sm"
        {...textareaProps}
        {...register}
      />
      {errorMessage && (
        <span className="text-white text-sm">{errorMessage}</span>
      )}
    </div>
  );
};

export default TextareaCustom;