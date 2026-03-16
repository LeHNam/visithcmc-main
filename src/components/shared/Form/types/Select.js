export default function Select({ onRegister, options, ...props }) {
    return (
        <select {...onRegister()} {...props}>
            <option value="">Select</option>
            {options.map(({ label, value }) => (
                <option key={value} value={value}>
                    {label}
                </option>
            ))}
        </select>
    );
}
