/**
 * ANTI-COPY PROTECTION
 * Disables right-click, text selection, image dragging, and common keyboard shortcuts
 * that could be used to view source code or copy content.
 */

(function () {
  "use strict";

  // 1. Disable right-click context menu
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    return false;
  });

  // 2. Disable text selection
  document.addEventListener("selectstart", function (e) {
    e.preventDefault();
    return false;
  });

  // 3. Disable image dragging
  document.addEventListener("dragstart", function (e) {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
      return false;
    }
  });

  // 4. Disable copy & cut events
  document.addEventListener("copy", function (e) {
    e.preventDefault();
    return false;
  });

  document.addEventListener("cut", function (e) {
    e.preventDefault();
    return false;
  });

  // 5. Block keyboard shortcuts for dev tools / view source
  document.addEventListener("keydown", function (e) {
    // Ctrl+U (View Source)
    if (e.ctrlKey && e.key === "u") {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+I (DevTools)
    if (e.ctrlKey && e.shiftKey && (e.key === "i" || e.key === "I")) {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && (e.key === "j" || e.key === "J")) {
      e.preventDefault();
      return false;
    }
    // F12 (DevTools)
    if (e.key === "F12") {
      e.preventDefault();
      return false;
    }
    // Ctrl+S (Save Page)
    if (e.ctrlKey && e.key === "s") {
      e.preventDefault();
      return false;
    }
    // Ctrl+C (Copy)
    if (e.ctrlKey && e.key === "c") {
      e.preventDefault();
      return false;
    }
  });
})();
