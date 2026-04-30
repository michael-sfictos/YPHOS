(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  /** Figma icons (grid / image / toggle); stroke uses currentColor for theme */
  var NAV_ICON_ZONES =
    '<svg class="nav-icon-svg" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M7 2.5H3.83333C3.36662 2.5 3.13327 2.5 2.95501 2.59083C2.79821 2.67072 2.67072 2.79821 2.59083 2.95501C2.5 3.13327 2.5 3.36662 2.5 3.83333V7C2.5 7.46671 2.5 7.70007 2.59083 7.87833C2.67072 8.03513 2.79821 8.16261 2.95501 8.24251C3.13327 8.33333 3.36662 8.33333 3.83333 8.33333H7C7.46671 8.33333 7.70007 8.33333 7.87833 8.24251C8.03513 8.16261 8.16261 8.03513 8.24251 7.87833C8.33333 7.70007 8.33333 7.46671 8.33333 7V3.83333C8.33333 3.36662 8.33333 3.13327 8.24251 2.95501C8.16261 2.79821 8.03513 2.67072 7.87833 2.59083C7.70007 2.5 7.46671 2.5 7 2.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M16.1667 2.5H13C12.5333 2.5 12.2999 2.5 12.1217 2.59083C11.9649 2.67072 11.8374 2.79821 11.7575 2.95501C11.6667 3.13327 11.6667 3.36662 11.6667 3.83333V7C11.6667 7.46671 11.6667 7.70007 11.7575 7.87833C11.8374 8.03513 11.9649 8.16261 12.1217 8.24251C12.2999 8.33333 12.5333 8.33333 13 8.33333H16.1667C16.6334 8.33333 16.8667 8.33333 17.045 8.24251C17.2018 8.16261 17.3293 8.03513 17.4092 7.87833C17.5 7.70007 17.5 7.46671 17.5 7V3.83333C17.5 3.36662 17.5 3.13327 17.4092 2.95501C17.3293 2.79821 17.2018 2.67072 17.045 2.59083C16.8667 2.5 16.6334 2.5 16.1667 2.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M16.1667 11.6667H13C12.5333 11.6667 12.2999 11.6667 12.1217 11.7575C11.9649 11.8374 11.8374 11.9649 11.7575 12.1217C11.6667 12.2999 11.6667 12.5333 11.6667 13V16.1667C11.6667 16.6334 11.6667 16.8667 11.7575 17.045C11.8374 17.2018 11.9649 17.3293 12.1217 17.4092C12.2999 17.5 12.5333 17.5 13 17.5H16.1667C16.6334 17.5 16.8667 17.5 17.045 17.4092C17.2018 17.3293 17.3293 17.2018 17.4092 17.045C17.5 16.8667 17.5 16.6334 17.5 16.1667V13C17.5 12.5333 17.5 12.2999 17.4092 12.1217C17.3293 11.9649 17.2018 11.8374 17.045 11.7575C16.8667 11.6667 16.6334 11.6667 16.1667 11.6667Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M7 11.6667H3.83333C3.36662 11.6667 3.13327 11.6667 2.95501 11.7575C2.79821 11.8374 2.67072 11.9649 2.59083 12.1217C2.5 12.2999 2.5 12.5333 2.5 13V16.1667C2.5 16.6334 2.5 16.8667 2.59083 17.045C2.67072 17.2018 2.79821 17.3293 2.95501 17.4092C3.13327 17.5 3.36662 17.5 3.83333 17.5H7C7.46671 17.5 7.70007 17.5 7.87833 17.4092C8.03513 17.3293 8.16261 17.2018 8.24251 17.045C8.33333 16.8667 8.33333 16.6334 8.33333 16.1667V13C8.33333 12.5333 8.33333 12.2999 8.24251 12.1217C8.16261 11.9649 8.03513 11.8374 7.87833 11.7575C7.70007 11.6667 7.46671 11.6667 7 11.6667Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  var NAV_ICON_SCENES =
    '<svg class="nav-icon-svg" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M15.8333 17.5H16.6753C17.4846 17.5 17.8892 17.5 18.1123 17.3313C18.3066 17.1843 18.4269 16.9596 18.4414 16.7163C18.458 16.4371 18.2336 16.1004 17.7847 15.4271L15.276 11.6641C14.9051 11.1077 14.7196 10.8295 14.4858 10.7325C14.2815 10.6478 14.0518 10.6478 13.8474 10.7325C13.6136 10.8295 13.4282 11.1077 13.0572 11.6641L12.4371 12.5943M15.8333 17.5L9.42954 8.25015C9.06126 7.71818 8.87712 7.4522 8.6471 7.3587C8.44589 7.2769 8.22069 7.2769 8.01947 7.3587C7.78946 7.4522 7.60531 7.71818 7.23703 8.25015L2.28179 15.4077C1.8126 16.0854 1.578 16.4243 1.59136 16.7061C1.60299 16.9515 1.72234 17.1793 1.91751 17.3286C2.14162 17.5 2.55376 17.5 3.37804 17.5H15.8333ZM17.5 5C17.5 6.38071 16.3807 7.5 15 7.5C13.6192 7.5 12.5 6.38071 12.5 5C12.5 3.61929 13.6192 2.5 15 2.5C16.3807 2.5 17.5 3.61929 17.5 5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  var NAV_ICON_SWITCHING =
    '<svg class="nav-icon-svg" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M11.6661 13.3335H4.99984C3.15889 13.3335 1.6665 11.8411 1.6665 10.0002C1.6665 8.15921 3.15889 6.66683 4.99984 6.66683H11.6661M18.3328 10.0002C18.3328 12.3013 16.4673 14.1668 14.1661 14.1668C11.8649 14.1668 9.99943 12.3013 9.99943 10.0002C9.99943 7.69898 11.8649 5.8335 14.1661 5.8335C16.4673 5.8335 18.3328 7.69898 18.3328 10.0002Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  function mainTabs(state) {
    var tabs = [
      { id: "zones", label: "Lighting Zones", count: state.zones.length - 1, iconHtml: NAV_ICON_ZONES },
      { id: "scenes", label: "Lighting Scenes", count: state.scenes.length, iconHtml: NAV_ICON_SCENES },
      { id: "switching", label: "Switching", count: state.switches.length + 23, iconHtml: NAV_ICON_SWITCHING }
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
          '<span class="nav-pill-leading">' +
          '<span class="nav-dot" aria-hidden="true"></span>' +
          '<span class="nav-icon">' +
          tabs[i].iconHtml +
          "</span>" +
          '<span class="nav-label">' +
          escapeHtml(tabs[i].label) +
          "</span>" +
          "</span>" +
          '<span class="pill-count">' +
          tabs[i].count +
          "</span></button>"
      );
    }

    return html.join("");
  }

  App.renderHeader = function (state) {
    return (
      '<div class="topbar">' +
      '<div class="brand">' +
      '<img class="brand-logo" src="./assets/yphos-logo.svg" width="145" height="32" alt="YPHOS" />' +
      "</div>" +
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
