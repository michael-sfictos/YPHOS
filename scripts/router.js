(function () {
  var App = (window.YphosApp = window.YphosApp || {});

  function renderView(state) {
    var views = App.views || {};

    if (state.currentView === "zones") {
      return views.renderZones(state);
    }
    if (state.currentView === "scenes") {
      return views.renderScenes(state);
    }
    if (state.currentView === "switching") {
      return views.renderSwitching(state);
    }
    if (state.currentView === "settings") {
      return views.renderSettings(state);
    }
    return views.renderAbout(state);
  }

  App.router = {
    render: renderView
  };
})();
