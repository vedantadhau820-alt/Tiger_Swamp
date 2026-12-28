// Add this script to your game's HTML, or paste this code before </body>.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Tiger Swamp: service worker registration failed:", error);
    });
  });
}
