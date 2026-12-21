import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";
import StarCursor from "./StarCursor";
import ChatWidget from "./ChatWidget";
import { LeadModalProvider } from "../../contexts/LeadModalContext";

const scrollToHash = (hash) => {
  let tries = 0;
  const attempt = () => {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) {
      target.scrollIntoView({ block: "start" });
    } else if (tries < 20) {
      tries += 1;
      setTimeout(attempt, 100);
    }
  };
  attempt();
};

export default function Layout() {
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    if (hash) {
      scrollToHash(hash);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <LeadModalProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className={`grow ${isHome ? "" : "pb-24 pt-[78px]"}`}>
          <Outlet />
        </main>
        <Footer />
        <FloatingContact />
        <ChatWidget />
        <StarCursor />
      </div>
    </LeadModalProvider>
  );
}
