export const uploadFile = async(file, path, folder, id, type = "image") => {

    if (type != "image" || type != "video" || type != "raw") throw "type should be image or video or raw";
    if (!file) throw "no file received";

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
    formData.append("folder", (path ?? "") + "/" + (folder ?? ""));
    id && formData.append("public_id", id);

    const res = await fetch(import.meta.env.VITE_CLOUDINARY_CLOUD_NAME + "/" + type + "/upload", { method: "POST", body: formData });

    if (!res.ok) {
        throw "Upload failed";
    }

    return await res.json();
}