import { toast } from "sonner";

export const success = (message, opt = {}) => {
    return toast.success("Success", {
        description: message,
        ...opt,
    });
};

export const fail = (message, opt = {}) => {
    return toast.error("Error", {
        description: message,
        ...opt,
    });
};
