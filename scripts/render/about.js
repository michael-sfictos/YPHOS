(function () {
  var App = (window.YphosApp = window.YphosApp || {});

  App.views = App.views || {};
  App.views.renderAbout = function () {
    return (
      '<section class="view is-active">' +
      '<div class="about-page">' +
      '<section class="about-band about-band--hero">' +
      '<div class="about-container">' +
      '<div class="about-hero-row">' +
      '<div class="about-hero-main">' +
      '<div class="about-heading-block">' +
      '<p class="about-eyebrow">About YPHOS</p>' +
      '<h1 class="about-title">Creating memories</h1>' +
      "</div>" +
      '<p class="about-lede">Yphos was born out of sheer love for everything underwater. A perfect blend of luxury, technology and excellence. It is the manifestation of decades of experience in LED lighting for marine applications, extensive materials knowledge and exceptional engineering expertise.</p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="about-band about-band--split">' +
      '<div class="about-container">' +
      '<div class="about-split">' +
      '<div class="about-rich">' +
      "<p>Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.</p>" +
      '<h2 class="about-subtitle">Our philosophy blends extraordinary materials with precision manufacturing.</h2>' +
      "<p>With decades-long experience in underwater tech for some of the world&apos;s most demanding projects and clients like Disney, Universal, MGM, Cirque de Soleil, in some of the earth&apos;s harshest waters &mdash; from Siberia to the Red Sea, the unique expertise accumulated at Yphos is what makes our products stand out in terms of quality, design, durability and smart technologies.</p>" +
      "</div>" +
      '<div class="about-media">' +
      '<img class="about-media-img" src="./assets/about-hero.jpg" alt="" width="1000" height="1200" loading="lazy" />' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>" +
      "</div>" +
      "</section>"
    );
  };
})();
