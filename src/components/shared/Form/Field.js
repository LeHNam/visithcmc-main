import classNames from "classnames";
import { useFormContext } from "react-hook-form";

import { useI18n } from "@/locales/client";

import SpanLang from "../Locales/SpanLang";
import useFieldieldTypes from "./types";

export default function Field({
    name,
    label,
    required,
    opt = null,
    type = "text",
    className = "input input-bordered w-full",
    labelClass = "text-sm text-gray-600 font-normal mb-2 block",
    wrapClassName = "flex-1 mb-5",
    placeholder,
    ...props
}) {
    const {
        register,
        formState: { errors },
        control,
        getValues,
        setValue,
    } = useFormContext();

    const FieldComponent = useFieldieldTypes(type);

    const t = useI18n();

    return (
        <div className={classNames(wrapClassName, {})}>
            <label className={`form-label ${labelClass}`} htmlFor={name}>
                <SpanLang>{label}</SpanLang>
            </label>
            <FieldComponent
                className={`input ${className}`}
                control={control}
                getValues={getValues}
                id={name}
                name={name}
                onRegister={() =>
                    register(name, {
                        required,
                        ...(opt || {}),
                    })
                }
                placeholder={t(placeholder ?? (label || ""))}
                type={type}
                updateValue={(value) => setValue(name, value)}
                {...props}
            />
            {errors[name] && (
                <div className="invalid-feedback block text-red-500">
                    {errors[name]?.message}
                </div>
            )}
        </div>
    );
}
