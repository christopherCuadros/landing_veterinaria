import type { FC } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  register?: UseFormRegisterReturn;
  options: { value: string; label: string }[];
  errorMessage?: string;
}

const SelectCustom: FC<Props> = ({ label, errorMessage, register, options, ...selectProps }) => {
  const selectId = label ? `select-${Math.random().toString(36).substr(2, 9)}` : undefined;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={selectId} className="text-white font-baloo text-sm">
          {label}
        </label>
      )}
      <select
        className="outline-none bg-white text-gray-500 font-montserrat px-2 py-2 rounded text-sm"
        id={selectId}
        {...selectProps}
        {...register}
      >
        <option value="" disabled selected>
          Selecciona una opción...
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        {/* Add your options here, e.g., <option value="option1">Option 1</option> */}
      </select>
      {errorMessage && (
        <span className="text-white text-sm">{errorMessage}</span>
      )}
    </div>
  );
};

export default SelectCustom;