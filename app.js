if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}

const installButton = document.querySelector('#install-app');
let pendingInstall;
window.addEventListener('beforeinstallprompt', event => {
  if (!installButton) return;
  event.preventDefault();
  pendingInstall = event;
  installButton.hidden = false;
});
installButton?.addEventListener('click', async () => {
  if (!pendingInstall) return;
  const prompt = pendingInstall;
  pendingInstall = null;
  installButton.hidden = true;
  await prompt.prompt();
});
function updateInstallGuide() {
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) {
    document.querySelector('#install-guide')?.setAttribute('hidden', '');
  }
}
updateInstallGuide();
window.addEventListener('appinstalled', () => {
  document.querySelector('#install-guide')?.setAttribute('hidden', '');
});
