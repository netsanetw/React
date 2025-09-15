import React, { useState } from 'react';

const IMAGE_URLS = [
  "https://picsum.photos/id/237/400/300", // dog
  "https://picsum.photos/id/238/400/300", // random
  "https://picsum.photos/id/239/400/300", // random
  "https://picsum.photos/id/240/400/300", // random
];

const ImageCoursel = () => {
  const [imgIdx, setImgIdx] = useState(2);

  const prevImage = () => {
    setImgIdx((prev) => (prev === 0 ? IMAGE_URLS.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setImgIdx((prev) => (prev === IMAGE_URLS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col">
      <div className="text-center text-cyan-400 text-2xl">
        Dog {imgIdx + 1}
      </div>
      <div className="flex justify-center items-center">
        <button
          className="bg-orange-400 text-orange-100 rounded-full w-8 h-8"
          onClick={prevImage}   // ✅ call function directly
        >
          <i className="fa-solid fa-angles-left"></i>
        </button>

        <img
          className="m-8 rounded-lg w-[200px] h-[300px] object-cover"
          src={IMAGE_URLS[imgIdx]}
          alt="sample"
        />

        <button
          className="bg-orange-400 text-orange-100 rounded-full w-8 h-8"
          onClick={nextImage}   // ✅ call function directly
        >
          <i className="fa-solid fa-angles-right"></i>
        </button>
      </div>
    </div>
  );
};

export default ImageCoursel;
