import { Portal } from "@headlessui/react";

export function PortalComponent({ children, group = "default" }) {
    return <Portal group={group}>{children}</Portal>;
}
