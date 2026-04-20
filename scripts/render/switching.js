(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function switchCard(item) {
    return (
      '<article class="switch-card">' +
      '<div class="switch-body">' +
      '<div class="switch-top">' +
      "<div>" +
      '<div class="helper" style="font-size:24px;">' +
      (item.icon === "bolt" ? "⚡" : item.icon === "thermometer" ? "❄" : "◔") +
      "</div>" +
      '<div class="card-title">' +
      escapeHtml(item.name) +
      "</div>" +
      "</div>" +
      '<button aria-label="Toggle ' +
      escapeHtml(item.name) +
      '" class="toggle' +
      (item.on ? " is-on" : "") +
      '" data-action="toggle-switch" data-switch-id="' +
      item.id +
      '">' +
      '<span class="toggle-knob"></span>' +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="switch-footer">⚙ Settings</div>' +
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
      '<button class="ghost-card" style="min-width:190px;" data-action="add-switch">' +
      '<span class="ghost-plus">+</span><span>Set a new switch</span></button>' +
      "</div>" +
      "</div>" +
      "</section>"
    );
  };
})();
