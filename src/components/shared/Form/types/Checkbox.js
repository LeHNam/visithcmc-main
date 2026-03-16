import { useFormContext } from "react-hook-form";

export default function Checkbox({ name, placeholder, className }) {
    const {
        register,
        formState: { errors },
    } = useFormContext();

    return (
        <label className="flex items-center gap-2">
            <input className="checkbox" type="checkbox" {...register(name)} />
            {placeholder}
        </label>
    );
}
