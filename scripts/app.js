(function () {
  var App = (window.YphosApp = window.YphosApp || {});
  var store = App.store;
  function hexToRgb(hex) {
    var cleaned = String(hex || "").replace("#", "");
    if (cleaned.length === 3) {
      cleaned = cleaned.charAt(0) + cleaned.charAt(0) + cleaned.charAt(1) + cleaned.charAt(1) + cleaned.charAt(2) + cleaned.charAt(2);
    }
    return {
      red: parseInt(cleaned.slice(0, 2), 16) || 0,
      green: parseInt(cleaned.slice(2, 4), 16) || 0,
      blue: parseInt(cleaned.slice(4, 6), 16) || 0
    };
  }

  function getFirstColor(value) {
    var match = String(value || "").match(/#[0-9a-fA-F]{6}/);
    return match ? match[0] : "#dff34b";
  }

  function getSceneById(state, sceneId) {
    var i;
    for (i = 0; i < state.scenes.length; i += 1) {
      if (state.scenes[i].id === sceneId) {
        return state.scenes[i];
      }
    }
    return null;
  }

  function render() {
    var state = store.getState();
    var root = document.getElementById("app");
    var header = document.getElementById("app-header");
    var main = document.getElementById("app-main");
    var modal = document.getElementById("app-modal");

    root.className = "app-shell theme-" + state.theme;
    header.innerHTML = App.renderHeader(state);
    main.innerHTML = App.router.render(state);
    modal.innerHTML = App.renderModals(state);
  }

  function setModal(modal) {
    store.update(function (state) {
      state.modal = modal;
      return state;
    });
    render();
  }

  function toggleTheme() {
    store.update(function (state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      return state;
    });
    render();
  }

  function setView(view) {
    store.update(function (state) {
      state.currentView = view;
      if (view !== "settings" && view !== "about" && state.modal && state.modal.type !== "zone-editor") {
        state.modal = null;
      }
      return state;
    });
    render();
  }

  function toggleZone(zoneId) {
    store.update(function (state) {
      var i;
      for (i = 0; i < state.zones.length; i += 1) {
        if (state.zones[i].id === zoneId) {
          state.zones[i].on = !state.zones[i].on;
        }
      }
      return state;
    });
    render();
  }

  function toggleAllZones() {
    store.update(function (state) {
      var allOn = false;
      var i;

      for (i = 1; i < state.zones.length; i += 1) {
        if (state.zones[i].on) {
          allOn = true;
          break;
        }
      }

      for (i = 1; i < state.zones.length; i += 1) {
        state.zones[i].on = !allOn;
      }
      return state;
    });
    render();
  }

  function openZoneEditor(zoneId) {
    setModal({
      type: "zone-editor",
      zoneId: zoneId,
      mode: "picker"
    });
  }

  function saveZoneEditor(zoneId) {
    store.update(function (state) {
      var sourceColor = state.zoneEditor.selectedSwatch;
      var rgb = hexToRgb(sourceColor);
      var i;
      var targetIds = [];

      if (zoneId === "all") {
        for (i = 1; i < state.zones.length; i += 1) {
          if (state.zones[i].on) {
            targetIds.push(state.zones[i].id);
          }
        }
      } else {
        targetIds.push(zoneId);
      }

      for (i = 0; i < state.zones.length; i += 1) {
        if (targetIds.indexOf(state.zones[i].id) !== -1) {
          state.zones[i].color = sourceColor;
          state.zones[i].red = rgb.red;
          state.zones[i].green = rgb.green;
          state.zones[i].blue = rgb.blue;
          state.zones[i].white = Math.round((state.zoneEditor.whiteIntensity / 100) * 255);
        }
      }

      state.modal = null;
      return state;
    });
    render();
  }

  function activateScene(sceneId) {
    store.update(function (state) {
      var i;
      var scene = getSceneById(state, sceneId);
      for (i = 0; i < state.scenes.length; i += 1) {
        state.scenes[i].active = state.scenes[i].id === sceneId;
      }
      if (scene) {
        for (i = 1; i < state.zones.length; i += 1) {
          state.zones[i].color = scene.colors[i % scene.colors.length];
          state.zones[i].on = true;
        }
      }
      return state;
    });
    render();
  }

  function openSceneForm(sceneId) {
    var current = getSceneById(store.getState(), sceneId);
    setModal({
      type: "scene-form",
      sceneId: sceneId || "new",
      name: current ? current.name : "",
      icon: current && current.icon ? current.icon : "◌"
    });
  }

  function saveSceneForm(sceneId) {
    store.update(function (state) {
      var modal = state.modal;
      var safeName = modal && modal.name ? modal.name : "New Scene";
      var colors = [];
      var i;
      var newScene;
      var nextId;

      for (i = 1; i <= 4 && i < state.zones.length; i += 1) {
        colors.push(state.zones[i].color);
      }

      if (sceneId === "new") {
        nextId = safeName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        newScene = {
          id: nextId || "scene-" + (state.scenes.length + 1),
          name: safeName,
          zoneCount: 4,
          active: false,
          colors: colors,
          icon: modal.icon || "◌"
        };
        state.scenes.unshift(newScene);
      } else {
        for (i = 0; i < state.scenes.length; i += 1) {
          if (state.scenes[i].id === sceneId) {
            state.scenes[i].name = safeName;
            state.scenes[i].icon = modal.icon || state.scenes[i].icon;
            state.scenes[i].colors = colors;
          }
        }
      }
      state.modal = null;
      state.currentView = "scenes";
      return state;
    });
    render();
  }

  function deleteScene(sceneId) {
    store.update(function (state) {
      var nextScenes = [];
      var i;
      for (i = 0; i < state.scenes.length; i += 1) {
        if (state.scenes[i].id !== sceneId) {
          nextScenes.push(state.scenes[i]);
        }
      }
      state.scenes = nextScenes;
      if (!state.scenes.length) {
        state.scenes.push({
          id: "fallback-scene",
          name: "Default Scene",
          zoneCount: 4,
          active: true,
          colors: ["#22a8f3", "#ff6b2e", "#c22fe4", "#f7ecb5"],
          icon: "◌"
        });
      }
      state.modal = null;
      return state;
    });
    render();
  }

  function toggleSwitch(switchId) {
    store.update(function (state) {
      var i;
      for (i = 0; i < state.switches.length; i += 1) {
        if (state.switches[i].id === switchId) {
          state.switches[i].on = !state.switches[i].on;
        }
      }
      return state;
    });
    render();
  }

  function toggleSetting(settingKey) {
    store.update(function (state) {
      state.settings[settingKey] = !state.settings[settingKey];
      return state;
    });
    render();
  }

  function addSwitch() {
    store.update(function (state) {
      state.switches.push({
        id: "aux-" + (state.switches.length + 1),
        name: "Auxiliary",
        on: false,
        icon: "droplet"
      });
      return state;
    });
    render();
  }

  function findActionNode(node) {
    var current = node;
    while (current && current !== document) {
      if (current.getAttribute && current.getAttribute("data-action")) {
        return current;
      }
      current = current.parentNode;
    }
    return null;
  }

  function onClick(event) {
    var target = event.target;
    var actionNode = findActionNode(target);
    var action;

    if (!actionNode) {
      return;
    }

    action = actionNode.getAttribute("data-action");

    if (action === "toggle-theme") {
      toggleTheme();
    } else if (action === "set-view") {
      setView(actionNode.getAttribute("data-view"));
    } else if (action === "toggle-zone") {
      toggleZone(actionNode.getAttribute("data-zone-id"));
    } else if (action === "toggle-all-zones") {
      toggleAllZones();
    } else if (action === "open-zone-editor") {
      openZoneEditor(actionNode.getAttribute("data-zone-id"));
    } else if (action === "close-modal") {
      setModal(null);
    } else if (action === "set-zone-editor-mode") {
      store.update(function (state) {
        if (state.modal) {
          state.modal.mode = actionNode.getAttribute("data-mode");
        }
        return state;
      });
      render();
    } else if (action === "select-swatch") {
      store.update(function (state) {
        state.zoneEditor.selectedSwatch = actionNode.getAttribute("data-swatch");
        return state;
      });
      render();
    } else if (action === "select-show") {
      store.update(function (state) {
        var showId = actionNode.getAttribute("data-show");
        var i;
        state.zoneEditor.selectedShow = showId;
        for (i = 0; i < state.showLibrary.length; i += 1) {
          if (state.showLibrary[i].id === showId) {
            state.zoneEditor.selectedSwatch = getFirstColor(state.showLibrary[i].gradient);
          }
        }
        return state;
      });
      render();
    } else if (action === "save-zone-editor") {
      saveZoneEditor(actionNode.getAttribute("data-zone-id"));
    } else if (action === "activate-scene") {
      activateScene(actionNode.getAttribute("data-scene-id"));
    } else if (action === "open-scene-form") {
      openSceneForm(actionNode.getAttribute("data-scene-id"));
    } else if (action === "save-scene-form") {
      saveSceneForm(actionNode.getAttribute("data-scene-id"));
    } else if (action === "select-scene-icon") {
      store.update(function (state) {
        if (state.modal) {
          state.modal.icon = actionNode.getAttribute("data-icon");
        }
        return state;
      });
      render();
    } else if (action === "open-scene-actions") {
      setModal({
        type: "scene-actions",
        sceneId: actionNode.getAttribute("data-scene-id")
      });
    } else if (action === "open-delete-scene") {
      setModal({
        type: "delete-scene",
        sceneId: actionNode.getAttribute("data-scene-id")
      });
    } else if (action === "confirm-delete-scene") {
      deleteScene(actionNode.getAttribute("data-scene-id"));
    } else if (action === "toggle-switch") {
      toggleSwitch(actionNode.getAttribute("data-switch-id"));
    } else if (action === "open-switch-settings") {
      setModal({
        type: "switch-settings",
        switchId: actionNode.getAttribute("data-switch-id")
      });
    } else if (action === "toggle-setting") {
      toggleSetting(actionNode.getAttribute("data-setting-key"));
    } else if (action === "add-switch") {
      addSwitch();
    }
  }

  function onInput(event) {
    if (event.target && event.target.id === "scene-name") {
      store.update(function (state) {
        if (state.modal) {
          state.modal.name = event.target.value;
        }
        return state;
      });
    }
  }

  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);

  App.render = render;
  App.actions = {
    setView: setView,
    toggleTheme: toggleTheme
  };

  render();
})();
