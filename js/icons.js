/**
 * EGYSÉGES, EGYSZÍNŰ FILLED SVG IKONKÉSZLET
 * Minden ikon 24x24 viewBox, fill="currentColor" (nulla emoji).
 */

window.ICONS = {
  // Navigation & common UI
  home: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2 3 10.6V20a1 1 0 0 0 1 1h5.5v-6.2h5V21H20a1 1 0 0 0 1-1v-9.4L12 3.2z"/></svg>',
  clock: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4 3.2 1.9-1 1.7L11 13.5V7h2z"/></svg>',
  search: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 1 0 4.65 13.38l4.23 4.24 1.42-1.42-4.24-4.23A7.5 7.5 0 0 0 10.5 3zm0 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/></svg>',
  star: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.6 2.9 5.88 6.5.95-4.7 4.58 1.11 6.47L12 17.42l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.95L12 2.6z"/></svg>',
  user: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a4.5 4.5 0 1 0 4.5 4.5A4.5 4.5 0 0 0 12 3zm0 10.5c-4.42 0-8 2.24-8 5V21h16v-2.5c0-2.76-3.58-5-8-5z"/></svg>',
  heart: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.65-9.5-9.2C1.2 8.85 3.1 5 6.8 5c2.1 0 3.7 1.1 5.2 2.7C13.5 6.1 15.1 5 17.2 5c3.7 0 5.6 3.85 4.3 6.8C19.5 16.35 12 21 12 21z"/></svg>',
  check: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.55 18.2 4.3 12.95l1.75-1.75 3.5 3.5 8.4-8.4 1.75 1.75-10.15 10.15z"/></svg>',
  camera: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 4 7.3 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.3L15 4H9zm3 4.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5z"/></svg>',
  pin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>',
  dots: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="12" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="18.5" cy="12" r="2.1"/></svg>',

  // SzuperSzaki trades (filled monochrome)
  flame: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.2 2.4c.5 3.3-1.8 5.2-1.8 7.6 0 1.2.8 2.1 1.9 2.1 1.4 0 2.3-1.3 2.3-3.1 2.5 1.8 3.9 4.5 3.9 7.1A7.5 7.5 0 0 1 4.5 16c0-4.3 3.1-7.4 5.7-10.1 1.1-1.2 2.1-2.2 3-3.5z"/></svg>',
  drop: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C9.2 6.4 5.5 10.6 5.5 14.5a6.5 6.5 0 0 0 13 0c0-3.9-3.7-8.1-6.5-12z"/></svg>',
  bolt: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2 4.5 13.5H11L9.8 22 19.5 10.5H13L13.5 2z"/></svg>',
  roller: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h13a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm16 3.5h1.5v5.5H12v2h1.5v7h-3v-7H12v-3.5h8v-4z"/></svg>',
  bricks: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 4h9v4.5H2V4zm11 0h9v4.5h-9V4zM2 10h5v4.5H2V10zm7 0h6v4.5H9V10zm8 0h5v4.5h-5V10zM2 16h9v4.5H2V16zm11 0h9v4.5h-9V16z"/></svg>',

  // Vodafone UI & bottom bar (filled monochrome)
  bell: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22a2.2 2.2 0 0 0 2.15-1.75h-4.3A2.2 2.2 0 0 0 12 22zm6.5-5.5-1.5-1.5v-4.5a5 5 0 0 0-3.8-4.85V4.8a1.2 1.2 0 0 0-2.4 0v.85A5 5 0 0 0 7 10.5V15l-1.5 1.5V18h13v-1.5z"/></svg>',
  chevronDown: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.4 9.2 12 13.8l4.6-4.6 1.4 1.4-6 6-6-6 1.4-1.4z"/></svg>',
  chevronLeft: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.2 6.4 9.6 12l5.6 5.6-1.4 1.4-7-7 7-7 1.4 1.4z"/></svg>',
  chevronRight: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m8.8 17.6 5.6-5.6-5.6-5.6L10.2 5l7 7-7 7-1.4-1.4z"/></svg>',
  dataArrows: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.5 4 4 8.5h3.2V16h2.6V8.5H13L8.5 4zm7 16 4.5-4.5h-3.2V8h-2.6v7.5H11L15.5 20z"/></svg>',
  phone: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.02l-2.22 2.2z"/></svg>',
  sms: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7.5L3 21.5V5a2 2 0 0 1 2-2zm3 6v2h10V9H7zm0 4v2h7v-2H7z"/></svg>',
  usageRing: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10h-2.8a7.2 7.2 0 1 1-7.2-7.2V2z"/></svg>',
  billing: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h14a1 1 0 0 1 1 1v17l-3-2-3 2-2-1.5L10 21l-3-2-3 2V4a1 1 0 0 1 1-1zm3 5v2h8V8H8zm0 4v2h6v-2H8z"/></svg>',
  services: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm5 16.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
  help: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 16.5a1.3 1.3 0 1 1 1.3-1.3 1.3 1.3 0 0 1-1.3 1.3zm1.3-4.6v.8h-2.2v-1.2c0-1.1.7-1.7 1.4-2.2.7-.5 1.1-.9 1.1-1.6a1.5 1.5 0 0 0-3-.2H8.5a3.6 3.6 0 0 1 7.2.2c0 1.4-.9 2.2-1.7 2.8-.5.4-.7.7-.7 1.4z"/></svg>',
  expand: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h6v2.2H6.2V10H4V4zm10 0h6v6h-2.2V6.2H14V4zM4 14h2.2v3.8H10V20H4v-6zm13.8 3.8V14H20v6h-6v-2.2h3.8z"/></svg>',
  close: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.3-6.3 1.41 1.42z"/></svg>'
};
