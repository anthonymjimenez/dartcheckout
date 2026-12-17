import { useEffect, useState } from "react";

export const PHONE = "(max-width: 759px)";

export const useMediaQuery = (query) => {
  const read = () => window.matchMedia?.(query).matches ?? false;
  const [matches, setMatches] = useState(read);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
};
