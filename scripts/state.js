(function () {
  var App = (window.YphosApp = window.YphosApp || {});

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  App.util = {
    clone: clone,
    escapeHtml: escapeHtml,
    clamp: clamp
  };

  App.initialState = {
    theme: "dark",
    currentView: "zones",
    currentTime: "17:37",
    device: {
      name: "YPHOS Bridge",
      ip: "192.168.4.86",
      connected: true
    },
    zones: [
      { id: "all", name: "All Zones", on: true, isAllZones: true, selected: true, red: 11, green: 165, blue: 236, white: 34, color: "#101820", swatches: ["#ffffff", "#22a8f3", "#ff6b2e", "#c22fe4", "#f7ecb5"] },
      { id: "cabin", name: "Cabin", on: false, red: 11, green: 165, blue: 236, white: 34, color: "#2b3039" },
      { id: "ambient", name: "Ambient", on: true, red: 11, green: 165, blue: 236, white: 34, color: "#22a8f3" },
      { id: "deck", name: "Deck", on: true, red: 11, green: 165, blue: 236, white: 34, color: "#ff6b2e" },
      { id: "underwater", name: "Underwater", on: true, red: 11, green: 165, blue: 236, white: 34, color: "#c22fe4" },
      { id: "dash", name: "Dash", on: true, red: 11, green: 165, blue: 236, white: 34, color: "#f7ecb5" },
      { id: "speaker", name: "Speaker", on: false, red: 11, green: 165, blue: 236, white: 34, color: "#313844" },
      { id: "motors", name: "Motors", on: false, red: 11, green: 165, blue: 236, white: 34, color: "#313844" },
      { id: "overhead", name: "Overhead", on: false, red: 11, green: 165, blue: 236, white: 34, color: "#313844" },
      { id: "lightbar", name: "Lightbar", on: false, red: 11, green: 165, blue: 236, white: 34, color: "#313844" }
    ],
    scenes: [
      { id: "arrive", name: "Arrive", zoneCount: 4, active: true, colors: ["#22a8f3", "#ff6b2e", "#c22fe4", "#f7ecb5"], icon: "anchor" },
      { id: "relax", name: "Relax", zoneCount: 4, active: false, colors: ["#353236", "#534a46", "#514540", "#473f3c"], icon: "sun" },
      { id: "docking", name: "Docking", zoneCount: 4, active: false, colors: ["#2d2558", "#4c1f15", "#2c3523", "#556033"], icon: "dock" },
      { id: "party", name: "Party", zoneCount: 4, active: false, colors: ["#10263b", "#5b2319", "#4d0f53", "#52483d"], icon: "flash" },
      { id: "chill-sunset", name: "Chill Sunset", zoneCount: 4, active: false, colors: ["#10263b", "#5b2319", "#4d0f53", "#52483d"], icon: "wave" },
      { id: "storm", name: "Storm", zoneCount: 4, active: false, colors: ["#12273b", "#6c321f", "#56215f", "#595348"], icon: "storm" },
      { id: "sleep", name: "Sleep", zoneCount: 4, active: false, colors: ["#10263b", "#5b2319", "#4d0f53", "#52483d"], icon: "moon" }
    ],
    switches: [
      { id: "water-pumps", name: "Water pumps", on: true, icon: "droplet" },
      { id: "ac", name: "A/C", on: true, icon: "thermometer" },
      { id: "charging", name: "Charging", on: true, icon: "bolt" },
      { id: "water-pumps-2", name: "Water pumps", on: false, icon: "droplet" },
      { id: "water-pumps-3", name: "Water pumps", on: false, icon: "droplet" },
      { id: "water-pumps-4", name: "Water pumps", on: false, icon: "droplet" },
      { id: "water-pumps-5", name: "Water pumps", on: false, icon: "droplet" }
    ],
    settings: {
      autoTheme: false,
      reducedMotion: true,
      statusBadges: true,
      livePreview: true,
      providerShell: "Shared app only",
      firmwareVersion: "1.8.4",
      browserProfile: "Embedded WebKit",
      panelMode: "MFD Landscape"
    },
    zoneEditor: {
      selectedSwatch: "#dff34b",
      selectedShow: "ocean-breeze",
      colorIntensity: 72,
      whiteIntensity: 32
    },
    swatchLibrary: [
      { id: "ember", name: "Ember", hex: "#ef3e2f", red: 11, green: 165, blue: 236, white: 34 },
      { id: "mint", name: "Mint", hex: "#47d087", red: 11, green: 165, blue: 236, white: 34 },
      { id: "amber", name: "Amber", hex: "#ffab12", red: 11, green: 165, blue: 236, white: 34 },
      { id: "rose", name: "Rose", hex: "#f7dedd", red: 11, green: 165, blue: 236, white: 34 },
      { id: "indigo", name: "Indigo", hex: "#5d6bc0", red: 11, green: 165, blue: 236, white: 34 },
      { id: "lime", name: "Lime", hex: "#cfeaa7", red: 11, green: 165, blue: 236, white: 34 },
      { id: "ivory", name: "Ivory", hex: "#edf7d6", red: 11, green: 165, blue: 236, white: 34 },
      { id: "mist", name: "Mist", hex: "#bec1e4", red: 11, green: 165, blue: 236, white: 34 },
      { id: "violet", name: "Violet", hex: "#5756a9", red: 11, green: 165, blue: 236, white: 34 },
      { id: "acid", name: "Acid", hex: "#84db2d", red: 11, green: 165, blue: 236, white: 34 },
      { id: "royal", name: "Royal", hex: "#2074e7", red: 11, green: 165, blue: 236, white: 34 },
      { id: "sky", name: "Sky", hex: "#7fd1ff", red: 11, green: 165, blue: 236, white: 34 },
      { id: "champagne", name: "Champagne", hex: "#f7ecb5", red: 11, green: 165, blue: 236, white: 34 },
      { id: "kelly", name: "Kelly", hex: "#1cad61", red: 11, green: 165, blue: 236, white: 34 }
    ],
    showLibrary: [
      { id: "rainbow", name: "Rainbow", gradient: "conic-gradient(from 0deg, #f00, #ff9c00, #ffe600, #45d84f, #00bbff, #6a47ff, #ff00cc, #f00)" },
      { id: "sunset-glow", name: "Sunset Glow", gradient: "linear-gradient(135deg, #dbb4e6 0%, #f6d4b1 100%)" },
      { id: "ocean-breeze", name: "Ocean Breeze", gradient: "linear-gradient(135deg, #ffd5bb 0%, #9ab4ff 100%)" },
      { id: "forest-whisper", name: "Forest Whisper", gradient: "linear-gradient(135deg, #d489d8 0%, #f0c59b 100%)" },
      { id: "desert-mirage", name: "Desert Mirage", gradient: "linear-gradient(135deg, #efb1c8 0%, #8b79c3 100%)" },
      { id: "mountain-peak", name: "Mountain Peak", gradient: "linear-gradient(135deg, #dff4ff 0%, #eedacb 100%)" },
      { id: "autumn-leaves", name: "Autumn Leaves", gradient: "linear-gradient(135deg, #ffefcc 0%, #e4dccd 100%)" },
      { id: "midnight-sky", name: "Midnight Sky", gradient: "linear-gradient(135deg, #ffd072 0%, #fc83b6 100%)" },
      { id: "spring-blossom", name: "Spring Blossom", gradient: "linear-gradient(135deg, #7f76bd 0%, #f6c9bf 100%)" },
      { id: "winter-frost", name: "Winter Frost", gradient: "linear-gradient(135deg, #91bbff 0%, #c9bcff 100%)" },
      { id: "tropical-paradise", name: "Tropical Paradise", gradient: "linear-gradient(135deg, #ffcb58 0%, #ff84b0 100%)" },
      { id: "starlit-night", name: "Starlit Night", gradient: "linear-gradient(135deg, #5de0e6 0%, #bb7dd2 100%)" },
      { id: "crystal-waters", name: "Crystal Waters", gradient: "linear-gradient(135deg, #3ac0f8 0%, #6ee5a5 100%)" },
      { id: "citrus-burst", name: "Citrus Burst", gradient: "linear-gradient(135deg, #fff03e 0%, #5ce365 100%)" }
    ],
    modal: null
  };

  App.store = {
    state: clone(App.initialState),
    reset: function () {
      this.state = clone(App.initialState);
      return this.state;
    },
    getState: function () {
      return this.state;
    },
    setState: function (nextState) {
      this.state = nextState;
      return this.state;
    },
    update: function (updater) {
      var draft = clone(this.state);
      var result = updater(draft) || draft;
      this.state = result;
      return this.state;
    }
  };
})();
