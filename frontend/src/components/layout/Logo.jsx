import logo from "../../assets/astra-logo.svg";
import logoDark from "../../assets/astra-logo-dark.svg";

export default function Logo({ className = "h-10", light = false }) {
  if (light) return <img src={logoDark} alt="ASTRA" className={`${className} w-auto`} />;

  return (
    <>
      <img src={logo} alt="ASTRA" className={`${className} w-auto dark:hidden`} />
      <img src={logoDark} alt="ASTRA" className={`${className} hidden w-auto dark:block`} />
    </>
  );
}
