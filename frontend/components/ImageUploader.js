import { useRef, useState } from 'react';

/**
 * Drag-and-drop / click-to-browse image file uploader.
 * Deliberately takes a real File object (multipart upload) instead of
 * a pasted image URL - mirrors how Django admin's ImageField widget works.
 */
export default function ImageUploader({ existingImageUrl, onFileSelected }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(existingImageUrl || null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    onFileSelected(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-xl cursor-pointer h-48 overflow-hidden transition ${
          dragActive ? 'border-brand-500 bg-brand-50' : 'border-gray-300 bg-gray-50'
        }`}
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-gray-500 px-4">
            <p className="font-medium">Drag & drop an image here</p>
            <p className="text-xs mt-1">or click to browse (PNG/JPG)</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}
