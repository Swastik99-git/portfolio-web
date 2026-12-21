import { Github, Linkedin, Twitter } from "lucide-react";

const DevTo = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.83-.23.2-.16.3-.42.3-.77v-2.36c0-.35-.1-.6-.29-.77ZM22 4H2v16h20V4ZM8.56 13.07c0 .78-.24 1.35-.7 1.71-.46.37-1.09.55-1.89.55H4.5V8.66h1.52c.79 0 1.4.18 1.85.54.46.36.69.93.69 1.7v2.17Zm4.06-3.25H10.5v1.5h1.3v1.15h-1.3v1.5h2.12v1.16h-2.47c-.48 0-.81-.37-.82-.84V9.5c-.01-.47.37-.84.82-.84h2.47v1.16Zm4.14 4.5c-.52 1.2-1.44.96-1.86 0l-1.52-5.66h1.28l1.17 4.45 1.16-4.45h1.29l-1.52 5.66Z" />
  </svg>
);

const icons = { github: Github, linkedin: Linkedin, x: Twitter, devto: DevTo };

export const SocialIcon = ({ id, className = "w-5 h-5" }) => {
  const Icon = icons[id];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
};

export default SocialIcon;
