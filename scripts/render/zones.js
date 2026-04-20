(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function swatchDots(zones) {
    var html = [];
    var i;
    for (i = 0; i < zones.length; i += 1) {
      html.push(
        '<span class="swatch-dot' +
          (zones[i].on ? " is-on" : "") +
          '" style="' +
          (zones[i].on ? "background:" + zones[i].color + ";" : "") +
          '"></span>'
      );
    }
    return html.join("");
  }

  function zoneStatus(state) {
    var sampleZones = state.zones.slice(1, 8);
    var activeCount = 0;
    var i;
    for (i = 0; i < sampleZones.length; i += 1) {
      if (sampleZones[i].on) {
        activeCount += 1;
      }
    }

    return (
      '<article class="summary-card summary-card-zones' +
      (activeCount === 0 ? " is-off" : "") +
      '">' +
      '<div class="summary-top">' +
      '<div class="summary-copy">' +
      '<div class="summary-label-row"><span class="glyph glyph-grid" aria-hidden="true"></span><div class="summary-label">All Zones</div></div>' +
      '<div class="summary-subtitle">' +
      (activeCount === 0
        ? sampleZones.length + " ZONES - All Turned OFF"
        : sampleZones.length + " ZONES - " + activeCount + " Turned ON") +
      "</div>" +
      "</div>" +
      '<button aria-label="Toggle all zones" class="icon-button icon-power' +
      (activeCount > 0 ? " is-on" : "") +
      '" data-action="toggle-all-zones"><span aria-hidden="true">⏻</span></button>' +
      "</div>" +
      '<div class="summary-swatches">' +
      swatchDots(sampleZones) +
      "</div>" +
      "</article>"
    );
  }

  function saveSceneCard() {
    return (
      '<button class="ghost-card" data-action="open-scene-form" data-scene-id="new">' +
      '<span class="ghost-plus">+</span>' +
      "<span>Save zones as a scene</span>" +
      "</button>"
    );
  }

  function zoneCard(zone) {
    var railHeight = zone.on ? "56%" : "0";
    return (
      '<article class="card zone-card' +
      (zone.on ? "" : " is-off") +
      '" data-action="toggle-zone" data-zone-id="' +
      zone.id +
      '" aria-label="Toggle ' +
      escapeHtml(zone.name) +
      '">' +
      '<div class="zone-swatch-rail">' +
      '<div class="zone-swatch-track">' +
      '<div class="zone-swatch-fill" style="height:' +
      railHeight +
      ";background:" +
      zone.color +
      ';">' +
      '<span class="zone-swatch-white-indicator"></span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="zone-card-body">' +
      '<div class="card-top">' +
      '<div class="zone-text">' +
      '<div class="card-title-row"><span class="glyph glyph-zone" aria-hidden="true"></span><div class="card-title">' +
      escapeHtml(zone.name) +
      '</div></div><div class="card-copy">Red ' +
      zone.red +
      " Green " +
      zone.green +
      " Blue " +
      zone.blue +
      " White " +
      zone.white +
      "</div>" +
      "</div>" +
      '<button aria-label="Toggle ' +
      escapeHtml(zone.name) +
      '" class="icon-button icon-power' +
      (zone.on ? " is-on" : "") +
      '" data-action="toggle-zone" data-zone-id="' +
      zone.id +
      '">' +
      '<span aria-hidden="true">⏻</span>' +
      "</button>" +
      "</div>" +
      '<div class="card-footer">' +
      '<button aria-label="Edit ' +
      escapeHtml(zone.name) +
      '" class="tiny-action icon-settings" data-action="open-zone-editor" data-zone-id="' +
      zone.id +
      '">' +
      '<svg class="tiny-icon-settings" viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<path d="M3 6h6M13 6h4M3 14h3M10 14h7"></path>' +
      '<circle cx="11" cy="6" r="2"></circle>' +
      '<circle cx="8" cy="14" r="2"></circle>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  App.views = App.views || {};
  App.views.renderZones = function (state) {
    var cards = [];
    var i;

    for (i = 1; i < state.zones.length; i += 1) {
      cards.push(zoneCard(state.zones[i]));
    }

    return (
      '<section class="view is-active">' +
      '<div class="stack">' +
      '<div class="section-grid">' +
      zoneStatus(state) +
      saveSceneCard() +
      "</div>" +
      '<div class="card-grid">' +
      cards.join("") +
      "</div>" +
      '<div class="summary-card" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;">' +
      '<div class="stack" style="gap:8px;">' +
      '<div class="section-title">Device status</div>' +
      '<div class="status-inline"><span class="status-dot is-success"></span><span class="meta">Connected to ' +
      escapeHtml(state.device.name) +
      " at " +
      escapeHtml(state.device.ip) +
      "</span></div>" +
      "</div>" +
      '<button class="button-pill is-ghost" data-action="open-zone-editor" data-zone-id="all">Edit all zones</button>' +
      "</div>" +
      "</div>" +
      "</section>"
    );
  };
})();
