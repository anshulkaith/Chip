'use client';

import { useState } from 'react';

export default function PreOrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePreOrder = () => {
    setIsSubmitting(true);
    // Open Shopify product page in new tab
    window.open('https://ybezd4-f0.myshopify.com/products/chip', '_blank');
    setTimeout(() => setIsSubmitting(false), 1000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass p-12 rounded-2xl mb-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold chip-text mb-4">Chip - Premium NFC Focus Tool</h3>
          <div className="text-5xl font-bold chip-text mb-8">₹699</div>
        </div>
        
        <div className="space-y-4 text-sm text-[#D3D3D3] mb-8">
          <div className="text-center">
            Premium NFC poker chip with your custom design
          </div>
          <div className="text-center">
            Free shipping across India
          </div>
          <div className="text-center">
            Early access to the Chip app
          </div>
          <div className="text-center">
            Expected delivery: Q1 2026
          </div>
          <div className="text-center">
            Secure payment via Shopify
          </div>
        </div>

        {/* Interactive Pre-order Button */}
        <button
          onClick={handlePreOrder}
          disabled={isSubmitting}
          className="w-full chip-button text-xl py-6 disabled:opacity-50 hover:bg-[#34543a] transition-colors duration-200"
        >
          {isSubmitting ? 'Redirecting to Checkout...' : 'Pre-order for ₹699'}
        </button>
        
        <p className="text-xs text-[#A9A9A9] text-center mt-6">
          Secure checkout powered by Shopify
        </p>
      </div>

      <div className="glass text-center p-8 rounded-2xl">
        <h4 className="text-lg font-semibold chip-text mb-6">Why Pre-order?</h4>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-[#D3D3D3]">
          <div>
            <strong>Early Access:</strong> Be among the first to experience Chip
          </div>
          <div>
            <strong>Limited Quantity:</strong> Only 1000 units in first batch
          </div>
          <div>
            <strong>Free Shipping:</strong> No additional costs
          </div>
          <div>
            <strong>Secure Payment:</strong> Protected by Shopify
          </div>
        </div>
      </div>
    </div>
  );
} 