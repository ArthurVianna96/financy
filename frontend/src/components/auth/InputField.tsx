import { Eye, EyeClosed, type LucideIcon } from "lucide-react";
import { useState, type ChangeEventHandler } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import clsx from "clsx";

type InputFieldProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  type?: string;
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  value?: string;
  disabled?: boolean;
  onchange?: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
};

export function InputField({
  id,
  label,
  icon: Icon,
  type = "text",
  placeholder,
  helperText,
  required,
  value,
  disabled,
  onchange,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const renderPasswordAction = () => {
    return (
      <button
        type="button"
        onClick={() => setShowPassword((value) => !value)}
        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
        className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
      >
        {showPassword ? (
          <Eye className="size-4" />
        ) : (
          <EyeClosed className="size-4" />
        )}
      </button>
    );
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-gray-800">
        {label}
      </Label>

      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
        <Input
          id={id}
          type={inputType}
          placeholder={placeholder}
          className={clsx("h-11 pl-9 text-sm", isPassword ? "pr-9" : "")}
          required={required}
          value={value}
          disabled={disabled}
          onChange={onchange}
        />
        {isPassword && !disabled && renderPasswordAction()}
      </div>

      {helperText && <p className="text-xs text-gray-500">{helperText}</p>}
    </div>
  );
}
