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
  { id: 'all', label: 'Semua Produk' },
  { id: 'harian', label: 'Harian (1-Day)' },
  { id: 'bulanan', label: 'Bulanan (30 Hari)' },
  { id: 'warna', label: 'Warna Natural' },
  { id: 'cairan', label: 'Cairan Perawatan' },
];

export default function SoftlensCatalog({ products }: SoftlensCatalogProps) {
  const [activeTab, setActiveTab] = useState<FilterCategory>('all');

  const filtered = useMemo(() => {
    if (activeTab === 'all') return products;
    return products.filter((item) => item.category === activeTab);
  }, [products, activeTab]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter kategori softlens dan perawatan"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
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
              className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 py-2 text-xs font-medium transition-colors ${
                isSelected
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const waUrl = buildContactLensOrderUrl(item);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border-subtle bg-pure shadow-[0_4px_18px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
                  {item.badge && (
                    <span className="absolute top-3 left-3 z-10 rounded-full bg-pure/95 px-3 py-1 text-[10px] font-semibold text-primary shadow-2xs">
                      {item.badge}
                    </span>
                  )}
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

                <div className="space-y-3 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                      {item.brand}
                    </p>
                    <span className="rounded-md bg-slate-tint px-2.5 py-0.5 text-[10.5px] font-medium text-slate-ink">
                      {item.durationLabel}
                    </span>
                  </div>

                  <h3 className="text-[16px] font-semibold text-primary">{item.name}</h3>

                  <p className="price-tabular text-xl font-semibold text-primary">
                    {formatRupiah(item.price)}
                    <span className="ml-1.5 text-xs font-normal text-secondary">
                      / {item.packContent}
                    </span>
                  </p>

                  <p className="text-xs leading-relaxed text-secondary">{item.summary}</p>

                  <dl className="space-y-1.5 border-y border-border-subtle py-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-secondary">Kadar Air / Bahan</dt>
                      <dd className="font-medium text-primary">{item.waterContent}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-secondary">Pilihan Ukuran</dt>
                      <dd className="price-tabular font-medium text-primary">{item.powerRange}</dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-xs text-primary">
                    {item.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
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
