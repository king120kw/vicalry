import type { SVGProps } from "react";

export const AppLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg width="60" height="60" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="75" cy="75" r="72.5" fill="white" stroke="url(#paint0_linear_1_2)" strokeWidth="5"/>
        <path d="M46.8333 46.25H53.4167L53.6667 49.5833H50.25V53.5H53.25V56.75H50.25V62.3333H53.6667V65.5833H46.8333V46.25Z" fill="black"/>
        <path d="M96.4948 56.75C96.4948 54.25 95.7448 52.25 94.2448 50.75C92.7448 49.25 90.6615 48.5 87.9948 48.5V65.5833H91.2448V51.75C92.0781 51.75 92.7448 52 93.2448 52.5C93.7448 53 94.0315 53.75 94.0315 54.75V65.5833H97.2815V52.25C97.2815 51 96.9948 50 96.4948 49Z" fill="black"/>
        <path d="M103.018 65.5833V46.25H106.268V65.5833H103.018Z" fill="black"/>
        <path d-original="M 75.8979 28.7 V 3.5 H 85.6979 C 89.0979 3.5 91.5979 4.3 93.1979 5.9 C 94.7979 7.5 95.5979 9.8 95.5979 12.8 C 95.5979 15.8 94.7979 18.1 93.1979 19.7 C 91.5979 21.3 89.0979 22.1 85.6979 22.1 H 79.7979 V 28.7 H 75.8979 Z M 85.1979 18.5 C 86.8979 18.5 88.0979 18 88.7979 17.1 C 89.3979 16.2 89.6979 14.8 89.6979 12.9 C 89.6979 11 89.3979 9.60001 88.7979 8.70001 C 88.0979 7.80001 86.8979 7.30001 85.1979 7.30001 H 79.7979 V 18.5 H 85.1979 Z" d="M128.58 65.5833V46.25H136.913C139.73 46.25 141.813 46.9167 143.163 48.25C144.513 49.5833 145.18 51.5 145.18 54C145.18 56.5 144.513 58.4167 143.163 59.75C141.813 61.0833 139.73 61.75 136.913 61.75H131.997V65.5833H128.58ZM136.58 58.75C137.997 58.75 138.997 58.3333 139.58 57.5C140.163 56.6667 140.455 55.5 140.455 54.0833C140.455 52.6667 140.163 51.5 139.58 50.5833C138.997 49.6667 137.997 49.25 136.58 49.25H131.997V58.75H136.58Z" fill="black" transform="translate(-50)"/>
        <text x="50" y="115" fontFamily="sans-serif" fontSize="40" textAnchor="middle" fill="black">vcla</text>
        <path d="M38 75C38 75 42.5 87 54.5 87C66.5 87 70 75 70 75" stroke="black" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M47 87L47 101" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <path d="M61 87L61 101" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <path d="M41 101L67 101" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="83" cy="57" r="5" fill="black"/>
        <path d="M83 62C83 62 76.5 73.5 76.5 81.5C76.5 89.5 83 101 83 101" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <path d="M96 101L83 89L96 78" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <path d="M110 52L110 101" stroke="black" strokeWidth="5" strokeLinecap="round"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="0" y1="0" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D0FF00"/>
            <stop offset="1" stopColor="#00B2FF"/>
            </linearGradient>
        </defs>
    </svg>
);


export const FemaleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 9C14.2091 9 16 7.20914 16 5C16 2.79086 14.2091 1 12 1C9.79086 1 8 2.79086 8 5C8 7.20914 9.79086 9 12 9Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 21V9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 15H18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const MaleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 4C14.2091 4 16 5.79086 16 8C16 10.2091 14.2091 12 12 12C9.79086 12 8 10.2091 8 8C8 5.79086 9.79086 4 12 4Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 12V20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const OtherGenderIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 10C14.2091 10 16 8.20914 16 6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6C8 8.20914 9.79086 10 12 10Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 22V10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 16H18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 12L-1 7"
      transform="rotate(90 12 12)"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
