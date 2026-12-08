import React, { useMemo, useState } from 'react';
import { COLLECTION_PRODUCTS, PRODUCT_CATEGORIES } from '@/data/siteData';
import { ProductCategory, ProductItem } from '@/types';
import './CollectionSection.css';

interface CollectionSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return COLLECTION_PRODUCTS;
    }
    return COLLECTION_PRODUCTS.filter((item) => item.tag === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="collection-section">
      <div className="container">
        <div className="collection-header">
          <div className="collection-heading-wrap">
            <p className="eyebrow">OUR COLLECTION</p>
            <h2 className="collection-title">
              Made for every
              <br />
              kind of craving.
            </h2>
          </div>
          <p className="collection-intro">
            From everyday moong and urad classics to punchy garlic and chatpata
            flavours, there is a Saboo favourite for every table.
          </p>
        </div>

        <div className="collection-filters" role="tablist" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="collection-grid">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="product-card"
              onClick={() => onSelectProduct(product)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProduct(product);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${product.name}`}
            >
              <div className="product-card-media">
                <span className="product-tag-pill">{product.tag.toUpperCase()}</span>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-card-img"
                  loading="lazy"
                />
              </div>
              <h3 className="product-card-title">{product.name}</h3>
              <p className="product-card-desc">{product.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
