interface WalkerMascotProps {
  variant: 'boy' | 'girl';
}

export function WalkerMascot({ variant }: WalkerMascotProps) {
  return (
    <div className="kf-walker-stage" aria-hidden="true">
      <div className="kf-walker-track">
        <div className="kf-walker-flip">
          {variant === 'boy' ? (
            <svg
              className="kf-walker-bob kf-boy"
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="22" cy="42" rx="10" ry="2" fill="#181C1C" fillOpacity="0.16" />
              <g className="kf-arm-l">
                <path d="M16 25 L11 30" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                <circle cx="10.5" cy="30.5" r="2" fill="#FAD2B4" />
              </g>
              <g className="kf-leg-l">
                <path d="M19 33 L17 39" stroke="#FAD2B4" strokeWidth="3.2" strokeLinecap="round" />
                <ellipse cx="17.5" cy="39.8" rx="3.4" ry="2" fill="#DC2626" />
              </g>
              <g className="kf-leg-r">
                <path d="M25 33 L27 39" stroke="#FAD2B4" strokeWidth="3.2" strokeLinecap="round" />
                <ellipse cx="28.5" cy="39.8" rx="3.4" ry="2" fill="#DC2626" />
              </g>
              <path d="M15 29 H29 L30 34.5 H24.5 L22 32.5 L19.5 34.5 H14 Z" fill="#F59E0B" />
              <rect x="14.5" y="21.5" width="15" height="8.5" rx="3.5" fill="#DC2626" />
              <ellipse cx="14" cy="14" rx="2.3" ry="2.8" fill="#F4C29F" />
              <path
                d="M14 11 C14 5.5, 29.5 5.5, 30.5 12 C32 14, 31.8 18.5, 28.5 20.5 C25.5 22.3, 17 22, 14.5 18.5 C13.5 17, 14 13.5, 14 11 Z"
                fill="#FAD2B4"
              />
              <path
                d="M13.8 11.8 C14 5.2, 27.5 4.8, 30.2 10.5 C27 8.5, 20.5 8.5, 16.2 11.5 Z"
                fill="#181C1C"
              />
              <path
                d="M18.2 11.6 Q20.2 10.2 22.2 11.6"
                stroke="#181C1C"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M24.2 11.6 Q26.4 10.2 28.4 11.6"
                stroke="#181C1C"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="20.3" cy="14.5" r="2.2" fill="#181C1C" />
              <circle cx="26.4" cy="14.5" r="2.2" fill="#181C1C" />
              <circle cx="21" cy="13.8" r="0.75" fill="#FFFFFF" />
              <circle cx="27.1" cy="13.8" r="0.75" fill="#FFFFFF" />
              <ellipse cx="23.5" cy="18.6" rx="1.4" ry="1.8" fill="#B91C1C" />
              <g className="kf-arm-r">
                <path d="M28 24.5 L33 29.5" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                <circle cx="33.5" cy="30" r="2" fill="#FAD2B4" />
              </g>
            </svg>
          ) : (
            <svg
              className="kf-walker-bob"
              viewBox="0 0 44 46"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="22" cy="44" rx="9" ry="1.8" fill="#181C1C" fillOpacity="0.16" />
              <path d="M13 13 C11 21, 10 28, 12 31 L32 31 C34 28, 33 21, 31 13 Z" fill="#2B2120" />
              <g className="kf-arm-l">
                <path d="M16 23 L12 30" stroke="#EFEAE4" strokeWidth="3.6" strokeLinecap="round" />
                <circle cx="11.5" cy="30.5" r="1.8" fill="#FDE0C8" />
              </g>
              <g className="kf-leg-l">
                <path d="M19 35 L17.5 41.5" stroke="#FDE0C8" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="18" cy="42.2" rx="3" ry="1.7" fill="#1E293B" />
              </g>
              <g className="kf-leg-r">
                <path d="M25 35 L26.5 41.5" stroke="#FDE0C8" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="27.5" cy="42.2" rx="3" ry="1.7" fill="#1E293B" />
              </g>
              <path d="M15.5 30 H28.5 L31 36.5 H13 Z" fill="#52525B" />
              <path d="M18 30 L17 36.5 M22 30 V36.5 M26 30 L27 36.5" stroke="#3F3F46" strokeWidth="0.9" />
              <rect x="19.5" y="19.5" width="5" height="3.5" rx="1" fill="#EFEAE4" />
              <rect x="15.5" y="22" width="13" height="8.5" rx="2.5" fill="#1E2436" />
              <path
                d="M17.8 22 L22 26.8 L26.2 22"
                stroke="#EFEAE4"
                strokeWidth="1.3"
                fill="none"
                strokeLinejoin="round"
              />
              <ellipse cx="22" cy="14" rx="7.5" ry="7.2" fill="#FDE0C8" />
              <ellipse cx="19.3" cy="14.6" rx="1.6" ry="2.1" fill="#5B21B6" />
              <ellipse cx="24.9" cy="14.6" rx="1.6" ry="2.1" fill="#5B21B6" />
              <circle cx="19.8" cy="13.8" r="0.65" fill="#FFFFFF" />
              <circle cx="25.4" cy="13.8" r="0.65" fill="#FFFFFF" />
              <path
                d="M20.8 18.2 Q22 19.2 23.2 18.2"
                stroke="#B45353"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M14 14.5 C13.5 7, 30.5 7, 30 14.5 C28.5 11.2, 26.5 10.5, 25 13 C23.5 10.5, 20.5 10.5, 19 13 C17.5 10.5, 15.5 11.2, 14 14.5 Z"
                fill="#2B2120"
              />
              <g className="kf-arm-r">
                <path d="M28 23 L32 30" stroke="#F5F2EC" strokeWidth="3.6" strokeLinecap="round" />
                <circle cx="32.5" cy="30.5" r="1.8" fill="#FDE0C8" />
              </g>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
