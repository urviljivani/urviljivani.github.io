export function Icon({ name, size = 22 }) {
  const s = { width: size, height: size, 'aria-hidden': true }
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'linkedin':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.2V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13H3.5V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7c0-.9-.8-1.7-1.8-1.7z"/></svg>
    case 'twitter':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    case 'github':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.4.5 0 5.9 0 12.6c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 5 18 5.3 18 5.3c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.6C24 5.9 18.6.5 12 .5z"/></svg>
    case 'scholar':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.8 3.7A8 8 0 0 1 12 9a8 8 0 0 1 7.2 4.2L24 9.5 12 0z"/></svg>
    case 'mail':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
    case 'phone':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"/></svg>
    case 'location':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    case 'home':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    case 'cpu':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>
    case 'network':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M12 8v3"/></svg>
    case 'leadership':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    case 'thinking':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 12 18.47c0-.809-.284-1.594-.946-2.43l-.548-.547z"/></svg>
    case 'arrow':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    case 'microsoft':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M0 0v11.408h11.408V0zm12.594 0v11.408H24V0zM0 12.594V24h11.408V12.594zm12.594 0V24H24V12.594z"/></svg>
    case 'nutanix':
      return <svg {...s} viewBox="0 0 24 24" fill="currentColor"><path d="M.394 3.617a.395.395 0 0 0-.393.395c0 .12.054.225.14.297l8.506 7.404a.39.39 0 0 1-.013.588l-8.52 7.412a.393.393 0 0 0 .28.67h4.86a.39.39 0 0 0 .265-.104l9.17-7.98a.396.396 0 0 0 0-.596L5.52 3.721a.386.386 0 0 0-.264-.104zm18.358 0a.389.389 0 0 0-.273.113l-4.716 4.106a.392.392 0 0 0-.04.564l2.427 2.114a.393.393 0 0 0 .291.13.394.394 0 0 0 .278-.119l7.127-6.203a.389.389 0 0 0 .154-.31.395.395 0 0 0-.393-.395zm-2.31 9.742c-.116 0-.22.05-.292.13l-2.426 2.113a.392.392 0 0 0 .039.564l4.716 4.104c.07.07.166.113.273.113h4.855a.393.393 0 0 0 .239-.705l-7.127-6.203a.393.393 0 0 0-.278-.116z"/></svg>
    case 'medialab':
      return <svg {...s} viewBox="0 0 82 82" fill="currentColor"><path d="M69.283,80.663V46.521H35.141V12.381H1V1h45.522v34.141h34.141v45.521H69.283z M1.005,35.141v45.521h45.516V69.282H12.38 V35.141H1.005z"/></svg>
    case 'bits':
      return <span aria-hidden="true" className="mask-logo" style={{ width: size, height: size, WebkitMaskImage: `url(${import.meta.env.BASE_URL}logo-bits.png)`, maskImage: `url(${import.meta.env.BASE_URL}logo-bits.png)` }} />
    case 'cloud':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10.5a4.25 4.25 0 0 1-1.5 8.5z"/></svg>
    case 'moon':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.5 6.5 0 0 0 10 10z"/><path d="M17 3v3M15.5 4.5h3"/></svg>
    case 'cap':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M22 9.5 12 4.5 2 9.5l10 5 10-5z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5M22 9.5v5"/></svg>
    case 'nodes':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/></svg>
    case 'split':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M4 5h4l4 7-4 7H4M12 12h8M17 9l3 3-3 3"/></svg>
    case 'cartpole':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><rect x="4" y="14" width="16" height="4" rx="1"/><circle cx="8" cy="20.5" r="1"/><circle cx="16" cy="20.5" r="1"/><path d="M12 14 15.5 4"/><path d="M2 22.5h20"/></svg>
    case 'ranking':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M9 6h11M9 12h8M9 18h5"/><path d="M4 5l1-1v4M3.5 11.5c.5-1 2.5-1 2.5.3 0 1-2.5 1.7-2.5 2.7H6M3.5 17h2.5l-1.5 1.5c1 0 1.5.4 1.5 1s-.7 1-1.3 1c-.5 0-1-.2-1.2-.5"/></svg>
    case 'smile':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9.5"/><path d="M8 14.5s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/></svg>
    case 'layers':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="m12 3 9.5 5L12 13 2.5 8 12 3z"/><path d="m2.5 12.5 9.5 5 9.5-5M2.5 16.5l9.5 5 9.5-5"/></svg>
    case 'chat':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M14 9.5a2 2 0 0 1-2 2H6.5L3 14.5V4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2z"/><path d="M17.5 8.5H19a2 2 0 0 1 2 2v11l-3.5-3h-5.5a2 2 0 0 1-2-2v-1"/></svg>
    case 'grid':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><rect x="16" y="9.5" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1"/></svg>
    case 'walk':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><circle cx="4" cy="18" r="1.75"/><circle cx="20" cy="6" r="1.75"/><path d="M5.5 16.75 9 12l4 4 5.75-8.5"/></svg>
    case 'atom':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="1.25"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>
    case 'chevron':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><polyline points="9 6 15 12 9 18"/></svg>
    case 'arrow-up-right':
      return <svg {...s} viewBox="0 0 24 24" {...stroke}><path d="M7 17 17 7M8 7h9v9"/></svg>
    default:
      return null
  }
}
