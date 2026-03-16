export default function Input({ onRegister, ...props }) {
    return <input {...onRegister()} {...props} />;
}
