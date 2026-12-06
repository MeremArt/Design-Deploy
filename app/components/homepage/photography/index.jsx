import Image from "next/image";
import { photoCategories, photos } from "@/utils/data/studio";

function Photography() {
  return (
    <section id="photography" className="section-shell">
      <div className="section-heading section-heading--row">
        <div>
          <p className="kicker">Photography</p>
          <h2>Weddings, events and brands — delivered on a site, not a download link.</h2>
        </div>
        <p>{photos.length ? "Selected work." : "The first portfolio shoots are underway. Booking for 2027 is open."}</p>
      </div>
      {photos.length ? (
        <div className="photo-grid">
          {photos.map((photo) => <figure key={photo.src}><Image src={photo.src} alt={photo.alt} width={800} height={1000} /><figcaption>{photo.category}</figcaption></figure>)}
        </div>
      ) : (
        <div className="photo-grid photo-grid--empty">
          {photoCategories.map((category) => <div key={category} className="photo-slot"><div className="f2s__corners"><i /><i /><i /><i /></div><span>{category}</span></div>)}
        </div>
      )}
    </section>
  );
}

export default Photography;
