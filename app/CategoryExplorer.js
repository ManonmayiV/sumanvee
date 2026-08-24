"use client";

import { useState } from "react";
import Image from "next/image";
import { categories } from "./data";

export default function CategoryExplorer() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId);

  return (
    <div className="explorer">
      <div className="tabs" role="tablist" aria-label="Event categories">
        {categories.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={cat.id === activeId}
            className={`tab ${cat.id === activeId ? "tab--active" : ""}`}
            onClick={() => setActiveId(cat.id)}
          >
            <span className="tab__emoji" aria-hidden="true">
              {cat.emoji}
            </span>
            {cat.name}
          </button>
        ))}
      </div>

      <div className="panel" role="tabpanel">
        <p className="panel__blurb">{active.blurb}</p>
        <div className="gallery">
          {active.images.map((img, i) => (
            <figure className="gallery__item" key={i}>
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="gallery__img"
                sizes="(max-width: 700px) 100vw, 33vw"
              />
              <figcaption className="gallery__caption">{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
