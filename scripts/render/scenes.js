(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function dots(scene) {
    var html = [];
    var i;
    var maxDots = 7;
    for (i = 0; i < maxDots; i += 1) {
      if (scene.colors[i]) {
        html.push('<span class="swatch-dot is-on' + (scene.active ? "" : " is-dimmed") + '" style="background:' + scene.colors[i] + ';"></span>');
      } else {
        html.push('<span class="swatch-dot' + (scene.active ? "" : " is-dimmed") + '"></span>');
      }
    }
    return html.join("");
  }

  function sceneCard(scene) {
    return (
      '<article class="scene-card' +
      (scene.active ? " is-selected" : "") +
      '" data-action="activate-scene" data-scene-id="' +
      scene.id +
      '" aria-label="Activate ' +
      escapeHtml(scene.name) +
      '">' +
      '<div class="scene-card-main">' +
      '<div class="zone-text">' +
      '<div class="card-title-row"><span class="glyph glyph-scene" aria-hidden="true"></span><div class="card-title">' +
      escapeHtml(scene.name) +
      '</div></div><div class="meta">' +
      scene.zoneCount +
      " ZONES</div>" +
      "</div>" +
      '<div class="mini-swatches">' +
      dots(scene) +
      "</div>" +
      "</div>" +
      '<div class="scene-controls">' +
      '<button aria-label="Activate ' +
      escapeHtml(scene.name) +
      '" class="scene-radio' +
      (scene.active ? " is-on" : "") +
      '" data-action="activate-scene" data-scene-id="' +
      scene.id +
      '">' +
      '<span class="scene-radio-inner" aria-hidden="true"></span>' +
      "</button>" +
      '<button aria-label="Edit ' +
      escapeHtml(scene.name) +
      '" class="tiny-action icon-settings" data-action="open-scene-actions" data-scene-id="' +
      scene.id +
      '">' +
      '<svg class="tiny-icon-settings" viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<path d="M3 6h6M13 6h4M3 14h3M10 14h7"></path>' +
      '<circle cx="11" cy="6" r="2"></circle>' +
      '<circle cx="8" cy="14" r="2"></circle>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      "</article>"
    );
  }

  App.views = App.views || {};
  App.views.renderScenes = function (state) {
    var cards = [];
    var i;

    for (i = 0; i < state.scenes.length; i += 1) {
      cards.push(sceneCard(state.scenes[i]));
    }

    return (
      '<section class="view is-active">' +
      '<div class="scene-layout">' +
      '<div class="scene-hero">' +
      '<div class="boat-outline"></div>' +
      "</div>" +
      '<div class="scene-grid-wrap stack">' +
      '<div class="scene-grid">' +
      cards.join("") +
      '<button class="ghost-card" style="width:calc(33.333% - 8px);min-width:200px;" data-action="open-scene-form" data-scene-id="new">' +
      '<span class="ghost-plus">+</span>' +
      "<span>Set a new scene</span>" +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  };
})();
