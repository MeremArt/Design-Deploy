import Image from "next/image";
import { photoCategories, photos } from "@/utils/data/studio";

function Photography() {
  const filled = new Set(photos.map((photo) => photo.category));
  const openSlots = photoCategories.filter((category) => !filled.has(category));
  return (
    <section id="photography" className="section-shell">
      <div className="section-heading section-heading--row">
        <div>
          <p className="kicker">Photography &amp; illustration</p>
          <h2>Weddings, events and brands, delivered on a site, not a download link.</h2>
        </div>
        <p>The first portfolio shoots are underway and booking for 2027 is open. Until then, here is how we tell stories visually.</p>
      </div>
      <div className="photo-grid">
        {photos.map((photo) => (
          <figure key={photo.src} className={`photo-tile ${photo.wide ? "photo-tile--wide" : ""}`}>
            <div className="photo-tile__frame"><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) 100vw, 600px" /></div>
            <figcaption>{photo.category}</figcaption>
          </figure>
        ))}
        {openSlots.map((category) => <div key={category} className="photo-slot"><div className="f2s__corners"><i /><i /><i /><i /></div><span>{category}</span><small>Coming 2027</small></div>)}
      </div>
    </section>
  );
}

export default Photography;
