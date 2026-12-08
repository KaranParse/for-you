
import { useState } from "react";

function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const base = import.meta.env.BASE_URL;

  const photos = [
    `${base}photos/photo1.jpeg`,
    `${base}photos/photo2.jpeg`,
    `${base}photos/photo3.jpeg`,
  ];
  return (
    <section id="gallery" className="gallery-section">
      <h2>Beautiful Memories 📸</h2>
      <p>Some special moments to remember forever 💗</p>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Birthday memory ${index + 1}`}
            onClick={() => setSelectedPhoto(photo)}
          />
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedPhoto(null)}
          >
            ✕
          </button>

          <img
            src={selectedPhoto}
            alt="Selected birthday memory"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default Gallery;
