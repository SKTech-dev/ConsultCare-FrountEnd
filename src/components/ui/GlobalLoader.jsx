import { Loader2 } from "lucide-react";
import { useSelector } from "react-redux";

export default function GlobalLoader({ message = "Loading...", className = "", label }) {
  const colors = useSelector((state) => state.theme.colors);
  return <div role="status" aria-label={label} aria-live="polite" aria-busy="true"
    className={"cc-loader cc-loader-full" + (className ? " " + className : "")}
    style={{ color: colors.primary, backgroundColor: colors.overlay }}>
    <Loader2 size={32} strokeWidth={2.5} className="animate-spin motion-reduce:animate-none shrink-0" aria-hidden="true" />
    {message && <span style={{ color: colors.textPrimary }}>{message}</span>}
  </div>;
}
