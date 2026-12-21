import type { ReactNode, SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number;
}

function Svg({ size = 22, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.4 10.8 12 3.7l8.6 7.1" />
      <path d="M5.5 9.4v9.3a1.3 1.3 0 0 0 1.3 1.3h10.4a1.3 1.3 0 0 0 1.3-1.3V9.4" />
      <path d="M9.5 20v-5.1a2.5 2.5 0 0 1 5 0V20" />
    </Svg>
  );
}

export function DoorIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5.2 20V9.7a6.8 6.8 0 0 1 13.6 0V20" />
      <path d="M3.4 20h17.2" />
      <circle cx="15" cy="14.2" r="0.95" fill="currentColor" stroke="none" />
      <path d="M12 5.4v2.4M10.8 6.6h2.4" />
    </Svg>
  );
}

export function TicketIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4Z" />
      <path d="M14.6 7.6v1.1M14.6 11.35v1.3M14.6 15.3v1.1" />
    </Svg>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 8.8A1.8 1.8 0 0 1 5.8 7h2.1l1.2-1.8h5.8L16.1 7h2.1A1.8 1.8 0 0 1 20 8.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 17.2Z" />
      <circle cx="12" cy="12.8" r="3.1" />
    </Svg>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h8.5M17 7h3M4 17h2.5M11 17h9M4 12h2M10.5 12H20" />
      <circle cx="14.8" cy="7" r="2.1" />
      <circle cx="8.8" cy="17" r="2.1" />
      <circle cx="7.4" cy="12" r="2.1" />
    </Svg>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9.2 17.8V6.2L19 4.2v11.6" />
      <circle cx="6.6" cy="17.8" r="2.6" />
      <circle cx="16.4" cy="15.8" r="2.6" />
    </Svg>
  );
}

export function MusicOffIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9.2 9.5V6.2L19 4.2v8.2M9.2 13.2v4.6" />
      <circle cx="6.6" cy="17.8" r="2.6" />
      <path d="M16.4 13.2v2.6" />
      <path d="M4 4l16 16" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.2" />
    </Svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 2.6c.55 5 2.45 6.9 7.4 7.4-4.95.55-6.85 2.45-7.4 7.4-.55-4.95-2.45-6.85-7.4-7.4 4.95-.5 6.85-2.4 7.4-7.4Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M18.6 16.4c.15 1.35.65 1.85 2 2-1.35.15-1.85.65-2 2-.15-1.35-.65-1.85-2-2 1.35-.15 1.85-.65 2-2Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 2.9 14.75 8.7l6.35.9-4.6 4.45 1.1 6.3L12 17.32 6.4 20.35l1.1-6.3L2.9 9.6l6.35-.9Z"
        fill="currentColor"
        stroke="none"
      />
    </Svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 20.3S4 15.4 4 9.2A4.4 4.4 0 0 1 12 6.7a4.4 4.4 0 0 1 8 2.5c0 6.2-8 11.1-8 11.1Z" />
    </Svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M9.8 6.5C6.4 8 4.6 10.6 4.6 14.1c0 2.2 1.3 3.6 3.1 3.6 1.7 0 2.9-1.2 2.9-2.9 0-1.6-1.1-2.8-2.7-2.8-.2 0-.5 0-.7.1.4-1.4 1.4-2.4 3-3.3Zm8.8 0c-3.4 1.5-5.2 4.1-5.2 7.6 0 2.2 1.3 3.6 3.1 3.6 1.7 0 2.9-1.2 2.9-2.9 0-1.6-1.1-2.8-2.7-2.8-.2 0-.5 0-.7.1.4-1.4 1.4-2.4 3-3.3Z"
        fill="currentColor"
        stroke="none"
      />
    </Svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <circle cx="12" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m4.5 17 4.8-4.6 3.4 3.2 2.8-2.7 4 4" />
    </Svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 7h15M9.5 7V5.3A1.3 1.3 0 0 1 10.8 4h2.4a1.3 1.3 0 0 1 1.3 1.3V7M6.5 7l.8 11.6a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7M10 11v5M14 11v5" />
    </Svg>
  );
}

export function ReplayIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 11.5A7.7 7.7 0 1 1 6.8 17" />
      <path d="M4.5 6.5v5h5" />
    </Svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="9" width="16" height="11" rx="2" />
      <path d="M3 9h18M12 9v11" />
      <path d="M12 9C10.8 5.6 8 4.8 7 6.2c-.8 1.2.6 2.6 5 2.8Zm0 0c1.2-3.4 4-4.2 5-2.8.8 1.2-.6 2.6-5 2.8Z" />
    </Svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.2 16.5V11a5.8 5.8 0 0 1 11.6 0v5.5l1.5 1.8H4.7Z" />
      <path d="M10 20.2a2.2 2.2 0 0 0 4 0M12 5.2V3.5" />
    </Svg>
  );
}

export function NoteIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 4.8h9.5l3 3v11.4a1.3 1.3 0 0 1-1.3 1.3H6a1.3 1.3 0 0 1-1.3-1.3V6.1A1.3 1.3 0 0 1 6 4.8Z" />
      <path d="M15.3 4.9v3.2h3.1M8 11.5h7M8 15h5" />
    </Svg>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m14.8 5.2 4 4M5 19l1-4.2L16.8 4a1.4 1.4 0 0 1 2 0l1.3 1.3a1.4 1.4 0 0 1 0 2L9.2 18Z" />
      <path d="m5 19 4.1-.9" />
    </Svg>
  );
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 2" />
    </Svg>
  );
}
