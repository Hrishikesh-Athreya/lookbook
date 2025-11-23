import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { BackgroundBeams } from "../components/ui/background-beams";
import {
  FloatingShapes,
  GridPattern,
} from "../components/ui/decorative-elements";
import { CAMPAIGN_TIERS } from "../types/campaignTiers";
import { useCampaignStore } from "../store/newCampaignStore";

export const TierSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [campaignName, setCampaignName] = useState("");
  const [showNameInput, setShowNameInput] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);
  const startNewCampaign = useCampaignStore((state) => state.startNewCampaign);

  const handleTierSelect = (tierId: string) => {
    setSelectedTierId(tierId);
    setShowNameInput(true);
  };

  const handleStartCampaign = () => {
    if (!campaignName.trim() || !selectedTierId) return;

    const selectedTier = CAMPAIGN_TIERS.find((t) => t.id === selectedTierId);
    if (!selectedTier) return;

    startNewCampaign(selectedTier, campaignName);

    // Always show model selection page but will auto-select model 6 (Jin Park)
    navigate("/campaign/model-selection");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-24 pb-12 relative overflow-hidden">
      <GridPattern className="opacity-50" />
      <FloatingShapes />
      <BackgroundBeams className="opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Start Your Campaign
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your marketing needs and bring your
            vision to life
          </p>
        </motion.div>

        {/* Campaign Name Input */}
        {showNameInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="max-w-md mx-auto mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Campaign Name</CardTitle>
                <CardDescription>
                  Give your campaign a memorable name
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g., Summer Collection 2024"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  autoFocus
                />
              </CardContent>
              <CardFooter>
                <Button
                  onClick={handleStartCampaign}
                  disabled={!campaignName.trim()}
                  className="w-full"
                  size="lg"
                >
                  Continue to Model Selection
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CAMPAIGN_TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`h-full cursor-pointer transition-all hover:shadow-lg ${
                  selectedTierId === tier.id
                    ? "ring-2 ring-primary shadow-lg"
                    : ""
                }`}
                onClick={() => handleTierSelect(tier.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {selectedTierId === tier.id && (
                        <Badge className="mb-2">Selected</Badge>
                      )}
                      <CardTitle className="text-2xl mb-2">
                        {tier.name}
                      </CardTitle>
                      <CardDescription>{tier.description}</CardDescription>
                    </div>
                    {selectedTierId === tier.id && (
                      <div className="ml-4">
                        <div className="bg-primary rounded-full p-1">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <div className="text-3xl font-bold">
                      ${tier.pricing.basePrice}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      starting from
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Deliverables */}
                  <div className="space-y-2">
                    {tier.deliverables.promotionalPosters > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>
                          {tier.deliverables.promotionalPosters} Promotional
                          Posters
                        </span>
                      </div>
                    )}
                    {tier.deliverables.productPosters > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>
                          {tier.deliverables.productPosters} Product Poster
                        </span>
                      </div>
                    )}
                    {tier.deliverables.websiteImages > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>
                          {tier.deliverables.websiteImages} Website Images
                        </span>
                      </div>
                    )}
                    {tier.deliverables.models > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span>
                          {tier.deliverables.models} Model
                          {tier.deliverables.models > 1 ? "s" : ""}
                        </span>
                      </div>
                    )}
                    {tier.deliverables.products > 0 &&
                      tier.id === "catalogue" && (
                        <div className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary" />
                          <span>
                            {tier.deliverables.products} Products ×{" "}
                            {tier.deliverables.imagesPerProduct} images
                          </span>
                        </div>
                      )}
                  </div>

                  {/* Features */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-sm mb-3">Includes:</h4>
                    <ul className="space-y-2">
                      {tier.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={selectedTierId === tier.id ? "default" : "outline"}
                    size="lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTierSelect(tier.id);
                    }}
                  >
                    {selectedTierId === tier.id ? "Selected" : "Select Package"}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-600 max-w-2xl mx-auto"
        >
          <p className="mb-4">
            All packages include AI-powered image generation using FLUX.2,
            commercial usage rights, and high-resolution exports.
          </p>
          <p className="text-sm">
            Final cost will be calculated based on selected models and
            additional options.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
