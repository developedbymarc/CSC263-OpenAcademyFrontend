import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
    HTMLInputAttributes,
    HTMLSelectAttributes,
    HTMLTextareaAttributes
} from "svelte/elements";

export type Accents = "default" | "error";
export type ThemeOptions = "light" | "dark" | "gruvbox";

type ButtonOnlyProps = { accent?: Accents; loading?: boolean };
export type ButtonProps = ButtonOnlyProps & HTMLButtonAttributes;

export type LinkButtonProps = ButtonOnlyProps & HTMLAnchorAttributes;

type InputOnlyProps = { label: string, errors?: string[], hideLabel?: boolean }

type TextInputOnlyProps = {
    type: "text" | "password" | "email" | "search" | "date";
    isTextArea?: boolean;
} & InputOnlyProps;
export type TextInputProps = TextInputOnlyProps & HTMLInputAttributes;

export type NumberInputProps = Omit<HTMLInputAttributes, "type" | "value"> &
    InputOnlyProps & { value?: number; min?: number; max?: number; step?: number };

export type RadioInputProps = {
    label: string;
    name: string;
    value: string | number;
    group?: string | number | null;
    required?: boolean;
    disabled?: boolean;
    id?: string;
};

type SelectInputOnlyOptions = { options: string[], containerClass?: string } & InputOnlyProps;
export type SelectInputProps = SelectInputOnlyOptions & HTMLSelectAttributes;

type FileInputOnlyProps = { accept: string } & InputOnlyProps;
export type FileInputProps = FileInputOnlyProps & HTMLInputAttributes;

type TextAreaInputOnlyProps = InputOnlyProps;
export type TextAreaInputProps = TextAreaInputOnlyProps & HTMLTextareaAttributes;

type CheckboxInputOnlyProps = { containerClass?: string } & InputOnlyProps;
export type CheckboxInputProps = CheckboxInputOnlyProps & HTMLInputAttributes
