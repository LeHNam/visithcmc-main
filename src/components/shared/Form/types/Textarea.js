export default function Textarea({ onRegister, ...props }) {
    return <textarea {...onRegister()} {...props} />;
}
