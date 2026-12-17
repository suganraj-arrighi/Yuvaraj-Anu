// Line patterns drawn as SVG and exposed to style.css as CSS variables. Photos are in src/art.
const svg = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;
const PAISLEY = svg(90, 90, `<path d="M30 62C10 50 18 22 42 24 62 26 64 50 48 54 38 56 34 44 43 41M58 70c8-2 14-8 16-16" fill="none" stroke="#b98a3e" stroke-opacity=".17" stroke-width="1.300"/>`);
const JEWEL = svg(30, 130, `<g fill="#f5b133" stroke="#a7660c"><path d="M15 22Q27 42 15 60 3 42 15 22ZM15 70Q27 88 15 108 3 88 15 70Z"/><circle cx="15" cy="65" r="7"/><circle cx="15" cy="14" r="4"/><circle cx="15" cy="116" r="4"/></g>`);
document.documentElement.style.setProperty("--paisley", PAISLEY);
document.documentElement.style.setProperty("--jewel", JEWEL);
