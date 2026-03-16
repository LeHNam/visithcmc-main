import {
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
    Transition,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
export default function Dropdown({
    items,
    onClick,
    className,
    itemClassName,
    children,
    activeId = null,
    dark = true,
}) {
    const { push } = useRouter();
    const handleItemClick = (item) => {
        if (item.href) {
            push(item.href);

            return;
        }

        onClick?.(item);
    };

    return (
        <Menu as="div" className={classNames("relative z-50", "", className)}>
            <MenuButton className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between gap-2">
                    {children}
                </div>

                <ChevronDownIcon className="w-5 h-5" />
            </MenuButton>
            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <MenuItems
                    className={classNames(
                        "absolute right-0 w-full mt-5 origin-top-right  divide-y divide-white/20 shadow-lg",
                        "rounded-xl",
                        "p-3 min-w-[200px] max-h-[300px] overflow-y-auto",
                        {
                            "bg-[#000D26]": dark,
                        },
                    )}
                    modal={false}
                >
                    {items.map((item) => (
                        <MenuItem key={item.id}>
                            <button
                                className={classNames(
                                    `px-5 py-3 hover:bg-gray-100 cursor-pointer w-full text-left ${itemClassName}`,
                                    "data-[active]:bg-gray-100 data-[active]:text-gray-900",
                                    "flex items-center gap-3",
                                    "rounded-xl",
                                    {
                                        "bg-gray-100 text-gray-900":
                                            item.id === activeId,
                                    },
                                )}
                                onClick={() => handleItemClick(item)}
                                type="button"
                            >
                                {item.name}
                            </button>
                        </MenuItem>
                    ))}
                </MenuItems>
            </Transition>
        </Menu>
    );
}
