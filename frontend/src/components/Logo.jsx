import logo from "../assets/astra-logo.svg";

export default function Logo({ className = "h-10", light = false }) {
  const image = <img src={logo} alt="ASTRA" className={`${className} w-auto`} />;
  if (light) return image;

  return <span className="inline-flex dark:rounded-xl dark:bg-white dark:px-2.5 dark:py-1 dark:shadow-[0_4px_14px_rgba(0,0,0,0.25)]">{image}</span>;
}
