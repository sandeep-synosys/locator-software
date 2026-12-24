// Markup of the interactive "Experience LOCATOR live" demo, as in the reference
// landing page. It is static HTML driven by live-demo-script.js (plain DOM code,
// sample data only), so React renders it once and never touches it again.
export const LIVE_DEMO_MARKUP = `
<div class="lv-switch" role="tablist" aria-label="Choose demo version"><button data-v="d" role="tab"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>Desktop software</button><button data-v="m" role="tab"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>Mobile app</button></div>
<p class="lv-tip" id="lvTip">Small screen? <button type="button" id="lvGoFull">Open full screen ⤢</button> or turn your phone sideways.</p>
<div class="lv-fitbox" id="lvFit">
<div class="lv" id="lv">
  <div class="lv-bar">
    <img src="/_next/image?url=%2Fbrand%2Flogo-white-worldmark.png&w=256&q=75" alt="LOCATOR" width="89" height="26" loading="lazy">
    <div class="ic" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/></svg>
      <svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M5 4L2 7M19 4l3 3"/></svg>
    </div>
    <span class="lv-date" id="lvClock"></span>
    <div class="lv-user"><span>English ▾</span><span>DEMO</span><i>D</i></div>
  </div>
  <div class="lv-body">
    <nav class="lv-rail" aria-label="Demo menu">
      <button data-m="dashboard"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Dashboard</button>
      <button data-m="live" class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M16 8l-2.5 6.5L7 17l2.5-6.5z"/></svg>Live</button>
      <button data-m="trips"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3"/><path d="M12 11v4M5 20h14M8 17h8"/></svg>Trips</button>
      <button data-m="reports"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>Reports</button>
      <button data-m="fleet"><svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/></svg>Fleet Manager</button>
      <button data-m="expense"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M8 15h3M14 15h3"/></svg>Expense Manager</button>
      <button data-m="zones"><svg viewBox="0 0 24 24"><path d="M6 21V4M6 4h10l-2 4 2 4H6"/></svg>Zone &amp; POIs</button>
      <button data-m="tasks"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 11l2 2 4-4M9 17h6"/></svg>Task Manager</button>
    </nav>

    <aside class="lv-side">
      <div class="lv-stabs" role="tablist">
        <button class="on" data-p="veh"><svg viewBox="0 0 24 24"><path d="M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3z"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/></svg>Vehicles</button>
        <button data-p="drv"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>Drivers</button>
        <button data-p="alr"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/></svg>Alerts</button>
      </div>

      <div class="lv-pane on" id="lvPveh">
        <div class="lv-tiles">
          <button class="lv-tile on" data-f="all"><b id="lvT-all">0</b>All Vehicles</button>
          <button class="lv-tile" data-f="moving"><b id="lvT-moving">0</b>Moving</button>
          <button class="lv-tile" data-f="idling"><b id="lvT-idling">0</b>Idling</button>
          <button class="lv-tile" data-f="parking"><b id="lvT-parking">0</b>Parking</button>
          <button class="lv-tile" data-f="nosignal"><b id="lvT-nosignal">0</b>No Signal</button>
        </div>
        <div class="lv-grp"><span class="lv-cb"></span><span>DEMO FLEET [<span id="lvGcount">0</span>]</span><small>Select all Groups ⌃</small></div>
        <div class="lv-list" id="lvList"></div>
        <label class="lv-search"><input id="lvSearch" type="search" placeholder="Search..." aria-label="Search vehicle"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></label>
      </div>

      <div class="lv-pane" id="lvPdrv"><div class="lv-list" id="lvDrivers"></div></div>

      <div class="lv-pane" id="lvPalr">
        <div class="lv-atabs"><button class="on" data-d="today">TODAY</button><button data-d="yday">YESTERDAY</button><button data-d="week">LAST WEEK</button></div>
        <div class="lv-af"><select id="lvAveh" aria-label="Vehicle"><option value="">All vehicles</option></select><select id="lvAtype" aria-label="Alert type"><option value="">All</option><option value="zone">Geofence</option><option value="speed">Overspeed</option><option value="idle">Idling</option><option value="ign">Ignition</option><option value="service">Service</option><option value="hours">After-hours</option></select><button id="lvAclear" aria-label="Clear filters">✕</button></div>
        <div class="lv-alist" id="lvAlist"></div>
      </div>
    </aside>

    <div class="lv-mapwrap" id="lvWrap">
      <svg class="lv-map" id="lvMap" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Demo map of Dubai with moving fleet vehicles"></svg>
      <div class="lv-hint" id="lvHint">👆 Click any vehicle</div>

      <div class="lv-ctl lv-mt"><button class="on" id="lvMapBtn" aria-label="Map view" title="Map"><svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14M15 6v14"/></svg></button><button id="lvSatBtn" aria-label="Satellite view" title="Satellite"><svg viewBox="0 0 24 24"><path d="M4 20l5-5M13 7l4 4M10 4l10 10-3 3L7 7z"/><path d="M3 14a7 7 0 0 0 7 7"/></svg></button></div>
      <div class="lv-ctl lv-lay">
        <button id="lvRouteBtn" aria-label="Trip history" title="Trips"><svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H16a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7.5"/></svg></button>
        <button id="lvMsBtn" aria-label="Search on map"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
        <label><input type="checkbox" id="lvZone" checked>Zone</label>
        <label><input type="checkbox" id="lvPoi" checked>POI</label>
        <label><input type="checkbox" id="lvTraffic">Traffic</label>
      </div>
      <div class="lv-ctl lv-fs"><button id="lvFull" aria-label="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
      <div class="lv-msearch" id="lvMs"><input id="lvMsIn" type="search" placeholder="Find a vehicle on the map…" aria-label="Find a vehicle on the map"></div>
      <div class="lv-ctl lv-side-ctl">
        <button id="lvRecenter" aria-label="Show all vehicles"><svg viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="5"/></svg></button>
        <button id="lvPeg" aria-label="Street view"><svg viewBox="0 0 24 24" style="stroke:#e8a317"><circle cx="12" cy="5" r="2.5" fill="#f5b72a"/><path d="M9 9h6l1 6h-2l-1 7h-2l-1-7H8z" fill="#f5b72a"/></svg></button>
      </div>
      <div class="lv-ctl lv-zoom"><button id="lvZin" aria-label="Zoom in">+</button><button id="lvZout" aria-label="Zoom out">−</button></div>
      <div class="lv-ctl lv-chip" id="lvChip"><span id="lvChipName"></span><button id="lvChipFollow" aria-label="Follow vehicle"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="#fff"/></svg></button><button id="lvChipX" aria-label="Close">✕</button></div>
      <div class="lv-attr">Demo map · sample data</div>
      <div class="lv-toasts" id="lvToasts" aria-live="polite"></div>

      <div class="lv-histbox" id="lvHist" hidden>
        <div class="lv-hh"><b id="lvhName"></b><select id="lvhPick" aria-label="Choose vehicle"></select></div>
        <div class="lv-hs" id="lvhStats">
          <div><span class="lv-k">Distance</span><strong id="lvhDist"></strong></div>
          <div><span class="lv-k">Duration</span><strong id="lvhDur"></strong></div>
          <div><span class="lv-k">Stops</span><strong id="lvhStops"></strong></div>
          <div><span class="lv-k">Max speed</span><strong id="lvhMax"></strong></div>
        </div>
        <div class="lv-play" id="lvhPlayRow"><button id="lvhPlay" aria-label="Play route">▶</button><div class="lv-track"><i id="lvhProg"></i></div></div>
        <p class="lv-note" id="lvhNote" hidden></p>
      </div>

      <div class="lv-panel" id="lvPanel" hidden>
        <div class="lv-ph"><div><b id="lvpName"></b><span class="lv-pill" id="lvpStatus"></span></div><button class="lv-x" id="lvpClose" aria-label="Close">×</button></div>
        <div class="lv-pg">
          <div><span class="lv-k">Speed</span><strong id="lvpSpeed"></strong></div>
          <div><span class="lv-k">Ignition</span><strong id="lvpIgn"></strong></div>
          <div><span class="lv-k">Driver</span><strong id="lvpDriver"></strong></div>
          <div class="full hide-m"><span class="lv-k">Fuel</span><div class="lv-fbar"><i id="lvpFuelBar"></i></div><small id="lvpFuel"></small></div>
          <div class="full"><span class="lv-k">Location</span><strong id="lvpLoc"></strong></div>
          <div class="full hide-m"><span class="lv-k">Odometer</span><strong id="lvpOdo"></strong></div>
        </div>
        <div class="lv-pa"><button class="lv-btn ghost" id="lvpHistBtn">Trip history</button><a class="lv-btn js-demo-cta" href="#demo-form">Book a demo</a></div>
      </div>

      <div class="lv-feat" id="lvFeat" hidden><div><b id="lvFeatT"></b><p id="lvFeatP"></p><div class="lv-pa"><button class="lv-btn ghost" id="lvFeatBack">Back to Live</button><a class="lv-btn js-demo-cta" href="#demo-form">Book a demo</a></div></div></div>
    </div>
  </div>
  <!-- PHONE VERSION: same flow as the LOCATOR mobile app (sample data) -->
  <div class="lvm" id="lvm">
    <div class="lvm-sb" aria-hidden="true"><span id="lvmSbT">12:00</span><i></i><span><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="#fff"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.5"/><rect x="23.5" y="4" width="2" height="4" rx="1"/></svg></span></div>
    <section class="lvm-s lvm-home on" data-s="home">
      <div class="lvm-hh"><button data-act="menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h11M4 18h7"/></svg></button><img src="/_next/image?url=%2Fbrand%2Flogo-white-worldmark.png&w=256&q=75" alt="LOCATOR" width="103" height="30" loading="lazy"><button data-go="alerts" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/></svg><span class="dot"></span></button></div>
      <div class="lvm-body">
        <div class="lvm-dash">
          <div class="lvm-donut"><svg viewBox="0 0 180 180" id="lvmDonut"></svg><div><b id="lvmTotal">0</b><span>Total</span></div></div>
          <div class="lvm-stats">
            <button data-go="live" data-f="moving"><em aria-hidden="true"><svg viewBox="0 0 32 32" style="stroke:#2fb53f"><circle cx="18" cy="17" r="9"/><circle cx="18" cy="17" r="5.5"/><circle cx="18" cy="17" r="1.6"/><path d="M2 12h6M4 16h4M3 20h5"/></svg></em><i style="background:#2fb53f">Moving</i><b id="lvmS-moving">0</b></button>
            <button data-go="live" data-f="idling"><em aria-hidden="true"><svg viewBox="0 0 32 32" style="stroke:#f5a524"><circle cx="18" cy="17" r="9"/><circle cx="18" cy="17" r="5.5"/><circle cx="18" cy="17" r="1.6"/><circle cx="10" cy="7" r="5" fill="#fff"/><path d="M10 4.5V7l1.7 1.2"/></svg></em><i style="background:#f5a524">Idling</i><b id="lvmS-idling">0</b></button>
            <button data-go="live" data-f="parking"><em aria-hidden="true"><svg viewBox="0 0 32 32" style="stroke:#ef4444"><circle cx="18" cy="17" r="9"/><circle cx="18" cy="17" r="5.5"/><circle cx="18" cy="17" r="1.6"/><circle cx="10" cy="7" r="5" fill="#fff"/><path d="M8.6 9.6V4.6h2a1.5 1.5 0 0 1 0 3h-2"/></svg></em><i style="background:#ef4444">Stopped</i><b id="lvmS-parking">0</b></button>
          </div>
        </div>
        <div class="lvm-grid">
          <button class="lvm-card c-live" data-go="live"><b>Live View</b><small>Current location of vehicle</small><span class="wm" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="11" r="3"/><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/></svg></span><i><svg viewBox="0 0 24 24"><circle cx="12" cy="11" r="3"/><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/></svg></i></button>
          <button class="lvm-card c-trips" data-go="trips"><b>Trips</b><small>Complete route travelled</small><span class="wm" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="7" cy="6" r="2.5"/><path d="M7 8.5V12h8a3 3 0 0 1 0 6H9"/><circle cx="7" cy="18" r="2"/></svg></span><i><svg viewBox="0 0 24 24"><circle cx="7" cy="6" r="2.5"/><path d="M7 8.5V12h8a3 3 0 0 1 0 6H9"/><circle cx="7" cy="18" r="2"/></svg></i></button>
          <button class="lvm-card c-report" data-go="report"><b>Report</b><small>Detailed text reports</small><span class="wm" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></span><i><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></i></button>
          <button class="lvm-card c-summary" data-go="summary"><b>Summary</b><small>Usage of the vehicle</small><span class="wm" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span><i><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></i></button>
        </div>
      </div>
      <nav class="lvm-nav"><button data-go="map" aria-label="All vehicles on map"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="2.5"/><path d="M12 17s-5-4-5-8a5 5 0 0 1 10 0c0 4-5 8-5 8zM5 13c-2 1-2 3 0 4M19 13c2 1 2 3 0 4M8 20h8"/></svg></button><button aria-label="Home"><span class="home"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg></span></button><button data-go="report" aria-label="Reports"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="13" height="17" rx="2"/><path d="M8 3v3h5V3M7 10h7M7 14h4"/><circle cx="18" cy="17" r="4" fill="#fff"/><path d="M18 15v2l1.5 1"/></svg></button></nav>
    </section>

    <section class="lvm-s" data-s="live">
      <div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t">Vehicles - Live View</span><button data-act="lsearch" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button></div>
      <div class="lvm-body">
        <div class="lvm-tabs" id="lvmTabs">
          <button class="on" data-f="all" style="--c:#2f6ff0"><b>0</b>All</button>
          <button data-f="moving" style="--c:#2fb53f"><b>0</b>Moving</button>
          <button data-f="parking" style="--c:#ef4444"><b>0</b>Parking</button>
          <button data-f="idling" style="--c:#f5a524"><b>0</b>Idling</button>
          <button data-f="nosignal" style="--c:#777"><b>0</b>Offline</button>
        </div>
        <label class="lvm-search" id="lvmLsearch" hidden><input type="search" placeholder="Search Vehicle" aria-label="Search vehicle"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></label>
        <div class="lvm-grp">DEMO FLEET <span>[<em class="n" style="font-style:normal">10</em>] <i class="lvm-chk"></i></span></div>
        <div id="lvmLive"></div>
      </div>
    </section>

    <section class="lvm-s lvm-map" data-s="map">
      <div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t" id="lvmMapT">Vehicles - Live View</span></div>
      <div class="lvm-mapbox" id="lvmMapbox">
        <div class="lvm-o lvm-mtype"><button class="on" data-mt="map">Map</button><button data-mt="sat">Satelite</button></div>
        <div class="lvm-o lvm-mute"><button data-act="mute" aria-label="Alert sound"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6"/></svg></button></div>
        <label class="lvm-o lvm-traf">Traffic <input type="checkbox" id="lvmTraffic"></label>
        <div class="lvm-o lvm-side"><button data-act="street" aria-label="Street view"><svg viewBox="0 0 24 24" style="stroke:#2f6ff0"><circle cx="12" cy="5" r="2.5"/><path d="M9 9h6l1 6h-2l-1 6h-2l-1-6H8zM5 20c0-1.5 3-2.5 7-2.5s7 1 7 2.5"/></svg></button><div class="lvm-zm"><button data-act="zin" aria-label="Zoom in">+</button><button data-act="zout" aria-label="Zoom out">−</button></div></div>
        <button class="lvm-o lvm-help" data-act="help"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>Help</button>
        <div class="lvm-info" id="lvmInfo"><b><em id="lvmIname" style="font-style:normal"></em><span id="lvmIst"></span></b><p id="lvmIaddr"></p></div>
        <div class="lvm-acts">
          <button data-act="call" aria-label="Call driver"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></button>
          <button data-act="sms" aria-label="Send message"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4zM8 10h.01M12 10h.01M16 10h.01"/></svg></button>
          <button data-act="whatsapp" aria-label="WhatsApp driver"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg></button>
          <button data-act="driver" aria-label="Driver details"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><path d="M9 9h6l1 6h-2l-1 6h-2l-1-6H8zM5 20c0-1.5 3-2.5 7-2.5s7 1 7 2.5"/></svg></button>
          <button data-act="playback" aria-label="Route playback"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 9v6l5-3zM16 9v6"/></svg></button>
          <button data-act="share" aria-label="Share location"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button>
          <button data-act="navigate" aria-label="Navigate to vehicle"><svg viewBox="0 0 24 24"><path d="M21 3L3 10.5l7.5 3 3 7.5z"/></svg></button>
          <button data-act="pin" aria-label="Nearby places"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5"/><path d="M12 10.5V21"/></svg></button>
        </div>
      </div>
    </section>

    <section class="lvm-s lvm-pick" data-s="trips"></section>
    <section class="lvm-s lvm-pick" data-s="report"></section>

    <section class="lvm-s" data-s="summary">
      <div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t">Vehicles Summary</span></div>
      <div class="lvm-body"><label class="lvm-search"><input type="search" placeholder="Search Vehicle" aria-label="Search vehicle" data-filter="lvmSum"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></label><div class="lvm-grp">DEMO FLEET <span>[10]</span></div><div id="lvmSum"></div></div>
    </section>

    <section class="lvm-s" data-s="sumdetail">
      <div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t" id="lvmSdT">Summary</span></div>
      <div class="lvm-body" id="lvmSd"></div>
    </section>

    <section class="lvm-s" data-s="alerts">
      <div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t">Notifications</span></div>
      <div class="lvm-body" id="lvmAlerts"></div>
    </section>

    <div class="lvm-toast" id="lvmToast" role="status"></div>
  </div>
</div>
</div>
`;
