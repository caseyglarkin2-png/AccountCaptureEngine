type BrandWordmarkProps = {
  className?: string;
  priority?: boolean;
};

export function BrandWordmark({ className, priority }: BrandWordmarkProps) {
  return (
    <img
      alt="DWTB?! Studios"
      className={className}
      fetchPriority={priority ? "high" : undefined}
      height="320"
      src="/brand/dwtb-wordmark-studios-light.svg"
      width="1360"
    />
  );
}