(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function mainTabs(state) {
    var tabs = [
      { id: "zones", label: "Lighting Zones", count: state.zones.length - 1, icon: "◫" },
      { id: "scenes", label: "Lighting Scenes", count: state.scenes.length, icon: "◌" },
      { id: "switching", label: "Switching", count: state.switches.length + 23, icon: "⟷" }
    ];
    var html = [];
    var i;

    for (i = 0; i < tabs.length; i += 1) {
      var isActive = state.currentView === tabs[i].id;
      html.push(
        '<button class="nav-pill' +
          (isActive ? " is-active" : "") +
          '" data-action="set-view" data-view="' +
          tabs[i].id +
          '">' +
          '<span class="nav-dot" aria-hidden="true"></span>' +
          '<span class="nav-icon" aria-hidden="true">' +
          tabs[i].icon +
          "</span>" +
          '<span class="nav-label">' +
          escapeHtml(tabs[i].label) +
          '</span><span class="pill-count">' +
          tabs[i].count +
          "</span></button>"
      );
    }

    return html.join("");
  }

  App.renderHeader = function (state) {
    return (
      '<div class="topbar">' +
      '<div class="brand">YPHOS</div>' +
      '<div class="topbar-center">' +
      mainTabs(state) +
      "</div>" +
      '<div class="topbar-actions">' +
      '<button class="icon-pill" data-action="toggle-theme" aria-label="Toggle theme">' +
      (state.theme === "dark" ? "☼" : "◐") +
      "</button>" +
      '<button class="action-pill' +
      (state.currentView === "settings" ? " is-active" : "") +
      '" data-action="set-view" data-view="settings">Settings</button>' +
      '<button class="action-pill' +
      (state.currentView === "about" ? " is-active" : "") +
      '" data-action="set-view" data-view="about">About</button>' +
      "</div>" +
      "</div>"
    );
  };
})();
