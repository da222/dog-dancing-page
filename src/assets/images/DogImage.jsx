// 벡터(SVG) 강아지 이미지. 부위별로 class를 나눠 CSS로 꼬리·귀·머리·다리를 따로 움직인다.
export default function DogImage({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 220"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="춤추는 갈색 강아지"
    >
      {/* 꼬리 */}
      <g className="dog-tail">
        <path
          d="M140 140 C 165 130, 175 105, 168 88"
          stroke="#c8793f"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="168" cy="88" r="8" fill="#fff3e3" />
      </g>

      {/* 뒷다리 */}
      <g className="dog-leg dog-leg-back-left">
        <rect x="70" y="160" width="20" height="38" rx="10" fill="#b8692f" />
        <ellipse cx="80" cy="198" rx="14" ry="8" fill="#fff3e3" />
      </g>
      <g className="dog-leg dog-leg-back-right">
        <rect x="112" y="160" width="20" height="38" rx="10" fill="#b8692f" />
        <ellipse cx="122" cy="198" rx="14" ry="8" fill="#fff3e3" />
      </g>

      {/* 몸통 */}
      <ellipse cx="101" cy="145" rx="48" ry="40" fill="#d98a4b" />
      <ellipse cx="101" cy="152" rx="28" ry="28" fill="#fff3e3" />

      {/* 앞발(흔드는 팔) */}
      <g className="dog-arm dog-arm-left">
        <rect x="52" y="122" width="18" height="40" rx="9" fill="#c8793f" />
        <circle cx="61" cy="162" r="10" fill="#fff3e3" />
      </g>
      <g className="dog-arm dog-arm-right">
        <rect x="132" y="122" width="18" height="40" rx="9" fill="#c8793f" />
        <circle cx="141" cy="162" r="10" fill="#fff3e3" />
      </g>

      {/* 머리 */}
      <g className="dog-head">
        {/* 귀 */}
        <g className="dog-ear dog-ear-left">
          <path d="M58 52 C 40 60, 34 95, 48 108 C 58 100, 66 80, 70 60 Z" fill="#8a4a20" />
        </g>
        <g className="dog-ear dog-ear-right">
          <path d="M144 52 C 162 60, 168 95, 154 108 C 144 100, 136 80, 132 60 Z" fill="#8a4a20" />
        </g>

        <ellipse cx="101" cy="72" rx="46" ry="42" fill="#d98a4b" />
        {/* 주둥이 */}
        <ellipse cx="101" cy="90" rx="26" ry="20" fill="#fff3e3" />
        {/* 눈 */}
        <g className="dog-eyes">
          <ellipse cx="82" cy="66" rx="6" ry="7" fill="#2b1a10" />
          <ellipse cx="120" cy="66" rx="6" ry="7" fill="#2b1a10" />
          <circle cx="84" cy="63" r="2" fill="#fff" />
          <circle cx="122" cy="63" r="2" fill="#fff" />
        </g>
        {/* 볼터치 */}
        <ellipse cx="70" cy="84" rx="7" ry="4" fill="#ff9e8a" opacity="0.7" />
        <ellipse cx="132" cy="84" rx="7" ry="4" fill="#ff9e8a" opacity="0.7" />
        {/* 코와 입 */}
        <ellipse cx="101" cy="82" rx="8" ry="6" fill="#2b1a10" />
        <path
          d="M101 88 L101 94 M101 94 C 96 100, 90 98, 89 94 M101 94 C 106 100, 112 98, 113 94"
          stroke="#2b1a10"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* 혀 */}
        <path d="M96 97 Q101 110 106 97 Z" fill="#ff6f7d" />
      </g>
    </svg>
  )
}
