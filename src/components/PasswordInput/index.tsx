"use client";

import { useState } from "react";
import type { CSSProperties, ChangeEvent } from "react";
import { EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import styles from "./styles.module.scss";

interface PasswordInputProps {
  id?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  style?: CSSProperties;
}

const PasswordInput = ({
  id,
  value,
  onChange,
  required,
  className = "",
  style,
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.wrapper}>
      <input
        type={showPassword ? "text" : "password"}
        id={id}
        required={required}
        className={className}
        value={value}
        onChange={onChange}
        style={style}
      />
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
      >
        {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
      </button>
    </div>
  );
};

export default PasswordInput;
