export function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? "brand-mark brand-mark--small" : "brand-mark"}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Arian Ganji signal mark"
    >
      <path d="M9 30c2.8-10.4 14.2-17 25.1-14.2M10.1 35.3c7.5 5.8 18.1 5 24.9-1.8M13.6 24.9c2.6 4 6.8 6.7 11.8 7 4.6.3 8.9-1.6 11.8-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="15.4" cy="21.6" r="2.3" fill="#94D4C0" />
      <circle cx="30.7" cy="20.2" r="2.3" fill="#5E77EB" />
      <circle cx="24.7" cy="32" r="2.3" fill="#101114" />
    </svg>
  );
}
