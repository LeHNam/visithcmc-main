"use client";
import { Transition } from "@headlessui/react";

import { useLoaded } from "@/hooks";

export default function FadeUp({ children }) {
    const loaded = useLoaded();

    return (
        <Transition
            as="div"
            enter="transition-opacity duration-300"
            enterFrom="opacity-0 transform translate-y-10"
            enterTo="opacity-100 transform translate-y-0"
            leave="transition-opacity duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            show={loaded}
        >
            {children}
        </Transition>
    );
}
