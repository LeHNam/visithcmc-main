import { Disclosure } from "@headlessui/react";
import classNames from "classnames";
import { Add, Minus } from "iconsax-react";

import { meaverFont } from "@/lib/fonts";
const ITEMS = [
    {
        title: "Item 1",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed neque elit, tristique placerat feugiat ac, facilisis vitae arcu. Proin eget egestas augue. Praesent ut sem nec arcu pellentesque aliquet. Duis dapibus diam vel metus tempus vulputate.",
    },
    {
        title: "Item 2",
        content: () => (
            <div className="flex gap-3 flex-wrap">
                <span className="bg-secondary text-white py-4 px-5 rounded-3xl">
                    Endpoint Security
                </span>
                <span className="bg-secondary text-white py-4 px-5 rounded-3xl">
                    Business Analytics
                </span>
                <span className="bg-secondary text-white py-4 px-5 rounded-3xl">
                    App Integration
                </span>
            </div>
        ),
    },
];

function Collapse({
    items = ITEMS,
    className = "w-full",
    iconSize = "w-8 h-8",
    titleClassName = `text-[28px] font-semibold uppercase ${meaverFont.className}`,
    contentClassName = "py-3 text-sm text-gray-400",
}) {
    return (
        <div className={classNames(className)}>
            {items.map((item, index) => (
                <Disclosure defaultOpen={index === 0} key={index}>
                    {({ open }) => (
                        <>
                            <Disclosure.Button
                                className={classNames(
                                    "flex justify-between w-full",
                                    titleClassName,
                                )}
                            >
                                <span>{item.title}</span>
                                {open ? (
                                    <Minus className={iconSize} />
                                ) : (
                                    <Add className={iconSize} />
                                )}
                            </Disclosure.Button>
                            <Disclosure.Panel
                                className={classNames(contentClassName)}
                            >
                                {item.content}
                            </Disclosure.Panel>
                        </>
                    )}
                </Disclosure>
            ))}
        </div>
    );
}

export default Collapse;
