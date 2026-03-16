import { useMemo } from "react";

import Checkbox from "@/components/shared/Form/types/Checkbox";

import Avatar from "./Avatar";
import Input from "./Input";
import Password from "./Password";
import PhoneField from "./Phone";
import Select from "./Select";
import Textarea from "./Textarea";

export default function useFieldieldTypes(type) {
    return useMemo(() => {
        switch (type) {
            case "textarea":
                return Textarea;
            case "password":
                return Password;
            case "phone":
                return PhoneField;
            case "select":
                return Select;
            case "avatar":
                return Avatar;
            case "checkbox":
                return Checkbox;
            default:
                return Input;
        }
    }, [type]);
}
