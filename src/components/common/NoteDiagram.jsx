export const NoteDiagram = ({ variant, compact = false }) => {
  const height = compact ? 132 : 210;

  if (variant === "playwright-user-store") {
    return (
      <svg
        viewBox="0 0 640 210"
        width="100%"
        height={height}
        role="img"
        aria-label="Diagram of User Store pattern: test requests a free user, locks it during execution, resets permissions and state, then returns it to the pool"
        style={{ display: "block" }}
      >
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#f7faf8" stroke="#e5e7eb" />
        <line x1="160" y1="0" x2="160" y2="210" stroke="rgba(15,23,42,0.04)" />
        <line x1="320" y1="0" x2="320" y2="210" stroke="rgba(15,23,42,0.04)" />
        <line x1="480" y1="0" x2="480" y2="210" stroke="rgba(15,23,42,0.04)" />

        <rect x="34" y="64" width="128" height="72" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="98" y="96" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">TEST RUNNER</text>
        <text x="98" y="117" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">Ask for User</text>

        <line x1="162" y1="100" x2="206" y2="100" stroke="#059669" strokeWidth="1.5" />
        <polygon points="206,95 216,100 206,105" fill="#059669" />

        <rect x="218" y="52" width="174" height="96" rx="12" fill="#e6f6ee" stroke="#059669" strokeWidth="1.5" />
        <text x="305" y="82" textAnchor="middle" fill="#065f46" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">USER STORE</text>
        <text x="305" y="105" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontFamily="Outfit, sans-serif" fontWeight="700">Allocate &amp; Lock</text>
        <text x="305" y="126" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace">free persona from pool</text>

        <line x1="392" y1="100" x2="436" y2="100" stroke="#0f172a" strokeWidth="1.5" />
        <polygon points="436,95 446,100 436,105" fill="#0f172a" />

        <rect x="448" y="64" width="158" height="72" rx="10" fill="#0f172a" />
        <text x="527" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">ISOLATED RUN</text>
        <text x="527" y="117" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">Mutate &amp; Assert</text>

        <path d="M527 136 L527 166 L305 166 L305 154" fill="none" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 4" />
        <polygon points="300,156 305,148 310,156" fill="#059669" />
        <text x="416" y="185" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">reset permissions &amp; state → return to pool</text>
      </svg>
    );
  }

  if (variant === "docker-mocks") {
    return (
      <svg
        viewBox="0 0 640 210"
        width="100%"
        height={height}
        role="img"
        aria-label="Diagram showing the e-commerce service communicating with Dockerized third-party API mocks like TikTok in a test environment"
        style={{ display: "block" }}
      >
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#f7faf8" stroke="#e5e7eb" />
        <line x1="160" y1="0" x2="160" y2="210" stroke="rgba(15,23,42,0.04)" />
        <line x1="320" y1="0" x2="320" y2="210" stroke="rgba(15,23,42,0.04)" />
        <line x1="480" y1="0" x2="480" y2="210" stroke="rgba(15,23,42,0.04)" />

        <rect x="34" y="64" width="150" height="72" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="109" y="95" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">TEST ENV</text>
        <text x="109" y="117" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">E-Commerce Service</text>

        <line x1="184" y1="100" x2="232" y2="100" stroke="#059669" strokeWidth="1.5" />
        <polygon points="232,95 242,100 232,105" fill="#059669" />

        <rect x="244" y="52" width="176" height="96" rx="12" fill="#e6f6ee" stroke="#059669" strokeWidth="1.5" />
        <text x="332" y="82" textAnchor="middle" fill="#065f46" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">DOCKER MOCKS</text>
        <text x="332" y="105" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">3rd-Party API Mocks</text>
        <text x="332" y="126" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace">TikTok &amp; channels</text>

        <line x1="420" y1="100" x2="466" y2="100" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="4 4" />
        <polygon points="466,95 476,100 466,105" fill="#0f172a" />

        <rect x="478" y="64" width="128" height="72" rx="10" fill="#0f172a" />
        <text x="542" y="96" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="Outfit, sans-serif" fontWeight="600">E2E Test Flows</text>
        <text x="542" y="117" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">unblocked ✓</text>

        <text x="320" y="182" textAnchor="middle" fill="#64748b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">test external integrations without live partner sandboxes</text>
      </svg>
    );
  }

  if (variant === "k6-concurrency") {
    return (
      <svg
        viewBox="0 0 640 210"
        width="100%"
        height={height}
        role="img"
        aria-label="Chart comparing stable mean latency against spiking p99 tail latency under stepped virtual user load"
        style={{ display: "block" }}
      >
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#f7faf8" stroke="#e5e7eb" />
        {/* Axes */}
        <line x1="58" y1="168" x2="594" y2="168" stroke="#cbd5e1" strokeWidth="1.2" />
        <line x1="58" y1="30" x2="58" y2="168" stroke="#cbd5e1" strokeWidth="1.2" />

        {/* SLA Threshold */}
        <line x1="58" y1="68" x2="594" y2="68" stroke="#059669" strokeWidth="1.3" strokeDasharray="5 5" />
        <text x="588" y="60" textAnchor="end" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">SLA p99 threshold</text>

        {/* Soft danger band */}
        <rect x="410" y="30" width="184" height="38" fill="rgba(5,150,105,0.08)" />

        {/* Mean line (looks fine) */}
        <path d="M58 148 L190 144 L320 140 L450 132 L584 126" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <text x="584" y="144" textAnchor="end" fill="#64748b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">mean latency (flat)</text>

        {/* p99 line (spikes past SLA) */}
        <path d="M58 138 C160 134, 240 128, 320 112 C380 98, 430 62, 500 44 L584 38" fill="none" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="442" cy="68" r="5" fill="#059669" />
        <text x="434" y="54" textAnchor="end" fill="#0f172a" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">p99 breach</text>

        <text x="326" y="191" textAnchor="middle" fill="#64748b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">ramped virtual users → connection-pool saturation</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 210"
      width="100%"
      height={height}
      role="img"
      aria-label="Diagram of hybrid Playwright architecture: API auth setup feeds thin Page Objects and spec-level assertions"
      style={{ display: "block" }}
    >
      <rect x="0" y="0" width="640" height="210" rx="12" fill="#f7faf8" stroke="#e5e7eb" />
      <rect x="44" y="64" width="150" height="82" rx="10" fill="#e6f6ee" stroke="#059669" strokeWidth="1.5" />
      <text x="119" y="96" textAnchor="middle" fill="#065f46" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">SETUP ONCE</text>
      <text x="119" y="118" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">API Auth Fixture</text>
      <text x="119" y="135" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace">storageState.json</text>

      <line x1="194" y1="105" x2="238" y2="105" stroke="#059669" strokeWidth="1.5" />
      <polygon points="238,100 248,105 238,110" fill="#059669" />

      <rect x="248" y="64" width="150" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="323" y="96" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">DOMAIN ACTIONS</text>
      <text x="323" y="118" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">Thin Page Object</text>
      <text x="323" y="135" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">no assertions</text>

      <line x1="398" y1="105" x2="442" y2="105" stroke="#0f172a" strokeWidth="1.5" />
      <polygon points="442,100 452,105 442,110" fill="#0f172a" />

      <rect x="452" y="64" width="144" height="82" rx="10" fill="#0f172a" />
      <text x="524" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">EXACT LINE</text>
      <text x="524" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">Spec Assertions</text>
      <text x="524" y="135" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono, monospace">DOM + payload</text>

      <text x="320" y="182" textAnchor="middle" fill="#64748b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">fast setup · readable specs · obvious failure stack traces</text>
    </svg>
  );
};
