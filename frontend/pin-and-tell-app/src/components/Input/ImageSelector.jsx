import React, { useEffect, useRef, useState } from "react";
import { FaRegFileImage } from "react-icons/fa6";
import { MdDeleteOutline } from "react-icons/md";

const ImageSelector = ({ image, setImage, handleDeleteImg }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  const onchooseFile = () => {
    inputRef.current.click();
  };

  const handleRemoveImage = () => {
    setImage(null);
    handleDeleteImg();
  };

  useEffect(() => {
    //If the image prop is a string, set is as the preview url
    if (typeof image === "string") {
      setPreviewUrl(image);
    } else if (image) {
      //if the image prop is a file object create a preview url
      setPreviewUrl(URL.createObjectURL(image));
    } else {
      //if there is no image clear the preview url
      setPreviewUrl(null);
    }
    return () => {
      if (previewUrl && typeof previewUrl === "string" && !image) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [image]);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <button
          className="w-full h-[220px] flex flex-col items-center justify-center gap-4 bg-cyan-50 rounded-lg border border-cyan-100 hover:bg-cyan-100 transition"
          onClick={() => {
            onchooseFile();
          }}
        >
          <div className="w-16 h-16 flex items-center justify-center bg-cyan-100 rounded-full border border-cyan-200">
            <FaRegFileImage className="text-2xl text-cyan-600" />
          </div>
          <p className="text-sm text-cyan-800">Browse image file to upload</p>
        </button>
      ) : (
        <div className="w-full relative">
          <img
            src={previewUrl}
            alt="Selected"
            className="w-full h-[300px] object-cover rounded-lg shadow-md"
          />

          <button
            className="btn-small btn-delete absolute top-2 right-2"
            onClick={handleRemoveImage}
          >
            <MdDeleteOutline className="text-lg" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageSelector;
