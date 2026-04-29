import { Renderer, Program, Triangle, Mesh } from "https://esm.sh/ogl@1.0.11";

/**
 * React Bits Light Rays port. Light theme: `LIGHT_RAYS_LIGHT_PRESET` matches the
 * user's LightRays JSX; vertical falloff uses neutral rgb scale (not per-channel)
 * so #94a3b8 stays slate, not blue-shifted.
 */
var DEFAULT_COLOR = "#ffffff";

/** Matches user LightRays JSX for light theme (React Bits defaults + #94a3b8). */
var LIGHT_RAYS_LIGHT_PRESET = {
  raysOrigin: "top-center",
  raysColor: "#94a3b8",
  raysSpeed: 1,
  lightSpread: 1,
  rayLength: 2,
  pulsating: false,
  fadeDistance: 1,
  saturation: 1,
  followMouse: true,
  mouseInfluence: 0.1,
  noiseAmount: 0,
  distortion: 0
};

/** React Bits LightRays defaults on dark background. */
var LIGHT_RAYS_DARK_PRESET = {
  raysOrigin: "top-center",
  raysColor: DEFAULT_COLOR,
  raysSpeed: 1,
  lightSpread: 1,
  rayLength: 2,
  pulsating: false,
  fadeDistance: 1,
  saturation: 1,
  followMouse: true,
  mouseInfluence: 0.1,
  noiseAmount: 0,
  distortion: 0
};

function assignLightRaysParams(target, preset) {
  target.raysOrigin = preset.raysOrigin;
  target.raysSpeed = preset.raysSpeed;
  target.lightSpread = preset.lightSpread;
  target.rayLength = preset.rayLength;
  target.pulsating = preset.pulsating;
  target.fadeDistance = preset.fadeDistance;
  target.saturation = preset.saturation;
  target.followMouse = preset.followMouse;
  target.mouseInfluence = preset.mouseInfluence;
  target.noiseAmount = preset.noiseAmount;
  target.distortion = preset.distortion;
  target.raysColorHex = preset.raysColor;
}

var vert =
  "attribute vec2 position;\nvarying vec2 vUv;\nvoid main() {\n  vUv = position * 0.5 + 0.5;\n  gl_Position = vec4(position, 0.0, 1.0);\n}";

var frag =
  "precision highp float;\n\nuniform float iTime;\nuniform vec2  iResolution;\n\nuniform vec2  rayPos;\nuniform vec2  rayDir;\nuniform vec3  raysColor;\nuniform float raysSpeed;\nuniform float lightSpread;\nuniform float rayLength;\nuniform float pulsating;\nuniform float fadeDistance;\nuniform float saturation;\nuniform vec2  mousePos;\nuniform float mouseInfluence;\nuniform float noiseAmount;\nuniform float distortion;\nuniform float uLightOnWhite;\n\nvarying vec2 vUv;\n\nfloat noise(vec2 st) {\n  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);\n}\n\nfloat rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord,\n                  float seedA, float seedB, float speed) {\n  vec2 sourceToCoord = coord - raySource;\n  vec2 dirNorm = normalize(sourceToCoord);\n  float cosAngle = dot(dirNorm, rayRefDirection);\n\n  float distortedAngle = cosAngle + distortion * sin(iTime * 2.0 + length(sourceToCoord) * 0.01) * 0.2;\n  \n  float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));\n\n  float distance = length(sourceToCoord);\n  float maxDistance = iResolution.x * rayLength;\n  float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);\n  \n  float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / (iResolution.x * fadeDistance), 0.5, 1.0);\n  float pulse = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * speed * 3.0)) : 1.0;\n\n  float baseStrength = clamp(\n    (0.45 + 0.15 * sin(distortedAngle * seedA + iTime * speed)) +\n    (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed)),\n    0.0, 1.0\n  );\n\n  return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;\n}\n\nvoid mainImage(out vec4 fragColor, in vec2 fragCoord) {\n  vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);\n  \n  vec2 finalRayDir = rayDir;\n  if (mouseInfluence > 0.0) {\n    vec2 mouseScreenPos = mousePos * iResolution.xy;\n    vec2 mouseDirection = normalize(mouseScreenPos - rayPos);\n    finalRayDir = normalize(mix(rayDir, mouseDirection, mouseInfluence));\n  }\n\n  vec4 rays1 = vec4(1.0) *\n               rayStrength(rayPos, finalRayDir, coord, 36.2214, 21.11349,\n                           1.5 * raysSpeed);\n  vec4 rays2 = vec4(1.0) *\n               rayStrength(rayPos, finalRayDir, coord, 22.3991, 18.0234,\n                           1.1 * raysSpeed);\n\n  fragColor = rays1 * 0.5 + rays2 * 0.4;\n\n  if (noiseAmount > 0.0) {\n    float n = noise(coord * 0.01 + iTime * 0.1);\n    fragColor.rgb *= (1.0 - noiseAmount + noiseAmount * n);\n  }\n\n  float brightness = 1.0 - (coord.y / iResolution.y);\n  if (uLightOnWhite > 0.5) {\n    fragColor.rgb *= 0.35 + brightness * 0.65;\n  } else {\n    fragColor.x *= 0.1 + brightness * 0.8;\n    fragColor.y *= 0.3 + brightness * 0.6;\n    fragColor.z *= 0.5 + brightness * 0.5;\n  }\n\n  if (saturation != 1.0) {\n    float gray = dot(fragColor.rgb, vec3(0.299, 0.587, 0.114));\n    fragColor.rgb = mix(vec3(gray), fragColor.rgb, saturation);\n  }\n\n  fragColor.rgb *= raysColor;\n\n  if (uLightOnWhite > 0.5) {\n    float peak = max(fragColor.r, max(fragColor.g, fragColor.b));\n    fragColor.rgb = mix(vec3(1.0), fragColor.rgb, smoothstep(0.0, 0.32, peak));\n  }\n}\n\nvoid main() {\n  vec4 color;\n  mainImage(color, gl_FragCoord.xy);\n  gl_FragColor  = color;\n}";

