export default function Loading({
    className = "w-full h-full flex items-center justify-center",
}) {
    return (
        <div className={`relative ${className}`}>
            <div className="bb-loading" />
        </div>
    );
}
