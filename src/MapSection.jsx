function MapSection({ map }) {
  if (!map || (!map.embed_url && !map.location)) {
    return null;
  }

  const zoomLevel = map.zoom || 11;
  const mapSrc =
    map.embed_url ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      map.location
    )}&t=&z=${zoomLevel}&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="contact-map-section" aria-label="Location Map">
      <iframe
        src={mapSrc}
        title={map.location ? `Map of ${map.location}` : 'Location Map'}
        className="contact-map-iframe"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
    </section>
  );
}

export default MapSection;