import React, { useEffect } from 'react';
import { X, ArrowRight, Play } from 'lucide-react';
import { ProductItem, VideoReelItem } from '@/types';
import './Modal.css';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onEnquire: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onEnquire,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="modal-product-grid">
          <div className="modal-product-media">
            <img src={product.image} alt={product.name} className="modal-product-img" />
          </div>
          <div className="modal-product-body">
            <span className="modal-tag">{product.tag.toUpperCase()}</span>
            <h3 id="product-modal-title" className="modal-title">
              {product.name}
            </h3>
            <p className="modal-desc">{product.description}</p>
            {product.packWeight && (
              <p className="modal-meta">Standard pack: {product.packWeight} · 100% Vegetarian</p>
            )}
            <button
              type="button"
              className="btn-coral"
              onClick={() => {
                onEnquire(product.name);
                onClose();
              }}
            >
              <span>Enquire about this product</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReelModalProps {
  reel: VideoReelItem | null;
  onClose: () => void;
}

export const ReelModal: React.FC<ReelModalProps> = ({ reel, onClose }) => {
  useEffect(() => {
    if (!reel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      onClick={onClose}
    >
      <div className="modal-card modal-reel-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close video preview"
          onClick={onClose}
        >
          <X size={18} />
        </button>
        <div className="modal-reel-stage">
          <div className="modal-reel-play">
            <Play size={22} fill="#1f1c19" color="#1f1c19" />
          </div>
          <p className="modal-reel-note">Story preview</p>
        </div>
        <h3 id="reel-modal-title" className="modal-title">
          {reel.title}
        </h3>
        <p className="modal-desc">{reel.caption}</p>
      </div>
    </div>
  );
};
