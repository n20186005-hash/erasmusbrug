export default function ScenicPhoto({ src, alt, priority = false }: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} fetchPriority={priority ? 'high' : undefined} className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
    </div>
  );
}
