import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import { buildContactLensOrderUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import type { ContactLensCategory, ContactLensProduct } from '../../types/optical';

interface SoftlensCatalogProps {
  products: ContactLensProduct[];
}

type FilterCategory = 'all' | ContactLensCategory;

const TABS: readonly { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'harian', label: 'Harian' },
  { id: 'bulanan', label: 'Bulanan' },
  { id: 'warna', label: 'Warna' },
  { id: 'cairan', label: 'Cairan' },
];

export default function SoftlensCatalog({ products }: SoftlensCatalogProps) {
  const [activeTab, setActiveTab] = useState<FilterCategory>('all');

  const filtered = useMemo(() => {
    if (activeTab === 'all') return products;
    return products.filter((item) => item.category === activeTab);
  }, [products, activeTab]);

  return (
    <div>
      {/* 5-Col Equal-Width Underline Tabs (Zero Mid-Word Clipping on 360px Android!) */}
      <div
        role="tablist"
        aria-label="Filter kategori softlens dan perawatan"
        className="grid w-full grid-cols-5 border-b border-border-subtle md:flex md:w-auto md:gap-7"
      >
        {TABS.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] cursor-pointer px-1 py-2 text-[12px] transition-colors sm:text-[13px] ${
                isSelected
                  ? 'border-b-2 border-primary font-semibold text-primary'
                  : 'border-b-2 border-transparent font-normal text-muted hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Pure Clean Architectural Product Grid (Zero Photo Badges!) */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const waUrl = buildContactLensOrderUrl(item);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-border-subtle bg-pure"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={item.image}
                    alt={`${item.brand} ${item.name}`}
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-2.5 p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="eyebrow-label">{item.brand}</p>
                    <span className="text-[11px] font-medium text-secondary">
                      {item.durationLabel}
                    </span>
                  </div>

                  <h3 className="text-[15px] font-medium text-primary sm:text-[16px]">
                    {item.name}
                  </h3>

                  <p className="price-tabular text-lg font-semibold text-primary">
                    {formatRupiah(item.price)}
                    <span className="ml-1.5 text-xs font-normal text-secondary">
                      / {item.packContent}
                    </span>
                  </p>

                  <p className="text-xs leading-relaxed text-secondary">{item.summary}</p>

                  <dl className="space-y-1.5 border-y border-border-subtle py-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-secondary">Kadar Air / Bahan</dt>
                      <dd className="text-right font-medium text-primary">{item.waterContent}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-secondary">Pilihan Ukuran</dt>
                      <dd className="price-tabular text-right font-medium text-primary">
                        {item.powerRange}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('softlens_wa_inquiry', { product_id: item.id })}
                  className="ow-btn-pill w-full !min-h-[44px] !px-4 !text-xs"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Cek Stok Ukuran via WA</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
