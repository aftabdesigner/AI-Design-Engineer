import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { name: 'arrow-right' | 'arrow-up-right' | 'sun' | 'moon' };

const paths: Record<IconProps['name'], React.ReactNode> = {
  'arrow-right': <path d="M4 10h12m-5-5 5 5-5 5" />,
  'arrow-up-right': <path d="M6 14 14 6m-7 0h7v7" />,
  sun: (
    <>
      <circle cx="10" cy="10" r="3.25" />
      <path d="M10 2.5v1.5m0 12v1.5M2.5 10H4m12 0h1.5M4.7 4.7l1 1m8.6 8.6 1 1m0-10.6-1 1m-8.6 8.6-1 1" />
    </>
  ),
  moon: <path d="M15.5 12.2A6 6 0 0 1 7.8 4.5a6 6 0 1 0 7.7 7.7Z" />,
};

/** 20px stroke icons. Decorative by default; pass aria-label to make one meaningful. */
export function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : true}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
