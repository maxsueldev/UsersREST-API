type CircleProps = {
  /** Tamanho em px ou qualquer valor CSS (ex: "40vmin"). Padrão: preenche o espaço disponível. */
  size?: number | string;
  color?: string;
  className?: string;
};

export function Circle({ size, color = "#50D5C6", className }: CircleProps) {
  const dimension = typeof size === "number" ? `${size}px` : size;

  return (
    <div
      aria-hidden="true"
      className={[
        "aspect-square shrink-0 rounded-full",
        !size ? "w-full max-w-full" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ backgroundColor: color, width: dimension }}
    />
  );
}
