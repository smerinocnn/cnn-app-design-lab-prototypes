import logo from "./assets/cnn-logo.svg";

const paths = {
  back: <path d="M15 5 8 12l7 7" />,
  play: <path d="M9 6.5v11l9-5.5-9-5.5Z" />,
  pause: <path d="M8 6h3v12H8zM13 6h3v12h-3z" />,
  sound: (
    <>
      <path d="M4 10h3l4-3v10l-4-3H4v-4Z" />
      <path d="M16 9a4 4 0 0 1 0 6" />
      <path d="M18 7a7 7 0 0 1 0 10" />
    </>
  ),
  mute: (
    <>
      <path d="M4 10h3l4-3v10l-4-3H4v-4Z" />
      <path d="m16 10 5 5M21 10l-5 5" />
    </>
  ),
  article: (
    <>
      <path d="M7 4.5h8l4 4V19.5H7v-15Z" />
      <path d="M15 4.5V9h4.5" />
      <path d="M9.5 12.5h5M9.5 15.5h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="7.25" />
      <path d="M12 8.5V12l2.5 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="4.5" y="5.5" width="15" height="14" rx="2" />
      <path d="M8 4.5v3M16 4.5v3M4.5 9.5h15" />
    </>
  ),
  tv: (
    <>
      <rect x="3.5" y="6" width="17" height="11" rx="2" />
      <path d="M9 20h6M12 17v3" />
    </>
  ),
  tablet: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="2" />
      <path d="M11 18.5h2" />
    </>
  ),
  up: <path d="M12 17V7M7.5 11 12 6.5 16.5 11" />,
  close: <path d="M7 7l10 10M17 7 7 17" />,
  captions: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M7 11h3M7 14h2M12 14h5" />
    </>
  ),
  check: <path d="M5.5 12.5 10 17l8.5-9" />,
  more: (
    <>
      <circle cx="6" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
};

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Mark() {
  return <img className="cnn-logo" src={logo} alt="CNN" />;
}
