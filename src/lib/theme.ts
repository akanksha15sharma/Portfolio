// Runs while parsing the document, before React hydrates or the first frame paints.
// No external request and no user-supplied code is involved.
export const themeBootstrap = `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t})()`;
