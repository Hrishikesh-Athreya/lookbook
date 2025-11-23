import { useState, useEffect } from "react";
import { Search, Filter, Star, Check } from "lucide-react";
import { useCampaignStore } from "../../../store/campaignStore";
import { Card, CardContent } from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import type { Model } from "../../../types";

// Mock model data for demonstration
const MOCK_MODELS: Model[] = [
  {
    id: "1",
    name: "Emma Johnson",
    email: "emma@example.com",
    verified: true,
    consentDate: new Date("2024-01-01"),
    attributes: {
      age: 25,
      gender: "Female",
      ethnicity: "Caucasian",
      hairColor: "Blonde",
      eyeColor: "Blue",
      height: "5'9\"",
      style: ["Fashion", "Lifestyle"],
    },
    pricingTier: "premium",
    totalGenerations: 1250,
    averageRating: 4.8,
    portfolioImages: [],
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael@example.com",
    verified: true,
    consentDate: new Date("2024-01-15"),
    attributes: {
      age: 28,
      gender: "Male",
      ethnicity: "Asian",
      hairColor: "Black",
      eyeColor: "Brown",
      height: "6'0\"",
      style: ["Athletic", "Casual"],
    },
    pricingTier: "elite",
    totalGenerations: 2100,
    averageRating: 4.9,
    portfolioImages: [],
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "3",
    name: "Sofia Rodriguez",
    email: "sofia@example.com",
    verified: true,
    consentDate: new Date("2024-02-01"),
    attributes: {
      age: 23,
      gender: "Female",
      ethnicity: "Hispanic",
      hairColor: "Brown",
      eyeColor: "Brown",
      height: "5'7\"",
      style: ["Fashion", "Beauty"],
    },
    pricingTier: "basic",
    totalGenerations: 680,
    averageRating: 4.7,
    portfolioImages: [],
    createdAt: new Date("2024-02-01"),
  },
];

export default function ModelSelectionStep() {
  const { selectedModels, addModel, removeModel } = useCampaignStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredModels, setFilteredModels] = useState(MOCK_MODELS);

  useEffect(() => {
    const filtered = MOCK_MODELS.filter(
      (model) =>
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.attributes.style?.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );
    setFilteredModels(filtered);
  }, [searchQuery]);

  const isSelected = (modelId: string) =>
    selectedModels.some((m) => m.id === modelId);

  const toggleModel = (model: Model) => {
    if (isSelected(model.id)) {
      removeModel(model.id);
    } else {
      if (selectedModels.length < 5) {
        addModel(model);
      }
    }
  };

  const getPricingBadge = (tier: string) => {
    const colors = {
      basic: "bg-gray-100 text-gray-800",
      premium: "bg-blue-100 text-blue-800",
      elite: "bg-purple-100 text-purple-800",
    };
    return colors[tier as keyof typeof colors] || colors.basic;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Model Selection</h2>
        <p className="text-gray-600">
          Choose 2-5 AI models for your campaign. All models are verified and
          consent-based.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search models by name, style, or attributes..."
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Selected Models Summary */}
      {selectedModels.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-blue-900">
                  {selectedModels.length} model
                  {selectedModels.length > 1 ? "s" : ""} selected
                </p>
                <p className="text-sm text-blue-700">
                  {selectedModels.map((m) => m.name).join(", ")}
                </p>
              </div>
              <Check className="w-6 h-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => {
          const selected = isSelected(model.id);
          return (
            <Card
              key={model.id}
              className={`cursor-pointer transition-all ${
                selected
                  ? "ring-2 ring-blue-600 border-blue-600"
                  : "hover:shadow-lg"
              }`}
              onClick={() => toggleModel(model)}
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                {model.verified && (
                  <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Check className="w-3 h-3 mr-1" />
                    Verified
                  </div>
                )}
                {selected && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white p-2 rounded-full">
                    <Check className="w-5 h-5" />
                  </div>
                )}
                <div className="text-6xl">👤</div>
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{model.name}</h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {model.averageRating}
                      <span className="mx-1">•</span>
                      {model.totalGenerations} uses
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getPricingBadge(
                      model.pricingTier
                    )}`}
                  >
                    {model.pricingTier}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {model.attributes.style?.slice(0, 2).map((style) => (
                    <span
                      key={style}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {style}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  {model.attributes.gender} • {model.attributes.ethnicity}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedModels.length >= 5 && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <p className="text-sm text-yellow-900">
              Maximum of 5 models reached. Deselect a model to choose another.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
