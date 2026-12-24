import Image from "next/image";

// Fleet Telematics visual: the finished frame of the "Improve Fleet Operations"
// scene on the locator.ae home page (ScrollShowcase / Scene1Icons), without its
// animation. Same screenshots and arrangement: the dashboard in a browser window,
// the mobile app in front of it, and the two callouts. Positions are in
// gps-tracking-uae.css (.fv-*).
export default function FleetVisual() {
  return (
    <div className="fv">
      <div className="fv-desk">
        <div className="fv-bar" aria-hidden="true">
          <span className="fv-dots"><i /><i /><i /></span>
          <span className="fv-url">https://mylocatorplus.com/</span>
        </div>
        <div className="fv-screen">
          <Image
            src="/showcase/desktop-dashboard.webp"
            alt="LOCATOR fleet dashboard with the vehicle list and a live map of Palm Jumeirah, Dubai"
            fill
            sizes="(max-width: 980px) 74vw, 460px"
            style={{ objectFit: "contain", objectPosition: "left top" }}
          />
        </div>
      </div>
      <div className="fv-phone">
        <Image
          src="/showcase/mobile-app.webp"
          alt="LOCATOR mobile app live view with a driver’s status and location details"
          fill
          sizes="(max-width: 980px) 28vw, 170px"
          style={{ objectFit: "cover", objectPosition: "center top" }}
        />
      </div>
      <div className="fv-pop desk">
        <Image
          src="/showcase/vehicle-hover-popup.webp"
          alt="LOCATOR vehicle popup with a moving vehicle’s speed, time and address"
          fill
          sizes="(max-width: 980px) 31vw, 190px"
          style={{ objectFit: "contain", objectPosition: "left top" }}
        />
      </div>
      <div className="fv-pop mob">
        <Image
          src="/showcase/map-satellite-toggle.png"
          alt="Map and satellite view switch on the LOCATOR map"
          fill
          sizes="(max-width: 980px) 27vw, 165px"
          style={{ objectFit: "contain", objectPosition: "left top" }}
        />
      </div>
    </div>
  );
}
