"use client";
import React, { ChangeEvent, useState } from "react";

type Props = {
  id: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  isRequired?: boolean;
  hasError?: boolean;
  placeholder?: string;
  className?: string;
};

const MaskedInput = ({
  id,
  name,
  value,
  onChange,
  isRequired = false,
  hasError = false,
  placeholder = "",
  className = "",
}: Props) => {
  const [isDataMasked, setIsDataMasked] = useState(true);
  return (
    <div
      className={`bg-foreground/5 rounded-md border ${hasError ? "border-tertiary" : "border-foreground/50 focus-visible:border-secondary"} pl-1 shrink-0 flex`}
    >
      <input
        id={id}
        name={name}
        type={isDataMasked ? "password" : "text"}
        value={value}
        onChange={onChange}
        required={isRequired}
        className={`focus-visible:outline-none flex-1 shrink px-3 py-1.5 ${className}`}
        placeholder={placeholder}
      />
      <button
        type="button"
        className="cursor-pointer text-xs text-foreground/90 border-l border-foreground/60 bg-foreground/5 hover:bg-foreground/10 min-w-14 flex justify-center items-center px-2 my-1"
        onClick={() => setIsDataMasked((prev) => !prev)}
      >
        {isDataMasked ? "SHOW" : "HIDE"}
      </button>
    </div>
  );
};

export default MaskedInput;
