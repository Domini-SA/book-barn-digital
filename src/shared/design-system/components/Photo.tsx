import { cn } from '../cn';

/*
 * Foto de obra real, na moldura da folha: borda de 2 px e legenda em mono, como uma prancha de referência.
 * `eager` só no que aparece na primeira dobra; o resto carrega sob demanda.
 */
export function Photo({
  src,
  alt,
  width,
  height,
  caption,
  eager = false,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <figure className={cn('border-2 border-line bg-surface', className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchPriority: 'high' as const } : {})}
        className={cn('block h-auto w-full object-cover', imgClassName)}
      />
      {caption && (
        <figcaption className="border-t-2 border-line px-3 py-2 font-code text-mono font-medium text-ink uppercase">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
