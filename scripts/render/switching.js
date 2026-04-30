(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  var SVG_ICONS = {
    droplet:
      '<svg class="switch-card__icon-svg" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3.2c0 0-5.2 6.5-5.2 10.4a5.2 5.2 0 1 0 10.4 0C17.2 9.7 12 3.2 12 3.2Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M15.5 7.8c1.4 1.7 2.5 3.8 2.5 5.8a6 6 0 1 1-12 0c0-2.3 1.4-4.7 2.9-6.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/></svg>',
    thermometer:
      '<svg class="switch-card__icon-svg" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 13.2V5a2 2 0 1 1 4 0v8.2a4 4 0 1 1-4 0Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M12 15.5v-5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity="0.5"/></svg>',
    bolt:
      '<svg class="switch-card__icon-svg" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 10-13h-7l0-7z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    settings:
      '<svg class="switch-card__footer-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M7.82924 16.1424L8.31628 17.2378C8.46106 17.5639 8.69734 17.8409 8.99647 18.0353C9.29559 18.2298 9.6447 18.3332 10.0015 18.3332C10.3582 18.3332 10.7073 18.2298 11.0065 18.0353C11.3056 17.8409 11.5419 17.5639 11.6866 17.2378L12.1737 16.1424C12.3471 15.7538 12.6387 15.4297 13.007 15.2165C13.3777 15.0027 13.8065 14.9116 14.232 14.9563L15.4237 15.0832C15.7784 15.1207 16.1364 15.0545 16.4543 14.8926C16.7721 14.7307 17.0362 14.4801 17.2144 14.1711C17.3929 13.8623 17.4779 13.5084 17.4592 13.1522C17.4405 12.7961 17.3188 12.453 17.1089 12.1647L16.4033 11.1952C16.1521 10.8474 16.0178 10.4288 16.02 9.99984C16.0199 9.57199 16.1554 9.15513 16.407 8.8091L17.1126 7.83965C17.3225 7.5513 17.4442 7.20823 17.4629 6.85206C17.4816 6.4959 17.3966 6.14195 17.2181 5.83317C17.0399 5.5242 16.7758 5.27358 16.458 5.11169C16.1401 4.94981 15.7821 4.88361 15.4274 4.92113L14.2357 5.04799C13.8102 5.09268 13.3814 5.0016 13.0107 4.7878C12.6417 4.57338 12.35 4.24764 12.1774 3.85724L11.6866 2.76187C11.5419 2.43581 11.3056 2.15877 11.0065 1.96434C10.7073 1.76991 10.3582 1.66645 10.0015 1.6665C9.6447 1.66645 9.29559 1.76991 8.99647 1.96434C8.69734 2.15877 8.46106 2.43581 8.31628 2.76187L7.82924 3.85724C7.65668 4.24764 7.36497 4.57338 6.99591 4.7878C6.62526 5.0016 6.19647 5.09268 5.77091 5.04799L4.57554 4.92113C4.22081 4.88361 3.86282 4.94981 3.54497 5.11169C3.22711 5.27358 2.96305 5.5242 2.7848 5.83317C2.60632 6.14195 2.52128 6.4959 2.54002 6.85206C2.55876 7.20823 2.68046 7.5513 2.89035 7.83965L3.59591 8.8091C3.84753 9.15513 3.98302 9.57199 3.98295 9.99984C3.98302 10.4277 3.84753 10.8445 3.59591 11.1906L2.89035 12.16C2.68046 12.4484 2.55876 12.7914 2.54002 13.1476C2.52128 13.5038 2.60632 13.8577 2.7848 14.1665C2.96323 14.4753 3.22732 14.7258 3.54513 14.8877C3.86294 15.0495 4.22084 15.1158 4.57554 15.0785L5.76721 14.9517C6.19276 14.907 6.62155 14.9981 6.99221 15.2119C7.36265 15.4257 7.65571 15.7515 7.82924 16.1424Z" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.99998 12.4998C11.3807 12.4998 12.5 11.3805 12.5 9.99984C12.5 8.61913 11.3807 7.49984 9.99998 7.49984C8.61926 7.49984 7.49998 8.61913 7.49998 9.99984C7.49998 11.3805 8.61926 12.4998 9.99998 12.4998Z" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function featureIcon(iconKey) {
    if (iconKey === "bolt") {
      return SVG_ICONS.bolt;
    }
    if (iconKey === "thermometer") {
      return SVG_ICONS.thermometer;
    }
    return SVG_ICONS.droplet;
  }

  function switchCard(item) {
    var on = item.on;
    var stateClass = on ? "switch-card--on" : "switch-card--off";
    return (
      '<article class="switch-card ' + stateClass + '">' +
      '<div class="switch-card__panel" data-action="toggle-switch" data-switch-id="' +
      item.id +
      '">' +
      '<div class="switch-card__leading">' +
      '<div class="switch-card__icon-wrap">' +
      featureIcon(item.icon) +
      "</div>" +
      '<h3 class="switch-card__title">' +
      escapeHtml(item.name) +
      "</h3>" +
      "</div>" +
      '<button type="button" aria-label="Toggle ' +
      escapeHtml(item.name) +
      '" class="switch-card__toggle toggle' +
      (on ? " is-on" : "") +
      '" data-action="toggle-switch" data-switch-id="' +
      item.id +
      '">' +
      '<span class="toggle-knob"></span>' +
      "</button>" +
      "</div>" +
      '<div class="switch-card__footer">' +
      '<button type="button" class="switch-card__footer-row" data-action="open-switch-settings" data-switch-id="' +
      item.id +
      '" aria-label="Settings for ' +
      escapeHtml(item.name) +
      '">' +
      SVG_ICONS.settings +
      '<span class="switch-card__footer-label">Settings</span>' +
      "</button>" +
      "</div>" +
      "</article>"
    );
  }

  App.views = App.views || {};
  App.views.renderSwitching = function (state) {
    var cards = [];
    var i;

    for (i = 0; i < state.switches.length; i += 1) {
      cards.push(switchCard(state.switches[i]));
    }

    return (
      '<section class="view is-active">' +
      '<div class="stack">' +
      '<div class="switch-grid">' +
      cards.join("") +
      '<button type="button" class="ghost-card" data-action="add-switch">' +
      '<span class="ghost-plus">+</span><span>Set a new switch</span></button>' +
      "</div>" +
      "</div>" +
      "</section>"
    );
  };
})();
