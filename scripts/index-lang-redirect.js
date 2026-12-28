(() => {
  const script = document.currentScript;
  const fallbackLang = script?.dataset.fallbackLang || 'ko';
  const langTargets = {
    ko: script?.dataset.koUrl || '/ko/',
  };
  const supportedLangs = Object.keys(langTargets);

  const browserLanguages =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || fallbackLang];

  const detectedLang =
    browserLanguages
      .map((value) => String(value).toLowerCase().split('-')[0])
      .find((value) => supportedLangs.includes(value)) || fallbackLang;

  const targetUrl = langTargets[detectedLang] || langTargets[fallbackLang];

  // 하위 경로(/repo/)에 배포해도 루트에서만 이동하도록, 빌드가 알려 준 루트 경로와 비교한다.
  const normalize = (value) => (value.endsWith('/') ? value : `${value}/`);
  const rootPath = normalize(script?.dataset.rootPath || '/');
  const currentPath = normalize(window.location.pathname.replace(/index\.html$/, ''));

  if (currentPath === rootPath && targetUrl) {
    const destination = `${targetUrl}${window.location.search || ''}${window.location.hash || ''}`;
    window.location.replace(destination);
  }
})();
