import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles, FileText, Tag } from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { BackgroundBeams } from "../components/ui/background-beams";
import {
  FloatingShapes,
  GridPattern,
} from "../components/ui/decorative-elements";
import { useCampaignStore } from "../store/newCampaignStore";
import type { PromotionalPoster } from "../types/campaignTiers";

export const PosterDesignPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentCampaign,
    selectedTier,
    promotionalPosters,
    updatePromotionalPoster,
    updateCampaignStatus,
  } = useCampaignStore();

  const [posters, setPosters] = useState<PromotionalPoster[]>(
    Array.from(
      { length: 2 },
      (_, i) =>
        promotionalPosters[i] || {
          id: `poster-${i + 1}`,
          message: "",
          description: "",
          assets: [],
        }
    )
  );

  // --- Hacky, render-only local state for two extra ads ---
  const [ads, setAds] = useState<{ id: string; description: string }[]>([
    { id: "ad-1", description: "" },
    { id: "ad-2", description: "" },
  ]);

  const handleAdChange = (index: number, value: string) => {
    const updated = [...ads];
    updated[index] = { ...updated[index], description: value };
    setAds(updated);
  };
  // --------------------------------------------------------

  if (!currentCampaign || !selectedTier || selectedTier.id !== "promotional") {
    navigate("/campaign/tier-selection");
    return null;
  }

  const handlePosterChange = (
    index: number,
    field: keyof PromotionalPoster,
    value: string
  ) => {
    const updatedPosters = [...posters];
    updatedPosters[index] = {
      ...updatedPosters[index],
      [field]: value,
    };
    setPosters(updatedPosters);
  };

  const handleContinue = () => {
    // Save only the original two promotional posters (ads are render-only)
    posters.forEach((poster, index) => {
      updatePromotionalPoster(index, poster);
    });
    updateCampaignStatus("generating");
    navigate("/campaign/generating");
  };

  const isFormValid = posters.every((p) => p.message && p.description);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8 px-4 relative overflow-hidden">
      <GridPattern className="opacity-40" />
      <FloatingShapes />
      <BackgroundBeams className="opacity-30" />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/campaign/product-upload")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-8 h-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold font-playfair">
                  Promotional Poster Details
                </h1>
              </div>
              <p className="text-muted-foreground">
                Provide messaging and descriptions for your 2 promotional
                posters
              </p>
            </div>
          </div>
        </div>

        {/* Poster Forms (2) */}
        <div className="space-y-6">
          {posters.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="default" className="text-lg px-3 py-1">
                        {index + 1}
                      </Badge>
                      <div>
                        <CardTitle>Promotional Poster {index + 1}</CardTitle>
                        <CardDescription>
                          Define the message and visual style
                        </CardDescription>
                      </div>
                    </div>
                    {poster.message && poster.description && (
                      <Badge variant="default" className="bg-green-600">
                        ✓ Complete
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Message Input */}
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-purple-600" />
                      Promotional Message *
                    </label>
                    <textarea
                      value={poster.message}
                      onChange={(e) =>
                        handlePosterChange(index, "message", e.target.value)
                      }
                      placeholder="e.g., SUMMER SALE - 50% OFF ALL ITEMS"
                      rows={2}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Main text that will appear on your promotional poster
                    </p>
                  </div>

                  {/* Description Input */}
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-600" />
                      Visual Description *
                    </label>
                    <textarea
                      value={poster.description}
                      onChange={(e) =>
                        handlePosterChange(index, "description", e.target.value)
                      }
                      placeholder="e.g., Model in casual summer outfit, bright and energetic vibe, beach background with palm trees, vibrant colors, professional photography style"
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Describe the scene, mood, background, and overall visual
                      style you want
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* --- Extra Render-Only Elements: Advertisement 1 & 2 (no message field) --- */}
        <div className="space-y-6 mt-8">
          {ads.map((ad, index) => (
            <motion.div
              key={ad.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="default" className="text-lg px-3 py-1">
                        {index + 3}
                      </Badge>
                      <div>
                        <CardTitle>Advertisement {index + 1}</CardTitle>
                        <CardDescription>
                          Visual description only (no promotional message)
                        </CardDescription>
                      </div>
                    </div>
                    {ads[index].description && (
                      <Badge variant="default" className="bg-green-600">
                        ✓ Complete
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* NO Promotional Message field here on purpose */}
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-600" />
                      Visual Description *
                    </label>
                    <textarea
                      value={ads[index].description}
                      onChange={(e) => handleAdChange(index, e.target.value)}
                      placeholder="e.g., Lifestyle shot, cozy indoor scene, warm lighting, product subtly featured"
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Describe the scene, mood, background, and overall visual
                      style you want for this advertisement
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        {/* ------------------------------------------------------------------------ */}

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <Button
            size="lg"
            onClick={handleContinue}
            disabled={!isFormValid}
            className="w-full"
          >
            Generate Campaign
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          {!isFormValid && (
            <p className="text-sm text-center text-red-600 mt-2">
              Please fill out all poster details before continuing
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};
