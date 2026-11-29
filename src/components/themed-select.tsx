"use client";

import { CaretDown, Check } from "@phosphor-icons/react";
import * as Select from "@radix-ui/react-select";
import { useState } from "react";

type Option = { value: string; label: string };

export function ThemedSelect({
  name,
  label,
  options,
  defaultValue = "",
  placeholder = "Choose an option",
  required = false,
  id,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  id?: string;
}) {
  const empty = "__amafh_all__";
  const initial = options.some((option) => option.value === defaultValue) ? defaultValue : "";
  const [value, setValue] = useState(initial || (required ? "" : empty));
  return (
    <Select.Root
      name={required ? name : undefined}
      value={value}
      required={required}
      onValueChange={setValue}
    >
      {!required && <input type="hidden" name={name} value={value === empty ? "" : value} />}
      <Select.Trigger id={id} className="select-trigger" aria-label={label}>
        <Select.Value placeholder={placeholder} />
        <Select.Icon className="select-chevron">
          <CaretDown size={18} aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="select-menu"
          position="popper"
          sideOffset={8}
          collisionPadding={16}
        >
          <Select.Viewport className="select-options">
            {!required && (
              <Select.Item className="select-option" value={empty}>
                <Select.ItemText>{placeholder}</Select.ItemText>
                <Select.ItemIndicator className="select-check">
                  <Check size={18} aria-hidden="true" />
                </Select.ItemIndicator>
              </Select.Item>
            )}
            {options
              .filter((option) => option.value !== "")
              .map((option) => (
                <Select.Item
                  className="select-option"
                  key={option.value}
                  value={option.value}
                  data-value={option.value}
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="select-check">
                    <Check size={18} weight="bold" aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
      <noscript>
        <select name={name} defaultValue={defaultValue} aria-label={label} required={required}>
          <option value="">{placeholder}</option>
          {options
            .filter((option) => option.value)
            .map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
        </select>
      </noscript>
    </Select.Root>
  );
}
