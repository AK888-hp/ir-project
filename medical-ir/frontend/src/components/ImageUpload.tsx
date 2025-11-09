import { useState } from "react";
import { api } from "../APIs/customAPI";

const ImageUpload = () => {
    const [image, setImage] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!image) return alert("Select an image");

    const formData = new FormData();
    formData.append("image", image);
    formData.append("description", description);
    formData.append("tags", tags);

    try {
      const res = await api.post("/images/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(`✅ Uploaded successfully: ${res.data.url}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed");
    }
  };

  return (
    <div className="p-6 bg-gray-900 text-white rounded-xl shadow-md w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Upload Medical Image</h2>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
        className="mb-3"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="block w-full p-2 mb-3 bg-gray-800 rounded"
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="block w-full p-2 mb-3 bg-gray-800 rounded"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
      >
        Upload
      </button>
      {message && <p className="mt-3 text-sm">{message}</p>}
    </div>
  );
}

export default ImageUpload
