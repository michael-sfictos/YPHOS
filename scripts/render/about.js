(function () {
  var App = (window.YphosApp = window.YphosApp || {});

  App.views = App.views || {};
  App.views.renderAbout = function () {
    return (
      '<section class="view is-active">' +
      '<div class="about-layout">' +
      '<div class="about-copy-block">' +
      '<div class="about-eyebrow">About YPHOS</div>' +
      '<h1 class="about-title">Creating memories</h1>' +
      '<p class="about-copy">Yphos was born out of sheer love for everything underwater. A perfect blend of luxury, technology and excellence. It is the manifestation of decades of experience in LED lighting for marine applications, extensive materials knowledge and exceptional engineering expertise.</p>' +
      '<p class="about-copy" style="font-size:18px;">With decades-long experience in underwater technology for some of the world&apos;s most demanding projects and clients, YPHOS products stand out in quality, durability, design, and smart onboard control.</p>' +
      '<p class="about-copy" style="font-size:18px;">Our philosophy blends extraordinary materials with precision manufacturing, tuned for marine environments and premium user experiences on board.</p>' +
      "</div>" +
      '<div class="about-panel"></div>' +
      "</div>" +
      "</section>"
    );
  };
})();
