"use client";

import classNames from "classnames";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

export default function TabStep({ name, children, className, tabIndex }) {
    const { step } = useFormContext();

    if (step !== tabIndex) {
        return null;
    }

    return <div>{children}</div>;
}
