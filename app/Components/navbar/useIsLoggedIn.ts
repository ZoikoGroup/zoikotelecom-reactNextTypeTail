"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { isLoggedIn } from "../../utils/auth";

/**
 * Whether a login token is stored. Re-checked on every route change (logging in
 * or out navigates), when another tab changes storage, and on the "authChanged"
 * event fired by social login. Starts as false so server and client render match.
 */
export function useIsLoggedIn() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const update = () => setLoggedIn(isLoggedIn());
    update();
    window.addEventListener("storage", update);
    window.addEventListener("authChanged", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("authChanged", update);
    };
  }, [pathname]);

  return loggedIn;
}
