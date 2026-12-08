// Initialize medium zoom.
// The backdrop follows the page background (light or dark, also after switching
// themes) at 93% opacity. The theme's original `--global-bg-color + "ee"` broke on
// a 3-digit color like #fff ("#fffee" is not a color), leaving no backdrop.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: "color-mix(in srgb, var(--global-bg-color) 93%, transparent)",
  });
});
