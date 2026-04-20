(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function row(label, value, action, checked) {
    if (action === "toggle") {
      return (
        '<div class="settings-row">' +
        "<span>" +
        escapeHtml(label) +
        "</span>" +
        '<button aria-label="' +
        escapeHtml(label) +
        '" class="toggle' +
        (checked ? " is-on" : "") +
        '" data-action="toggle-setting" data-setting-key="' +
        value +
        '">' +
        '<span class="toggle-knob"></span>' +
        "</button>" +
        "</div>"
      );
    }

    return (
      '<div class="settings-row"><span>' +
      escapeHtml(label) +
      '</span><span class="meta">' +
      escapeHtml(value) +
      "</span></div>"
    );
  }

  App.views = App.views || {};
  App.views.renderSettings = function (state) {
    return (
      '<section class="view is-active">' +
      '<div class="stack">' +
      '<div class="settings-grid">' +
      '<article class="settings-card">' +
      '<div class="settings-title">Interface</div>' +
      '<div class="settings-list">' +
      row("Automatic theme sync", "autoTheme", "toggle", state.settings.autoTheme) +
      row("Reduced motion", "reducedMotion", "toggle", state.settings.reducedMotion) +
      row("Live status badges", "statusBadges", "toggle", state.settings.statusBadges) +
      row("Zone live preview", "livePreview", "toggle", state.settings.livePreview) +
      "</div>" +
      "</article>" +
      '<article class="settings-card">' +
      '<div class="settings-title">Environment</div>' +
      '<div class="settings-list">' +
      row("Provider shell", state.settings.providerShell) +
      row("Firmware", state.settings.firmwareVersion) +
      row("Browser profile", state.settings.browserProfile) +
      row("Panel mode", state.settings.panelMode) +
      "</div>" +
      "</article>" +
      '<article class="settings-card">' +
      '<div class="settings-title">Connectivity</div>' +
      '<div class="status-inline" style="margin-top:16px;"><span class="status-dot is-success"></span><span class="meta">Connected to ' +
      escapeHtml(state.device.name) +
      "</span></div>" +
      '<div class="tag-row">' +
      '<span class="tag">IP ' +
      escapeHtml(state.device.ip) +
      "</span>" +
      '<span class="tag">Zones ' +
      (state.zones.length - 1) +
      "</span>" +
      '<span class="tag">Scenes ' +
      state.scenes.length +
      "</span>" +
      '<span class="tag">Switches ' +
      state.switches.length +
      "</span>" +
      "</div>" +
      "</article>" +
      '<article class="settings-card">' +
      '<div class="settings-title">Roadmap placeholders</div>' +
      '<div class="tag-row">' +
      '<span class="tag">Diagnostics</span><span class="tag">Relay mapping</span><span class="tag">Brightness curve</span><span class="tag">MFD integration notes</span>' +
      "</div>" +
      "</article>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  };
})();
