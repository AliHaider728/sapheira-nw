interface SparkleIconProps {
  className?: string;
}

export function SparkleIcon({ className }: SparkleIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1l3 5-3 5-3-5zM12 13l3 5-3 5-3-5zM1 12l5-3 5 3-5 3zM13 12l5-3 5 3-5 3z" />
    </svg>
  );
}
