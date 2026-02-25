import React from 'react';
import styles from './Icon.module.css';

// Список всех доступных иконок
export const ICON_NAMES = [
  'chevron-down',  // use
  'chevron-left',  // use
  'chevron-right', // use 
  'briefcase',
  'palette',
  'global',
  'book',
  'home',
  'lifestyle',
  'idea',
  'sport',
  'close',
  'close-thin',
  'sort',
  'moon', // use
  'sun',  // use
  'notification',
  'like',
  'like-filled',
  'share',
  'more',
  'edit',
  'delete',
  'user',
  'calendar',
  'search',
  'refresh',
  'upload',
  'eye',
  'eye-slash',
  'google',
  'apple',
  'bulb',
  'clock',
  'avatar-generate',
  'cross-green',
] as const;

export type IconName = typeof ICON_NAMES[number];

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name: IconName;
  size?: number | string;
  className?: string;
}

export const Icon = ({ 
  name, 
  size = 24, 
  className = '', 
  ...props 
}: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${styles.icon} ${className}`}
      aria-hidden="true"
      {...props}
    >
      {/* Используем switch для выбора нужного path */}
      {name === 'chevron-down' && (
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'chevron-left' && (
        <path
          d="M15 18L9 12L15 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'chevron-right' && (
        <path
          d="M9 18L15 12L9 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

{name === 'briefcase' && (
  <path 
    d="M20 7h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM10 4h4v3h-4V4zm10 16H4V9h16v11z" 
    fill="currentColor" 
  />
)}


{name === 'palette' && (
  <path 
    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm-4 4c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm8 0c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm-4 4c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1z" 
    fill="currentColor" 
  />
)}


{name === 'global' && (
  <path 
    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm5-8c0-.98-.13-1.94-.38-2.84l2.45-.98c.27.58.43 1.22.43 1.9 0 1.9-.79 3.62-2.06 4.84l-1.49-1.49c.72-.77 1.15-1.77 1.15-2.87v-.56zm-10 0c0 1.1.43 2.1 1.15 2.87l-1.49 1.49C5.79 15.62 5 13.9 5 12c0-.68.16-1.32.43-1.9l2.45.98c-.25.9-.38 1.86-.38 2.84zm4-4.94V5.1c2.12.46 3.94 1.99 4.81 3.96l-2.54 1.02c-.57-1.17-1.41-2.15-2.27-3.02zm-2 0c-.86.87-1.7 1.85-2.27 3.02L6.19 9.06C7.06 7.09 8.88 5.56 11 5.1v2.96z" 
    fill="currentColor" 
  />
)}


{name === 'book' && (
  <path 
    d="M12 4.5C10.07 3.39 7.75 3 5 3v13c2.75 0 5.07.39 7 1.5 1.93-1.11 4.25-1.5 7-1.5V3c-2.75 0-5.07.39-7 1.5zM7 5.5c1.27 0 2.51.17 3.67.5L10 6.66v9.29c-1.21-.46-2.5-.7-3.82-.7H6v-9.8l1-.05zm10 9.25c-1.32 0-2.61.24-3.82.7V6.66l-.67-.66c1.16-.33 2.4-.5 3.67-.5l1 .05v9.2h-.18z" 
    fill="currentColor" 
  />
)}


{name === 'home' && (
  <path 
    d="M12 3L2 10h3v9h14v-9h3L12 3zm0 2.5l5 3.5v8H7v-8l5-3.5z" 
    fill="currentColor" 
  />
)}


{name === 'lifestyle' && (
  <path 
    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-12.5c0 .83-.67 1.5-1.5 1.5S12 8.33 12 7.5 12.67 6 13.5 6s1.5.67 1.5 1.5zm-5 0c0 .83-.67 1.5-1.5 1.5S7 8.33 7 7.5 7.67 6 8.5 6s1.5.67 1.5 1.5zM12 17c-2.5 0-4.5-2-4.5-4.5h9c0 2.5-2 4.5-4.5 4.5z" 
    fill="currentColor" 
  />
)}


{name === 'idea' && (
  <>
    <path 
      d="M9 18h6M10 21h4M12 2v2M4.22 4.22l1.42 1.42M2 12h2M20 12h2M18.36 5.64l1.42-1.42" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      fill="none"
    />
    <circle 
      cx="12" 
      cy="12" 
      r="5" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
  </>
)}


{name === 'sport' && (
  <>
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M12 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 21V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M1 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </>
)}

      {name === 'close' && (
        <path
          d="M18 6L6 18M6 6L18 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'close-thin' && (
        <path
          d="M18 6L6 18M6 6L18 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'sort' && (
        <>
          <path
            d="M3 8L7 4L11 8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 16L7 20L11 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 8H21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 16H21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}

      {name === 'moon' && (
        <path
          d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'sun' && (
        <>
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
          <path d="M12 1V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 21V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M1 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {name === 'notification' && (
        <path
          d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'like' && (
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'like-filled' && (
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'share' && (
        <path
          d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'more' && (
        <>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <circle cx="20" cy="12" r="2" fill="currentColor" />
          <circle cx="4" cy="12" r="2" fill="currentColor" />
        </>
      )}

      {name === 'edit' && (
        <path
          d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'delete' && (
        <>
          <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" stroke="currentColor" strokeWidth="2" />
          <path d="M8 4V2h8v2" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'user' && (
        <>
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M5.5 20v-2a5 5 0 0 1 10 0v2" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'calendar' && (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
          <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'search' && (
        <>
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="M21 21L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {name === 'refresh' && (
        <path
          d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {name === 'upload' && (
        <>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" />
          <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'eye' && (
        <>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M2 12a10 10 0 0 1 20 0 10 10 0 0 1-20 0z" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'eye-slash' && (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {name === 'google' && (
        <g>
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </g>
      )}

      {name === 'apple' && (
        <g>
          <path
            d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83z"
            fill="currentColor"
          />
          <path
            d="M15.76 2c.54.65.95 1.55.8 2.46-.77.03-1.7-.47-2.25-1.11-.49-.57-.92-1.45-.76-2.31.8-.06 1.62.42 2.21.96z"
            fill="currentColor"
          />
        </g>
      )}

      {name === 'bulb' && (
        <>
          <path
            d="M9 18h6M10 21h4M12 2v2M4.22 4.22l1.42 1.42M2 12h2M20 12h2M18.36 5.64l1.42-1.42"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
        </>
      )}

      {name === 'clock' && (
        <>
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {name === 'avatar-generate' && (
        <g>
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M15 12l3-3M18 12l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {name === 'cross-green' && (
        <>
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path d="M8 8L16 16M8 16L16 8" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};