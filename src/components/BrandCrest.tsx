import React from 'react';

export function BrandCrest({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29.5"
        stroke="currentColor"
        strokeWidth="1.75"
        className="text-[#D4B56A]"
      />
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.45"
        className="text-[#D4B56A]"
      />
      {/* Steaming cup silhouette matching the Paradise House identity */}
      <path
        d="M27 16.5C26 14 27.8 12.2 28.5 10.5M33.5 16C32.5 13.5 34.3 11.8 35 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="text-[#D4B56A]"
      />
      <path
        d="M20 23.5H41.5V30.5C41.5 36.2 36.8 40.5 30.75 40.5C24.7 40.5 20 36.2 20 30.5V23.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        className="text-[#FFFDF7]"
      />
      <path
        d="M41.5 25.5H44.5C46.7 25.5 48.5 27.3 48.5 29.5C48.5 31.7 46.7 33.5 44.5 33.5H41.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        className="text-[#FFFDF7]"
      />
      <path
        d="M17.5 44.5H44"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        className="text-[#D4B56A]"
      />
      <path
        d="M22 49.5H39.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.65"
        className="text-[#D4B56A]"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.05C17.6 16.75 16.4 17.38 15.83 17.46C15.32 17.53 14.67 17.56 13.95 17.33C13.52 17.19 12.97 17 12.27 16.7C9.32 15.42 7.4 12.45 7.25 12.25C7.11 12.05 6.05 10.65 6.05 9.21C6.05 7.77 6.81 7.06 7.08 6.77C7.35 6.47 7.67 6.4 7.87 6.4C8.06 6.4 8.26 6.41 8.43 6.42C8.61 6.43 8.85 6.35 9.09 6.92C9.33 7.5 9.91 8.94 9.99 9.09C10.06 9.24 10.11 9.42 10.01 9.61C9.92 9.81 9.87 9.93 9.72 10.1C9.58 10.27 9.41 10.48 9.28 10.61C9.13 10.76 8.98 10.92 9.15 11.21C9.32 11.51 9.91 12.47 10.78 13.25C11.9 14.25 12.84 14.56 13.14 14.71C13.43 14.85 13.61 14.83 13.78 14.63C13.95 14.43 14.52 13.77 14.71 13.47C14.91 13.18 15.11 13.23 15.38 13.33C15.65 13.43 17.09 14.14 17.38 14.28C17.68 14.43 17.87 14.51 17.95 14.63C18.02 14.75 18.02 15.35 17.85 16.05Z" />
    </svg>
  );
}
