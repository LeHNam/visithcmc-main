import { Dialog, Transition } from "@headlessui/react";
import classNames from "classnames";
import { Fragment } from "react";

import { meaverFont } from "@/lib/fonts";

import CircleButton from "../Button/CircleButton";

export default function Drawer({
    isOpen,
    onClose,
    children,
    title,
    headerClass = "mb-8 border-b border-neutral-800 pb-8",
    bodyClass = "px-12",
}) {
    return (
        <Transition appear as={Fragment} show={isOpen}>
            <Dialog
                as="div"
                className="fixed inset-0 z-[1000] overflow-hidden"
                onClose={onClose}
            >
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-95" />
                </Transition.Child>
                <Transition.Child
                    as={Fragment}
                    enter="transform transition ease-out duration-300"
                    enterFrom="translate-x-full"
                    enterTo="translate-x-0"
                    leave="transform transition ease-in duration-300"
                    leaveFrom="translate-x-0"
                    leaveTo="translate-x-full"
                >
                    <div className="fixed inset-y-0 w-[708px] max-w-full bg-base-100/95 shadow-[0_0_80px_rgba(17,24,39,0.2)] backdrop-blur right-0">
                        <div className="p-12 pb-0">
                            <header
                                className={classNames(
                                    "flex items-center justify-between",
                                    headerClass,
                                )}
                            >
                                {typeof title === "string" ? (
                                    <h2
                                        className={`text-4xl font-bold ${meaverFont.className}`}
                                    >
                                        {title}
                                    </h2>
                                ) : (
                                    title
                                )}

                                <CircleButton onClick={onClose}>
                                    <svg
                                        fill="none"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        width="24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M6 18L18 6"
                                            stroke="white"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeMiterlimit="10"
                                            strokeWidth="1.7"
                                        />
                                        <path
                                            d="M18 18L6 6"
                                            stroke="white"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeMiterlimit="10"
                                            strokeWidth="1.7"
                                        />
                                    </svg>
                                </CircleButton>
                            </header>
                        </div>
                        <div className={bodyClass}>{children}</div>
                    </div>
                </Transition.Child>
            </Dialog>
        </Transition>
    );
}
