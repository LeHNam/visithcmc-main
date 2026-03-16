import pb from "@/service/pb";

export const mediaUrl = (filePath, record = null) => {
    if (
        !filePath ||
        !filePath.startsWith ||
        filePath.startsWith("data:") ||
        filePath.startsWith("http") ||
        filePath.startsWith("/imgs/") ||
        filePath instanceof Blob
    ) {
        return filePath;
    }

    if (filePath.includes("/api/")) {
        const baseApiUrl = process.env.PB_BACKEND_URL;

        return new URL(filePath, baseApiUrl).href;
    }

    if (record) {
        return pb.files.getUrl(record, filePath);
    }

    return filePath;
};

// Preview image file
export const previewImage = (file) => {
    return new Promise((resolve) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            resolve(e.target.result);
        };

        reader.readAsDataURL(file);
    });
};
