import { useId, type InputHTMLAttributes } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export function Checkbox({ className = "", id, label, ...props }: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? props.name ?? generatedId;

  return (
    <label className={`checkbox ${className}`} htmlFor={checkboxId}>
      <input id={checkboxId} type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  );
}
