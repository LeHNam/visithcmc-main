"use client";

import classNames from "classnames";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { fail } from "@/lib/noty";

import SpanLang from "../Locales/SpanLang";

export default function Form({
    children,
    onSubmit,
    formOptions,
    buttons = true,
    hasCancel = false,
    className,
    submitText = "Đăng ký",
    submitClass = "",
    cancelText = "Cancel",
    afterSubmit = null,
    beforeSubmit = null,
    footerClass,
    useSteps = null,
    ...props
}) {
    const form = useForm(formOptions);
    const [isSending, setIsSending] = useState(false);

    const [step, setStep] = useState(1);

    const handleSubmit = async (values) => {
        if (useSteps && step < useSteps) {
            setStep(step + 1);

            return;
        }

        try {
            setIsSending(true);
            await onSubmit(values, form);
        } catch (error) {
            const res = error.response;

            if (res) {
                fail(res.message);

                console.log("res", res.data);

                Object.keys(res.data).forEach((key) => {
                    form.setError(key, {
                        type: "manual",
                        ...res.data[key],
                    });
                });
            }
        } finally {
            setIsSending(false);
        }
    };

    return (
        <FormProvider {...form} setStep={setStep} step={step} {...props}>
            <form
                className={className}
                onSubmit={form.handleSubmit(handleSubmit)}
            >
                {typeof children === "function"
                    ? children({
                          form,
                          isSending,
                      })
                    : children}

                {buttons && (
                    <div className={`flex mt-10 ${footerClass}`}>
                        {beforeSubmit}
                        {hasCancel && (
                            <button
                                className="btn btn-secondary btn-lg w-full me-3"
                                onClick={() =>
                                    form.reset(formOptions?.defaultValues)
                                }
                                type="button"
                            >
                                {cancelText}
                            </button>
                        )}
                        {useSteps && step > 1 ? (
                            <button
                                className="btn btn-outline rounded-full mr-3 px-5 border-gray-300"
                                onClick={() => setStep(step - 1)}
                                type="button"
                            >
                                <SpanLang>Quay lại</SpanLang>
                            </button>
                        ) : null}

                        <button
                            className={classNames(
                                "btn btn-red px-8",
                                submitClass,
                                {
                                    loading: isSending,
                                },
                            )}
                            type="submit"
                        >
                            {useSteps && step < useSteps ? (
                                <SpanLang>Tiếp theo</SpanLang>
                            ) : (
                                <SpanLang>{submitText}</SpanLang>
                            )}
                        </button>

                        {afterSubmit}
                    </div>
                )}
            </form>
        </FormProvider>
    );
}
