"use client";

import { Listbox, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { Fragment, useState } from "react";

import InlineIcon from "@/components/shared/InlineIcon";

import SpanLang from "./Locales/SpanLang";

export default function Tabs({
    items,
    onClick,
    className = "hidden lg:inline-flex",
    children,
    ...props
}) {
    const [active, setActive] = useState(0);

    const handleClick = (index) => {
        setActive(index);
        onClick(index);
    };

    return (
        <div className="w-full relative z-10" {...props}>
            {/* Mobile: Headless UI Dropdown */}
            <div className="lg:hidden w-full px-5">
                <Listbox onChange={handleClick} value={active}>
                    <div className="relative">
                        <Listbox.Button className="w-full cursor-pointer rounded-full border border-gray-200 bg-white py-3 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500">
                            <span className="flex items-center gap-3">
                                {items[active] && (
                                    <>
                                        <InlineIcon icon={items[active].icon} />
                                        <SpanLang className="font-medium text-gray-700">
                                            {items[active].name}
                                        </SpanLang>
                                    </>
                                )}
                            </span>

                            <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </Listbox.Button>
                        <Transition
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Listbox.Options className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-xl bg-white py-2 shadow-xl ring-1 ring-black/5 focus:outline-none">
                                {items.map((item, index) => (
                                    <Listbox.Option
                                        className={({ active: isActive }) =>
                                            classNames(
                                                "cursor-pointer select-none px-4 py-2 flex items-center gap-3",
                                                isActive
                                                    ? "bg-red-50 text-red-600"
                                                    : "text-gray-700",
                                            )
                                        }
                                        key={index}
                                        value={index}
                                    >
                                        {({ selected }) => (
                                            <>
                                                <InlineIcon icon={item.icon} />
                                                <SpanLang
                                                    className={classNames(
                                                        "font-medium",
                                                        selected
                                                            ? "text-red-600"
                                                            : "",
                                                    )}
                                                >
                                                    {item.name}
                                                </SpanLang>
                                            </>
                                        )}
                                    </Listbox.Option>
                                ))}
                            </Listbox.Options>
                        </Transition>
                    </div>
                </Listbox>

                {children}
            </div>

            {/* Desktop: Original Tab Buttons */}
            <div
                className={`tabs m-auto hidden lg:inline-flex flex-row items-center lg:shadow-xl lg:rounded-full p-2 ${className}`}
            >
                {items.map((item, index) => (
                    <button
                        className={classNames(
                            "font-medium text-gray-500 ",
                            "py-3 px-5",
                            "flex items-center gap-3",
                            active === index
                                ? "text-white btn-red icon-white"
                                : "hover:text-red-500 icon-black",
                        )}
                        key={index}
                        onClick={() => handleClick(index)}
                        type="button"
                    >
                        <InlineIcon icon={item.icon} />
                        <SpanLang>{item.name}</SpanLang>
                    </button>
                ))}

                {children}
            </div>
        </div>
    );
}
