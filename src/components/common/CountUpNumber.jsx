import { useCountUpOnView } from "../../hooks/useCountUpOnView";

export default function CountUpNumber({
  end,
  format = "standard",
  suffix = "",
  durationMs = 1100,
  className = "",
}) {
  const { ref, formatted } = useCountUpOnView(end, {
    format,
    suffix,
    durationMs,
  });

  return (
    <span ref={ref} className={className}>
      {formatted}
    </span>
  );
}
