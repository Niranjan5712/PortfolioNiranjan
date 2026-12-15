import type { ReactElement } from 'react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/sections/products/ProductCard'
import type { Product } from '@/types/profile'

interface ProductLineProps {
  products: Product[]
}

/**
 * A plain grid: every product is readable at a glance and the page scrolls normally.
 * (The earlier pinned film-strip held the page for about eight screens.)
 */
export function ProductLine({ products }: ProductLineProps): ReactElement {
  return (
    <section
      id="products"
      aria-label="Product line"
      className="relative pt-[clamp(80px,11vw,140px)] pb-[clamp(24px,3vw,40px)]"
    >
      <div className="mx-auto w-[min(1160px,100%-40px)]">
        <SectionHeading
          eyebrow="The product line"
          className="mb-9 max-w-[960px]"
          title={`${products.length} AI products, from idea to delivery.`}
          description="Each one started with a real problem and was carried through to delivery."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
