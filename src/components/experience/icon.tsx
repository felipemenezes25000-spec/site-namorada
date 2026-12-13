const paths = {
  pin: (
    <>
      <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7.5 3v4M16.5 3v4M3 10h18m-13 5 2.5 2.5 5-5" />
    </>
  ),
  down: <path d="m6 9 6 6 6-6" />,
  next: <path d="m9 5 7 7-7 7" />,
  back: <path d="m15 5-7 7 7 7" />,
  plus: <path d="M5 12h14M12 5v14" />,
  menu: <path d="M3 6.5h18M3 12h18M9 17.5h12" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  phone: (
    <path d="M7.9 3.5C7 2 4.7 2.2 3.7 3.6c-2.2 3.2-.1 8.2 4.4 12.6 4.2 4.2 9.5 6.6 12.6 3.7 1.8-1.7 1.1-3.4-.1-4.1l-3.8-2-2.6 2.1c-2.4-.9-5-3.7-6.1-6.1l2.1-2.5Z" />
  ),
  wa: (
    <>
      <path
        strokeWidth="1.8"
        d="M21.6 11.8a9.6 9.6 0 0 1-14.2 8.45l-5.2 1.43 1.45-5.03A9.6 9.6 0 1 1 21.6 11.8Z"
      />
      <path
        stroke="none"
        fill="currentColor"
        d="M8.4 6.6c.32 0 .53.05.72.46l1.03 2.48c.1.28.07.5-.12.75l-.79.96c-.13.16-.12.34.02.57 1.08 1.83 2.32 2.6 3.79 3.2.23.09.39.09.56-.12l1.17-1.42c.18-.22.38-.24.63-.13l2.47 1.18c.29.14.34.35.3.68-.14 1.68-1.49 2.61-3.16 2.53-2.19-.1-5.43-1.69-7.6-4.63-1.7-2.29-1.63-4.08-1.01-5.25.49-.88 1.07-1.3 1.99-1.26Z"
      />
    </>
  ),
  ig: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7.2" />
      <path d="m16 16 5 5" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  spark: (
    <path
      d="M12 1c.8 8.1 3 10.3 11 11-8 .7-10.2 2.9-11 11-.8-8.1-3-10.3-11-11C9 11.3 11.2 9.1 12 1Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  heart: (
    <path d="M8.3 15.1c-2.5-2-4.4-4.3-4.4-6.9 0-4.5 5.4-6.6 8.1-2.5 2.7-4.1 8.1-2 8.1 2.5 0 2.6-1.9 4.9-4.4 6.9M1 12.8l5.5 6.8 3.5 1.5h6l6.5-5.6c-.1-.6-.9-1.7-2.2-1l-4.8 2.4H11m5 0c.6-1.4-.3-2.1-1.4-2.1h-3.1l-3.4-2H5" />
  ),
  tooth: (
    <path d="M12 4.5C9.6 3 6 1.7 3.8 5.1 1.9 8 4 10.9 4.9 13.4c.8 2.3 1.3 7.8 3.7 7.8 2.1 0 1.2-7.1 3.4-7.1s1.3 7.1 3.4 7.1c2.4 0 2.9-5.5 3.7-7.8.9-2.5 3-5.4 1.1-8.3C18 1.7 14.5 3 12 4.5Zm0 0 2.5 1.1" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9.6" />
      <path d="M12 5.8V12l4.1 2.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2c-2 1.6-5.4 2.7-8.4 3v6.2c0 5.3 4 8.7 8.4 10.8 4.4-2.1 8.4-5.5 8.4-10.8V5c-3-.3-6.4-1.4-8.4-3Z" />
      <path d="m8.5 11.5 2.3 2.3 4.9-5" />
    </>
  ),
  cross: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z" />,
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M15 5v-.5A1.5 1.5 0 0 0 13.5 3H5a2 2 0 0 0-2 2v8.5A1.5 1.5 0 0 0 4.5 15H5" />
    </>
  ),
  book: (
    <path d="M2 4c5-1.2 8.4.4 10 2.4C13.6 4.4 17 2.8 22 4v15c-5-1.2-8 .1-10 2-2-1.9-5-3.2-10-2ZM12 6.4V21" />
  ),
  expand: <path d="M4 10V4h6M14 4h6v6m0 4v6h-6m-4 0H4v-6" />,
  play: (
    <path
      fill="currentColor"
      stroke="none"
      d="M7 4.6c0-1 1-1.5 1.8-1l11 7.4a1.2 1.2 0 0 1 0 2l-11 7.4c-.8.5-1.8 0-1.8-1Z"
    />
  ),
  pause: <path strokeWidth="3" d="M8 5v14M16 5v14" />,
  rotate: (
    <path d="M4.5 7C1.8 8.7 1.1 11.2 3 13.3s6.8 3.6 11.3 3.1m-3.5-3 3.8 3-3 3.7M8 5.5c6.6-1.6 14 1.2 14 5 0 1.9-1.8 3.7-4.4 4.6" />
  ),
  scroll: (
    <>
      <rect x="5" y="1" width="14" height="22" rx="7" />
      <path d="M12 6v4" />
    </>
  ),
  cube: <path d="M12 2 2.8 7v10L12 22l9.2-5V7zm0 20V12L2.8 7M12 12l9.2-5M7.4 4.5l9.2 5" />,
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      className={`icon i-${name}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