function hexToRgb(hex) {
  var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255]
    : [1, 1, 1];
}

function getAnchorAndDir(origin, w, h) {
  var outside = 0.2;
  switch (origin) {
    case "top-left":
      return { anchor: [0, -outside * h], dir: [0, 1] };
    case "top-right":
      return { anchor: [w, -outside * h], dir: [0, 1] };
    case "left":
      return { anchor: [-outside * w, 0.5 * h], dir: [1, 0] };
    case "right":
      return { anchor: [(1 + outside) * w, 0.5 * h], dir: [-1, 0] };
    case "bottom-left":
      return { anchor: [0, (1 + outside) * h], dir: [0, -1] };
    case "bottom-center":
      return { anchor: [0.5 * w, (1 + outside) * h], dir: [0, -1] };
    case "bottom-right":
      return { anchor: [w, (1 + outside) * h], dir: [0, -1] };
    default:
      return { anchor: [0.5 * w, -outside * h], dir: [0, 1] };
  }
}

function createLightRays(container, app) {
  var params = {
    raysOrigin: "top-center",
    raysSpeed: 1,
    lightSpread: 1,
    rayLength: 2,
    pulsating: false,
    fadeDistance: 1.0,
    saturation: 1.0,
    followMouse: true,
    mouseInfluence: 0.1,
    noiseAmount: 0.0,
    distortion: 0.0,
    raysColorHex: DEFAULT_COLOR
  };

  assignLightRaysParams(params, LIGHT_RAYS_DARK_PRESET);

  var renderer = null;
  var uniforms = null;
  var mesh = null;
  var animationId = null;
  var mouseRef = { x: 0.5, y: 0.5 };
  var smoothMouseRef = { x: 0.5, y: 0.5 };
  var onResize = null;
  var onMouseMove = null;

  function handleMouseMove(e) {
    if (!renderer || !container) return;
    var rect = container.getBoundingClientRect();
    mouseRef.x = (e.clientX - rect.left) / rect.width;
    mouseRef.y = (e.clientY - rect.top) / rect.height;
  }

  function stop() {
    if (animationId != null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    if (onResize) {
      window.removeEventListener("resize", onResize);
      onResize = null;
    }
    if (onMouseMove) {
      window.removeEventListener("mousemove", onMouseMove);
      onMouseMove = null;
    }
    if (renderer) {
      try {
        var loseContextExt = renderer.gl.getExtension("WEBGL_lose_context");
        if (loseContextExt) loseContextExt.loseContext();
        var canvas = renderer.gl.canvas;
        if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
      } catch (err) {}
    }
    renderer = null;
    uniforms = null;
    mesh = null;
  }

  function updatePlacement() {
    if (!container || !renderer || !uniforms) return;
    renderer.dpr = Math.min(window.devicePixelRatio, 2);
    var wCSS = container.clientWidth;
    var hCSS = container.clientHeight;
    renderer.setSize(wCSS, hCSS);
    var w = wCSS * renderer.dpr;
    var h = hCSS * renderer.dpr;
    uniforms.iResolution.value = [w, h];
    var ad = getAnchorAndDir(params.raysOrigin, w, h);
    uniforms.rayPos.value = ad.anchor;
    uniforms.rayDir.value = ad.dir;
  }

  function start() {
    stop();
    if (!container || container.clientWidth === 0) return;

    var light = app.classList.contains("theme-light");

    assignLightRaysParams(params, light ? LIGHT_RAYS_LIGHT_PRESET : LIGHT_RAYS_DARK_PRESET);

    renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 2),
      alpha: !light,
      depth: false,
      stencil: false
    });

    var gl = renderer.gl;
    if (light) {
      gl.clearColor(1, 1, 1, 1);
    } else {
      gl.clearColor(0, 0, 0, 0);
    }
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    container.appendChild(gl.canvas);

    uniforms = {
      iTime: { value: 0 },
      iResolution: { value: [1, 1] },
      rayPos: { value: [0, 0] },
      rayDir: { value: [0, 1] },
      raysColor: { value: hexToRgb(params.raysColorHex) },
      raysSpeed: { value: params.raysSpeed },
      lightSpread: { value: params.lightSpread },
      rayLength: { value: params.rayLength },
      pulsating: { value: params.pulsating ? 1.0 : 0.0 },
      fadeDistance: { value: params.fadeDistance },
      saturation: { value: params.saturation },
      mousePos: { value: [0.5, 0.5] },
      mouseInfluence: { value: params.mouseInfluence },
      noiseAmount: { value: params.noiseAmount },
      distortion: { value: params.distortion },
      uLightOnWhite: { value: light ? 1.0 : 0.0 }
    };

    var geometry = new Triangle(gl);
    var program = new Program(gl, {
      vertex: vert,
      fragment: frag,
      uniforms: uniforms
    });
    mesh = new Mesh(gl, { geometry: geometry, program: program });

    onResize = updatePlacement;
    window.addEventListener("resize", onResize);
    updatePlacement();

    if (params.followMouse) {
      onMouseMove = handleMouseMove;
      window.addEventListener("mousemove", onMouseMove);
    }

    function loop(t) {
      if (!renderer || !uniforms || !mesh) return;
      uniforms.iTime.value = t * 0.001;
      if (params.followMouse && params.mouseInfluence > 0.0) {
        var smoothing = 0.92;
        smoothMouseRef.x = smoothMouseRef.x * smoothing + mouseRef.x * (1 - smoothing);
        smoothMouseRef.y = smoothMouseRef.y * smoothing + mouseRef.y * (1 - smoothing);
        uniforms.mousePos.value = [smoothMouseRef.x, smoothMouseRef.y];
      }
      try {
        renderer.render({ scene: mesh });
        animationId = requestAnimationFrame(loop);
      } catch (err) {
        return;
      }
    }
    animationId = requestAnimationFrame(loop);
  }

  return { start: start, stop: stop };
}

export function initLightRays() {
  var app = document.getElementById("app");
  var container = document.getElementById("light-rays-root");
  if (!app || !container) return;

  var ctrl = createLightRays(container, app);
  var lastLight = null;

  function sync() {
    var light = app.classList.contains("theme-light");
    container.classList.add("light-rays-root--active");
    container.classList.toggle("light-rays-root--light", light);
    var needsRestart = lastLight !== light || !container.querySelector("canvas");
    if (!needsRestart) {
      return;
    }
    lastLight = light;
    requestAnimationFrame(function () {
      ctrl.start();
    });
  }

  sync();

  var mo = new MutationObserver(sync);
  mo.observe(app, { attributes: true, attributeFilter: ["class"] });

  window.addEventListener(
    "beforeunload",
    function () {
      mo.disconnect();
      ctrl.stop();
    },
    { once: true }
  );
}
