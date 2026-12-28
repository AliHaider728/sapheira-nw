import type { Product, ProductGalleryItem } from '../types';

interface ProductVisualProps {
  item: Pick<Product, 'name'> & Partial<Pick<ProductGalleryItem, 'type' | 'src' | 'alt' | 'sheetPosition'>> & {
    image?: string;
    imageType?: 'image' | 'sheet';
  };
  className?: string;
}

export function ProductVisual({ item, className = '' }: ProductVisualProps) {
  const isSheet = item.type === 'sheet' || item.imageType === 'sheet';
  const src = item.src || item.image || '';
  const alt = item.alt || item.name;

  if (isSheet) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative h-full w-full overflow-hidden bg-[#00030e] ${className}`}
      >
        <div
          className="absolute inset-0 bg-no-repeat transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            backgroundImage: `url("${src}")`,
            backgroundSize: '200% 200%',
            backgroundPosition: item.sheetPosition || '100% 0%',
            WebkitMaskImage:
              'radial-gradient(closest-side, #000 72%, transparent 100%)',
            maskImage:
              'radial-gradient(closest-side, #000 72%, transparent 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#00030e] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </div>
  );
}
