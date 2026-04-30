(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var escapeHtml = App.util.escapeHtml;

  function switchDisplayName(state, switchId) {
    var i;
    for (i = 0; i < state.switches.length; i += 1) {
      if (state.switches[i].id === switchId) {
        return state.switches[i].name;
      }
    }
    return "Switch";
  }

  function zoneName(state, zoneId) {
    var i;
    for (i = 0; i < state.zones.length; i += 1) {
      if (state.zones[i].id === zoneId) {
        return state.zones[i].name;
      }
    }
    return "Zone";
  }

  function zoneEditorBody(state, modal) {
    var zoneEditor = state.zoneEditor;
    var selectedMode = modal.mode || "picker";
    var swatches = [];
    var shows = [];
    var i;
    var swatch;
    var show;

    for (i = 0; i < state.swatchLibrary.length; i += 1) {
      swatch = state.swatchLibrary[i];
      swatches.push(
        '<button class="swatch-card' +
          (zoneEditor.selectedSwatch === swatch.hex ? " is-selected" : "") +
          '" data-action="select-swatch" data-swatch="' +
          swatch.hex +
          '">' +
          '<div class="swatch-preview" style="background:' +
          swatch.hex +
          ';"></div>' +
          '<div class="swatch-name">' +
          escapeHtml(swatch.name) +
          "</div>" +
          '<div class="swatch-meta">Red ' +
          swatch.red +
          "<br>Green " +
          swatch.green +
          "<br>Blue " +
          swatch.blue +
          "<br>White " +
          swatch.white +
          "</div></button>"
      );
    }

    for (i = 0; i < state.showLibrary.length; i += 1) {
      show = state.showLibrary[i];
      shows.push(
        '<button class="show-card' +
          (zoneEditor.selectedShow === show.id ? " is-selected" : "") +
          '" data-action="select-show" data-show="' +
          show.id +
          '">' +
          '<div class="show-preview" style="background:' +
          show.gradient +
          ';"></div>' +
          '<div class="show-name">' +
          escapeHtml(show.name) +
          "</div></button>"
      );
    }

    return (
      '<div class="modal-body">' +
      '<div class="tab-row">' +
      '<button class="tab' +
      (selectedMode === "picker" ? " is-active" : "") +
      '" data-action="set-zone-editor-mode" data-mode="picker">Color picker</button>' +
      '<button class="tab' +
      (selectedMode === "swatches" ? " is-active" : "") +
      '" data-action="set-zone-editor-mode" data-mode="swatches">Color swatches</button>' +
      '<button class="tab' +
      (selectedMode === "shows" ? " is-active" : "") +
      '" data-action="set-zone-editor-mode" data-mode="shows">Color shows</button>' +
      "</div>" +
      (selectedMode === "picker"
        ? '<div class="picker-layout">' +
          '<div class="side-slider"><div class="vertical-track"><div class="slider-knob" style="top:' +
          (220 - zoneEditor.whiteIntensity * 2) +
          'px;"></div><div class="vertical-label">White<br>Brightness</div></div></div>' +
          '<div class="color-wheel-stage"><img src="./assets/color-wheel.svg" alt=""><span class="wheel-knob"></span></div>' +
          '<div class="side-slider"><div class="vertical-track color-track"><div class="slider-knob" style="top:' +
          (220 - zoneEditor.colorIntensity * 2) +
          'px;background:#dff34b;"></div><div class="vertical-label">Color<br>Intensity</div></div></div>' +
          "</div>" +
          '<div class="swatch-bar">' +
          '<button class="swatch-chip is-selected" style="background:#dff34b;"></button>' +
          '<button class="swatch-chip" style="background:#77d323;"></button>' +
          '<button class="swatch-chip" style="background:#28b0ef;"></button>' +
          '<button class="swatch-chip" style="background:#f6b313;"></button>' +
          '<button class="swatch-chip" style="background:#ffe08d;"></button>' +
          '<button class="swatch-chip" style="background:#fad4b4;"></button>' +
          '<button class="swatch-chip" style="background:#dbdff2;"></button>' +
          '<button class="swatch-chip" style="background:#ddf5ef;"></button>' +
          '<button class="swatch-chip" style="background:#b733d6;"></button>' +
          '<button class="swatch-chip" style="background:#c87de4;"></button>' +
          '<button class="swatch-chip" data-action="set-zone-editor-mode" data-mode="swatches">+</button>' +
          "</div>"
        : "") +
      (selectedMode === "swatches"
        ? '<div class="swatch-grid">' + swatches.join("") + "</div>" + '<div class="pagination-dots"><span class="is-active"></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
        : "") +
      (selectedMode === "shows"
        ? '<div class="shows-grid">' + shows.join("") + "</div>" + '<div class="pagination-dots"><span class="is-active"></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'
        : "") +
      "</div>" +
      '<div class="modal-footer">' +
      '<button class="button-pill is-ghost" data-action="close-modal">Cancel</button>' +
      '<button class="button-pill is-primary" data-action="save-zone-editor" data-zone-id="' +
      modal.zoneId +
      '">Save</button>' +
      "</div>"
    );
  }

  function sceneFormBody(state, modal) {
    var icons = ["◌", "○", "⚓", "☼", "◔", "✦", "≈", "◇", "•", "◎", "◍", "◐"];
    var iconButtons = [];
    var i;
    var selectedScene = null;
    var sceneName = modal.name || "";

    for (i = 0; i < state.scenes.length; i += 1) {
      if (state.scenes[i].id === modal.sceneId) {
        selectedScene = state.scenes[i];
        break;
      }
    }

    if (!sceneName && selectedScene) {
      sceneName = selectedScene.name;
    }

    for (i = 0; i < icons.length; i += 1) {
      iconButtons.push(
        '<button class="icon-choice' +
          (modal.icon === icons[i] ? " is-selected" : "") +
          '" data-action="select-scene-icon" data-icon="' +
          escapeHtml(icons[i]) +
          '">' +
          icons[i] +
          "</button>"
      );
    }

    return (
      '<div class="modal-body">' +
      '<div class="field">' +
      '<label for="scene-name">Scene name</label>' +
      '<input id="scene-name" class="text-input" type="text" maxlength="24" value="' +
      escapeHtml(sceneName) +
      '" placeholder="e.g. Sunset relax">' +
      "</div>" +
      '<div class="field" style="margin-top:16px;"><label>Scene icon</label><div class="icon-grid">' +
      iconButtons.join("") +
      "</div></div>" +
      "</div>" +
      '<div class="modal-footer">' +
      '<button class="button-pill is-ghost" data-action="close-modal">Cancel</button>' +
      '<button class="button-pill is-primary" data-action="save-scene-form" data-scene-id="' +
      (modal.sceneId || "new") +
      '">Save scene</button>' +
      "</div>"
    );
  }

  function switchSettingsBody(state, modal) {
    return (
      '<div class="modal-body">' +
      '<div class="stack" style="gap:12px;">' +
      '<p style="margin:0;line-height:1.5;color:inherit;">Detailed controls for <strong>' +
      escapeHtml(switchDisplayName(state, modal.switchId)) +
      "</strong> will appear here.</p>" +
      '<button class="button-pill is-ghost" style="width:100%;" data-action="close-modal">Close</button>' +
      "</div>" +
      "</div>"
    );
  }

  function sceneActionsBody(modal) {
    return (
      '<div class="modal-body">' +
      '<div class="stack" style="gap:12px;">' +
      '<button class="button-pill is-primary" style="width:100%;" data-action="open-scene-form" data-scene-id="' +
      modal.sceneId +
      '">Edit Scene settings</button>' +
      '<button class="button-pill is-danger" style="width:100%;" data-action="open-delete-scene" data-scene-id="' +
      modal.sceneId +
      '">Delete Scene</button>' +
      '<button class="button-pill is-ghost" style="width:100%;" data-action="close-modal">Close</button>' +
      "</div>" +
      "</div>"
    );
  }

  function deleteSceneBody(state, modal) {
    var sceneName = "";
    var i;
    for (i = 0; i < state.scenes.length; i += 1) {
      if (state.scenes[i].id === modal.sceneId) {
        sceneName = state.scenes[i].name;
        break;
      }
    }

    return (
      '<div class="modal-body">' +
      '<p class="danger-note">Are you sure you want to delete <strong>' +
      escapeHtml(sceneName) +
      "</strong>? This action cannot be undone.</p>" +
      "</div>" +
      '<div class="modal-footer">' +
      '<button class="button-pill is-ghost" data-action="close-modal">Cancel</button>' +
      '<button class="button-pill is-danger" data-action="confirm-delete-scene" data-scene-id="' +
      modal.sceneId +
      '">Delete</button>' +
      "</div>"
    );
  }

  App.renderModals = function (state) {
    var modal = state.modal;
    var content = "";
    var compact = false;
    var title = "";
    var copy = "";

    if (!modal) {
      return "";
    }

    if (modal.type === "zone-editor") {
      title = zoneName(state, modal.zoneId);
      copy = modal.zoneId === "all" ? "Set your color for all active zones" : "Set your color";
      content = zoneEditorBody(state, modal);
    } else if (modal.type === "scene-form") {
      title = modal.sceneId === "new" ? "Save zones as a new scene?" : "Edit scene";
      copy = "Please enter a name and icon for the scene";
      content = sceneFormBody(state, modal);
    } else if (modal.type === "scene-actions") {
      title = "Scene actions";
      copy = "Choose how you want to manage this scene";
      compact = true;
      content = sceneActionsBody(modal);
    } else if (modal.type === "delete-scene") {
      title = "Delete Scene?";
      copy = "This cannot be undone.";
      compact = true;
      content = deleteSceneBody(state, modal);
    } else if (modal.type === "switch-settings") {
      title = switchDisplayName(state, modal.switchId) + " settings";
      copy = "Configure schedules and behavior for this switch.";
      compact = true;
      content = switchSettingsBody(state, modal);
    }

    return (
      '<div class="modal-root is-open">' +
      '<div class="modal-backdrop" data-action="close-modal"></div>' +
      '<section class="modal-panel' +
      (compact ? " is-compact" : "") +
      '">' +
      '<div class="modal-header">' +
      "<div>" +
      '<h2 class="modal-title">' +
      escapeHtml(title) +
      "</h2>" +
      '<p class="modal-copy">' +
      escapeHtml(copy) +
      "</p>" +
      "</div>" +
      '<button class="tiny-action" data-action="close-modal">×</button>' +
      "</div>" +
      content +
      "</section>" +
      "</div>"
    );
  };
})();
