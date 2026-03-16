export default function PhoneField({ onRegister, className, ...props }) {
    return (
        <div className="flex items-center bg-white">
            <select className="select select-lg select-light !border-r-0">
                <option value="84">VN (+84)</option>
            </select>
            <span className="w-[1px] h-[30px] bg-neutral-400" />
            <input
                {...onRegister()}
                {...props}
                className={`${className} !border-l-0`}
            />
        </div>
    );
}
