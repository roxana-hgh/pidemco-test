/** Pulsing placeholder block. Size and shape come from `className`. */
function Skeleton({ className = "" }: { className?: string }) {
  return <span className={`block animate-pulse rounded bg-gray-100 ${className}`} />;
}

export default Skeleton;
