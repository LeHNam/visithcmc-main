import { Listbox, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Fragment, useState } from "react";

import SpanLang from "@/components/shared/Locales/SpanLang";

const regions = ["Tất cả", "Hà Nội", "TP.HCM", "Đà Nẵng"];

export default function Select({
    label = "Khu vực",
    options = regions,
    onChange,
}) {
    const [selected, setSelected] = useState(options[0]);

    const handleChange = (value) => {
        setSelected(value);
        onChange?.(value);
    };

    return (
        <div className=" z-20">
            <Listbox onChange={handleChange} value={selected}>
                <div className="relative mt-1">
                    <Listbox.Button className="relative w-full cursor-default rounded-full border border-gray-300 bg-white py-2 pl-4 pr-8 text-left text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                        {label && (
                            <span className="text-gray-500">
                                <SpanLang>{label}</SpanLang>:{" "}
                            </span>
                        )}
                        <SpanLang className="font-semibold text-black pl-1">
                            {selected}
                        </SpanLang>
                        <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                            <ChevronDownIcon
                                aria-hidden="true"
                                className="h-4 w-4 text-gray-400"
                            />
                        </span>
                    </Listbox.Button>

                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <Listbox.Options
                            className="absolute mt-1 z-20 max-h-60 text-left w-full overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                            modal={false}
                        >
                            {options.map((region, index) => (
                                <Listbox.Option
                                    className={({ active }) =>
                                        `relative cursor-default select-none py-2 px-4 ${
                                            active
                                                ? "bg-blue-100 text-blue-900"
                                                : "text-gray-900"
                                        }`
                                    }
                                    key={index}
                                    value={region}
                                >
                                    <SpanLang>{region}</SpanLang>
                                </Listbox.Option>
                            ))}
                        </Listbox.Options>
                    </Transition>
                </div>
            </Listbox>
        </div>
    );
}
