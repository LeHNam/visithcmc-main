import { useState } from "react";

import { previewImage } from "@/utils/media";

import Image from "../../Image";

export default function Avatar({ updateValue, getValues, name, record }) {
    const [preview, setPreview] = useState(getValues(name));

    const handleSelectFile = () => {
        const input = document.createElement("input");

        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) => {
            const file = e.target?.files?.[0];

            if (!file) {
                return;
            }

            updateValue(file);

            previewImage(file).then((p) => {
                setPreview(p);
            });
        };
        input.click();
    };

    console.log("record", record);

    return (
        <div className="flex gap-5 items-center mt-5">
            <Image
                alt="avatar"
                className="rounded-full w-[160px] h-[160px] object-cover flex-none"
                height={160}
                record={record}
                src={preview || "/api/original/media/image_2dFOkHeC4J.png"}
                unoptimized
                width={160}
            />

            <div className="space-y-3">
                <button
                    className="btn btn-primary border-white hover:border-gray-500 gap-3 px-6"
                    onClick={handleSelectFile}
                    type="button"
                >
                    <svg
                        fill="none"
                        height="24"
                        viewBox="0 0 24 24"
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12 5V15M12 5C11.3 5 9.992 6.994 9.5 7.5M12 5C12.7 5 14.008 6.994 14.5 7.5"
                            stroke="white"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                        />
                        <path
                            d="M5 19H19"
                            stroke="white"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                        />
                    </svg>
                    Upload avatar
                </button>
                <p className="text-sm text-neutral-500">
                    The profile picture has a maximum size of 1200x1200px.
                    Support PNG, JPEG, JPG
                </p>
            </div>
        </div>
    );
}
