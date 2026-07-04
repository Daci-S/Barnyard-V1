/* BARNYARD GLYPHS — simplified grimdark iconography, drawn from scratch.
   Injected once as an SVG symbol sheet; use <svg class="icon"><use href="#i-..."/></svg>. */
(function () {
  "use strict";
  const sheet = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sheet.setAttribute("aria-hidden", "true");
  sheet.style.display = "none";
  sheet.innerHTML = `
    <!-- skull -->
    <symbol id="i-skull" viewBox="0 0 24 24">
      <path d="M12 2a8 8 0 0 0-8 8c0 2.9 1.6 5.3 4 6.6V19a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.4c2.4-1.3 4-3.7 4-6.6a8 8 0 0 0-8-8zm-3.4 9.8a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zm6.8 0a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM11 16h2v3h-2v-3z"/>
    </symbol>
    <!-- winged skull -->
    <symbol id="i-wings" viewBox="0 0 32 24">
      <path d="M16 6a5 5 0 0 0-5 5c0 1.8 1 3.4 2.4 4.3V17h5.2v-1.7A5.1 5.1 0 0 0 21 11a5 5 0 0 0-5-5zm-2 4.6a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm4 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z"/>
      <path d="M10 9C7 8 4 8.4 1 10.5c1.6.3 2.6.7 3.4 1.3-1 .4-1.7 1-2.3 2 1.4 0 2.5.1 3.5.6-.6.6-.9 1.3-1 2.2 1.9-.8 3.6-1.6 5-3.4L10 9zM22 9c3-1 6-.6 9 1.5-1.6.3-2.6.7-3.4 1.3 1 .4 1.7 1 2.3 2-1.4 0-2.5.1-3.5.6.6.6.9 1.3 1 2.2-1.9-.8-3.6-1.6-5-3.4L22 9z"/>
    </symbol>
    <!-- crossed blades -->
    <symbol id="i-swords" viewBox="0 0 24 24">
      <path d="M4 2l7 8.2-1.6 1.9L2.6 4.4 2 2h2zm16 0h2l-.6 2.4L7.8 20l-2 .6-1.4-1.4.6-2L19 2h1zM13 14.2l1.6-1.9 5 5.8.4 2.3-1.4 1.4-2.2-.5-3.4-4z"/>
      <path d="M5.5 18.5l2 2-1.8 1.8-2-2z"/>
    </symbol>
    <!-- d6 showing six -->
    <symbol id="i-d6" viewBox="0 0 24 24">
      <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3.3 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7.4 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-7.4 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7.4 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-7.4 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7.4 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
    </symbol>
    <!-- paintbrush -->
    <symbol id="i-brush" viewBox="0 0 24 24">
      <path d="M20.7 3.3a2.2 2.2 0 0 0-3.1 0L9 11.9l3.1 3.1 8.6-8.6a2.2 2.2 0 0 0 0-3.1zM8 13.2c-1.8 0-3.2 1.4-3.2 3.2 0 1.4-1.1 2.3-2.8 2.3.9 1.5 2.5 2.4 4.2 2.4a4.1 4.1 0 0 0 4.1-4.1L8 13.2z"/>
    </symbol>
    <!-- lightning -->
    <symbol id="i-bolt" viewBox="0 0 24 24">
      <path d="M13.5 2 4 14h6.2L9 22l9.5-12h-6.2z"/>
    </symbol>
    <!-- laurel wreath -->
    <symbol id="i-laurel" viewBox="0 0 24 24">
      <path d="M6.6 3.5C4 6 3 9.6 4.2 13.4c1.4 4 4.3 6.4 7.8 7.1-1-1.2-1.5-2.4-1.6-3.7 1.2.9 2.4 1.3 3.8 1.3-1.5-1-2.4-2.1-2.9-3.5 1.4.4 2.7.4 4-.1-1.8-.5-3-1.4-3.9-2.7 1.4.1 2.7-.2 3.8-1-1.9-.2-3.2-.8-4.3-2 1.4-.2 2.5-.7 3.5-1.7-1.9.2-3.3-.1-4.5-1 1.2-.5 2.1-1.2 2.8-2.3-1.9.5-3.4.5-4.7-.1.8-.8 1.3-1.7 1.5-2.8-1.1.6-2.1 1.4-2.9 2.6z"/>
      <path d="M17.4 3.5c2.6 2.5 3.6 6.1 2.4 9.9-1.4 4-4.3 6.4-7.8 7.1 1-1.2 1.5-2.4 1.6-3.7"/>
    </symbol>
    <!-- objective marker -->
    <symbol id="i-objective" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>
      <path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4z"/>
    </symbol>
    <!-- daemon horns -->
    <symbol id="i-horns" viewBox="0 0 24 24">
      <path d="M3 3c-.6 4.6.8 8.2 3.9 10.5 1.5 1.1 2.5 2.4 3 4H9c-1 0-1.8.7-2 1.7L6.6 21h10.8l-.4-1.8c-.2-1-1-1.7-2-1.7h-.9c.5-1.6 1.5-2.9 3-4C20.2 11.2 21.6 7.6 21 3c-1.4 3.4-3.2 5.7-5.6 7 .5-2.2.3-4.2-.7-6.2-.6 2.5-1.5 4.3-2.7 5.6-1.2-1.3-2.1-3.1-2.7-5.6-1 2-1.2 4-.7 6.2C6.2 8.7 4.4 6.4 3 3z"/>
    </symbol>
  `;
  const inject = () => document.body.prepend(sheet);
  if (document.body) inject();
  else document.addEventListener("DOMContentLoaded", inject);
})();
