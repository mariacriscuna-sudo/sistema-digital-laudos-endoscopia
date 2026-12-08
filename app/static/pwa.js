if (window.isSecureContext && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch((erro) => {
    console.warn("A página offline da demonstração não pôde ser preparada.", erro);
  });
}
