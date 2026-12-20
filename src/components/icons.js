const paths = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-.6 2.5-2 .9-2.3-.8-2 3.5 1.9 1.8v2.2l-1.9 1.8 2 3.5 2.3-.8 2 .9L9 21h4l.7-2.5 2-.9 2.3.8 2-3.5-1.9-1.8v-2.2L20 9.1l-2-3.5-2.3.8-2-.9L13 3z" transform="translate(1 0)"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  reset:'<path d="M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
  spark:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
  external:'<path d="M13 4h7v7m0-7L9 15m9-2v7H4V6h7"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  orbit:'<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-28 12 12)"/>'
};
export function icon(name, size=20) {
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>';
}
export function logo(size=40) {
  return '<svg class="eclipse-logo" width="'+size+'" height="'+size+'" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#080808" stroke="#bcbcbc" stroke-width="2"/><path d="M23 12a22 22 0 0 1 26 35A23 23 0 0 0 23 12Z" fill="#f4f4f4"/><ellipse cx="32" cy="36" rx="30" ry="7" transform="rotate(-23 32 36)" fill="none" stroke="#dedede" stroke-width="1.4"/></svg>';
}
