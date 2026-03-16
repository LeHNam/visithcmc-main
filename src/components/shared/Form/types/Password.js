import { useState } from "react";

export default function Password({ onRegister, ...props }) {
    const [isShow, setIsShow] = useState(false);

    return (
        <div className="relative">
            <input
                {...onRegister()}
                {...props}
                type={isShow ? "text" : "password"}
            />
            <a
                className="absolute-center-y right-4 cursor-pointer"
                onClick={() => {
                    setIsShow(!isShow);
                }}
            >
                {/*{isShow ? (*/}
                {/*    <EyeSlash className="w-5 h-5" />*/}
                {/*) : (*/}
                {/*    <Eye className="w-5 h-5" />*/}
                {/*)}*/}
            </a>
        </div>
    );
}
