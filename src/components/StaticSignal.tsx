export function StaticSignal() {
  return (
    <svg className="signal-fallback" viewBox="0 0 440 440" fill="none" focusable="false" aria-hidden="true">
      <defs>
        <radialGradient id="signalCore" cx="0" cy="0" r="1" gradientTransform="matrix(122 104 -99 116 184 156)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9EA8FF" />
          <stop offset="1" stopColor="#4359C9" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="220" r="170" stroke="#7687F0" strokeOpacity=".42" />
      <ellipse cx="220" cy="220" rx="191" ry="112" transform="rotate(-32 220 220)" stroke="#94D4C0" strokeOpacity=".68" />
      <ellipse cx="220" cy="220" rx="200" ry="94" transform="rotate(48 220 220)" stroke="#9AA8FF" strokeOpacity=".5" />
      <path d="m220 120 85 49v98l-85 50-85-50v-98l85-49Z" fill="url(#signalCore)" stroke="#D3D7FF" strokeOpacity=".68" />
      <path d="m220 120 85 49-85 50-85-50 85-49Zm0 99v98m0-98 85 48" stroke="#E4E7FF" strokeOpacity=".35" />
      <circle cx="95" cy="165" r="7" fill="#94D4C0" />
      <circle cx="334" cy="142" r="7" fill="#9AA8FF" />
      <circle cx="342" cy="303" r="7" fill="#94D4C0" />
      <circle cx="139" cy="351" r="7" fill="#AEB8FF" />
    </svg>
  );
}
