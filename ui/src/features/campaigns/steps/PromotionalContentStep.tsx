import { useState } from "react";
import { useCampaignStore } from "../../../store/campaignStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import type { PromoContent, TextStylePreset } from "../../../types";

const TEXT_STYLES: { id: TextStylePreset; name: string }[] = [
  { id: "bold_banner", name: "Bold Banner" },
  { id: "subtle_badge", name: "Subtle Badge" },
  { id: "3d_text", name: "3D Text" },
  { id: "minimalist", name: "Minimalist" },
  { id: "neon_glow", name: "Neon Glow" },
  { id: "handwritten", name: "Handwritten" },
];

export default function PromotionalContentStep() {
  const { promotionalContent, setPromotionalContent } = useCampaignStore();
  const [enabled, setEnabled] = useState(promotionalContent?.enabled || false);
  const [discountType, setDiscountType] = useState(
    promotionalContent?.discountType || "percentage"
  );
  const [discountValue, setDiscountValue] = useState(
    promotionalContent?.discountValue || 0
  );
  const [ctaText, setCtaText] = useState(
    promotionalContent?.ctaText || "Shop Now"
  );
  const [textStyle, setTextStyle] = useState<TextStylePreset>(
    promotionalContent?.textStyle || "bold_banner"
  );

  const handleToggle = () => {
    const newEnabled = !enabled;
    setEnabled(newEnabled);
    if (newEnabled) {
      setPromotionalContent({
        enabled: true,
        discountType,
        discountValue,
        ctaText,
        textStyle,
      });
    } else {
      setPromotionalContent(null);
    }
  };

  const handleUpdate = () => {
    if (enabled) {
      setPromotionalContent({
        enabled: true,
        discountType: discountType as PromoContent["discountType"],
        discountValue,
        ctaText,
        textStyle,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Promotional Content</h2>
        <p className="text-gray-600">
          Add promotional overlays like discounts and CTAs (Optional)
        </p>
      </div>

      {/* Enable Toggle */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">
                Add Promotional Text to Images
              </h3>
              <p className="text-sm text-gray-600">
                Include discounts, CTAs, and special offers directly in your
                generated images
              </p>
            </div>
            <Button onClick={handleToggle}>
              {enabled ? "Disable" : "Enable"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {enabled && (
        <>
          {/* Discount Type */}
          <Card>
            <CardHeader>
              <CardTitle>Discount Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: "percentage", name: "% Off" },
                  { id: "fixed", name: "$ Off" },
                  { id: "bogo", name: "BOGO" },
                  { id: "limited_time", name: "Limited Time" },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setDiscountType(type.id)}
                    className={`p-4 text-center border rounded-lg transition-all ${
                      discountType === type.id
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {type.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Discount Value */}
          {(discountType === "percentage" || discountType === "fixed") && (
            <Card>
              <CardHeader>
                <CardTitle>Discount Value</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(Number(e.target.value))}
                  placeholder={
                    discountType === "percentage" ? "e.g., 25" : "e.g., 10"
                  }
                />
              </CardContent>
            </Card>
          )}

          {/* CTA Text */}
          <Card>
            <CardHeader>
              <CardTitle>Call-to-Action Text</CardTitle>
              <CardDescription>
                Text that will appear on your promotional overlay
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="e.g., Shop Now, Limited Time, Get Yours Today"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-sm text-gray-600">Suggestions:</span>
                {[
                  "Shop Now",
                  "Buy Now",
                  "Limited Time",
                  "Get Yours Today",
                  "Sale Ends Soon",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setCtaText(suggestion)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Text Style */}
          <Card>
            <CardHeader>
              <CardTitle>Text Style</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {TEXT_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setTextStyle(style.id)}
                    className={`p-4 text-center border rounded-lg transition-all ${
                      textStyle === style.id
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {style.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button size="lg" onClick={handleUpdate}>
              Save Promotional Content
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
