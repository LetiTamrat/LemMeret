import { useEffect, useState } from "react";

export type Route =
  | { name: "test" }
  | { name: "advice" }
  | { name: "record"; id: string }
  | { name: "records" }
  | { name: "dash" }
  | { name: "set" }
  | { name: "about" };

export function parseHash(hash: string): Route {
  const h = hash.replace(/^#\/?/, "");
  if (h.startsWith("record/")) return { name: "record", id: decodeURIComponent(h.slice(7)) };
  switch (h) {
    case "advice":
    case "records":
    case "dash":
    case "set":
    case "about":
      return { name: h };
    default:
      return { name: "test" };
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(location.hash));
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const go = (hash: string) => {
  location.hash = hash;
};
