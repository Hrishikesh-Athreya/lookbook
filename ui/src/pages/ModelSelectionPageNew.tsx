import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Star,
  Sparkles,
  Search,
  Filter,
  TrendingUp,
  Award,
  Users,
  Eye,
  ChevronDown,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/Card";
import { BackgroundBeams } from "../components/ui/background-beams";
import {
  FloatingShapes,
  DotPattern,
} from "../components/ui/decorative-elements";
import { ModelProfileModal } from "../components/ui/model-profile-modal";
import { useCampaignStore } from "../store/newCampaignStore";
import type { Model } from "../types/campaignTiers";

// Mock models data
const MOCK_MODELS: Model[] = [
  {
    id: "model-1",
    name: "Marcus Silva",
    photos: ["/assets/model_1.jpg"],
    attributes: {
      gender: "Male",
      ethnicity: "Mixed",
      ageRange: "25-35",
      height: "6'0\"",
      build: "Athletic",
    },
    verified: true,
    pricing: {
      tier: "premium",
      pricePerImage: 75,
    },
    totalGenerations: 1248,
    rating: 4.9,
  },
  {
    id: "model-2",
    name: "Jamal Thompson",
    photos: ["/assets/model_2.jpg"],
    attributes: {
      gender: "Male",
      ethnicity: "African American",
      ageRange: "30-40",
      height: "6'1\"",
      build: "Muscular",
    },
    verified: true,
    pricing: {
      tier: "premium",
      pricePerImage: 75,
    },
    totalGenerations: 892,
    rating: 4.8,
  },
  {
    id: "model-3",
    name: "Derek Morrison",
    photos: ["/assets/model_3.avif"],
    attributes: {
      gender: "Male",
      ethnicity: "Caucasian",
      ageRange: "30-40",
      height: "5'11\"",
      build: "Fit",
    },
    verified: true,
    pricing: {
      tier: "basic",
      pricePerImage: 50,
    },
    totalGenerations: 634,
    rating: 4.7,
  },
  {
    id: "model-4",
    name: "Ethan Parker",
    photos: ["/assets/model_4.jpg"],
    attributes: {
      gender: "Male",
      ethnicity: "African American",
      ageRange: "25-35",
      height: "6'2\"",
      build: "Athletic",
    },
    verified: true,
    pricing: {
      tier: "elite",
      pricePerImage: 100,
    },
    totalGenerations: 1567,
    rating: 5.0,
  },
  {
    id: "model-5",
    name: "Ryan Mitchell",
    photos: ["/assets/model_5.jpg"],
    attributes: {
      gender: "Male",
      ethnicity: "Caucasian",
      ageRange: "25-35",
      height: "5'10\"",
      build: "Average",
    },
    verified: true,
    pricing: {
      tier: "premium",
      pricePerImage: 75,
    },
    totalGenerations: 945,
    rating: 4.9,
  },
  {
    id: "model-6",
    name: "Jin Park",
    photos: [
      "/assets/model_6.webp",
      "/assets/model_6_shot_1.png",
      "/assets/model_6_shot_2.jpg",
      "/assets/model_6_shot_3.jpg",
    ],
    attributes: {
      gender: "Male",
      ethnicity: "Korean",
      ageRange: "25-35",
      height: "5'11\"",
      build: "Slim",
    },
    verified: true,
    pricing: {
      tier: "elite",
      pricePerImage: 120,
    },
    totalGenerations: 1567,
    rating: 4.9,
  },
];

export const ModelSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGender, setFilterGender] = useState<string>("all");
  const [filterTier, setFilterTier] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("rating");
  const [showFilters, setShowFilters] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedProfileModel, setSelectedProfileModel] =
    useState<Model | null>(null);

  const {
    currentCampaign,
    selectedTier,
    selectedModels,
    addModel,
    removeModel,
    updateCampaignStatus,
  } = useCampaignStore();

  // Auto-select model 6 (Jin Park) on mount if not already selected
  React.useEffect(() => {
    const model6 = MOCK_MODELS.find((m) => m.id === "model-6");
    if (model6 && selectedModels.length === 0) {
      addModel(model6);
    }
  }, []);

  if (!currentCampaign || !selectedTier) {
    navigate("/campaign/tier-selection");
    return null;
  }

  const maxModels = selectedTier.deliverables.models;
  const canSelectMore = selectedModels.length < maxModels;

  let filteredModels = MOCK_MODELS.filter((model) => {
    const matchesSearch =
      model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      model.attributes.ethnicity
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesGender =
      filterGender === "all" || model.attributes.gender === filterGender;
    const matchesTier =
      filterTier === "all" || model.pricing.tier === filterTier;
    return matchesSearch && matchesGender && matchesTier;
  });

  // Sort models
  filteredModels = [...filteredModels].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "popular":
        return b.totalGenerations - a.totalGenerations;
      case "price-low":
        return a.pricing.pricePerImage - b.pricing.pricePerImage;
      case "price-high":
        return b.pricing.pricePerImage - a.pricing.pricePerImage;
      default:
        return 0;
    }
  });

  const handleModelToggle = (model: Model) => {
    const isSelected = selectedModels.some((m) => m.id === model.id);
    if (isSelected) {
      removeModel(model.id);
    } else if (canSelectMore) {
      addModel(model);
    }
  };

  const openProfile = (model: Model, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProfileModel(model);
    setProfileModalOpen(true);
  };

  const closeProfile = () => {
    setProfileModalOpen(false);
    setSelectedProfileModel(null);
  };

  const handleContinue = () => {
    if (selectedModels.length === 0) return;
    updateCampaignStatus("product_upload");
    navigate("/campaign/product-upload");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4 relative overflow-hidden">
      <DotPattern className="opacity-50" />
      <FloatingShapes />
      <BackgroundBeams className="opacity-30" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/campaign/tier-selection")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tier Selection
          </Button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-8 h-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold font-playfair">
                  Select Your Models
                </h1>
              </div>
              <p className="text-muted-foreground flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="font-normal">
                  {currentCampaign.name}
                </Badge>
                <span>•</span>
                <span>{selectedTier.name}</span>
              </p>
            </div>
            <Card className="bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    Models Selected
                  </div>
                  <div className="text-3xl font-bold text-primary">
                    {selectedModels.length} / {maxModels}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{MOCK_MODELS.length}</div>
                  <div className="text-xs text-muted-foreground">Available</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {MOCK_MODELS.filter((m) => m.verified).length}
                  </div>
                  <div className="text-xs text-muted-foreground">Verified</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">4.8</div>
                  <div className="text-xs text-muted-foreground">
                    Avg Rating
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Eye className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {MOCK_MODELS.reduce(
                      (sum, m) => sum + m.totalGenerations,
                      0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Total Shoots
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name or ethnicity..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Filters Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="md:w-auto"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                <ChevronDown
                  className={`w-4 h-4 ml-2 transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </div>

            {/* Filter Options */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t">
                    {/* Gender Filter */}
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        Gender
                      </label>
                      <select
                        value={filterGender}
                        onChange={(e) => setFilterGender(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="all">All</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    {/* Tier Filter */}
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        Tier
                      </label>
                      <select
                        value={filterTier}
                        onChange={(e) => setFilterTier(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="all">All Tiers</option>
                        <option value="basic">Basic</option>
                        <option value="premium">Premium</option>
                        <option value="elite">Elite</option>
                      </select>
                    </div>

                    {/* Sort By */}
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        Sort By
                      </label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="rating">Highest Rated</option>
                        <option value="popular">Most Popular</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Selected Models Preview */}
        {selectedModels.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="border-primary/50 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <Badge className="flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {selectedModels.length} Selected
                    </Badge>
                    <div className="flex -space-x-2">
                      {selectedModels.map((model) => (
                        <img
                          key={model.id}
                          src={model.photos[0]}
                          alt={model.name}
                          className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {selectedModels.map((m) => m.name).join(", ")}
                    </div>
                  </div>
                  <Button onClick={handleContinue} size="lg">
                    Continue to Products
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Results Count */}
        <div className="mb-4 text-sm text-muted-foreground">
          Showing {filteredModels.length} model
          {filteredModels.length !== 1 ? "s" : ""}
        </div>

        {/* Model Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredModels.map((model, index) => {
            const isSelected = selectedModels.some((m) => m.id === model.id);

            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  className={`group cursor-pointer transition-all h-full relative overflow-hidden ${
                    isSelected
                      ? "ring-2 ring-primary shadow-2xl scale-[1.02]"
                      : "hover:shadow-xl hover:scale-[1.01]"
                  }`}
                  onClick={() => handleModelToggle(model)}
                >
                  {/* Selection Overlay */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-primary/10 z-10 pointer-events-none" />
                  )}

                  <CardHeader className="p-0 relative">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={model.photos[0]}
                        alt={model.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Selection Checkmark */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 bg-primary rounded-full p-2 shadow-lg z-20"
                        >
                          <Check className="w-5 h-5 text-white" />
                        </motion.div>
                      )}

                      {/* Verified Badge */}
                      {model.verified && (
                        <Badge className="absolute top-4 left-4 z-20 bg-white text-primary">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}

                      {/* Tier Badge */}
                      <Badge
                        className={`absolute bottom-4 left-4 z-20 ${
                          model.pricing.tier === "elite"
                            ? "bg-purple-500"
                            : model.pricing.tier === "premium"
                            ? "bg-blue-500"
                            : "bg-slate-500"
                        }`}
                      >
                        {model.pricing.tier}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 space-y-3">
                    {/* Name and Rating */}
                    <div>
                      <CardTitle className="text-xl mb-1 flex items-center justify-between">
                        {model.name}
                        <div className="flex items-center gap-1 text-sm font-normal">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{model.rating}</span>
                        </div>
                      </CardTitle>
                      <CardDescription className="text-xs flex items-center gap-2">
                        <Eye className="w-3 h-3" />
                        {model.totalGenerations.toLocaleString()} shoots
                        completed
                      </CardDescription>
                    </div>

                    {/* Attributes Grid */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs border rounded-lg p-3 bg-muted/30">
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground">Gender:</span>
                        <span className="font-semibold">
                          {model.attributes.gender}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground">Age:</span>
                        <span className="font-semibold">
                          {model.attributes.ageRange}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground">Height:</span>
                        <span className="font-semibold">
                          {model.attributes.height}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground">Build:</span>
                        <span className="font-semibold">
                          {model.attributes.build}
                        </span>
                      </div>
                    </div>

                    {/* Ethnicity Tag */}
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {model.attributes.ethnicity}
                      </Badge>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          ${model.pricing.pricePerImage}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          per image
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="relative z-20"
                          onClick={(e) => openProfile(model, e)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          disabled={!isSelected && !canSelectMore}
                          className="relative z-20"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleModelToggle(model);
                          }}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-4 h-4 mr-1" />
                              Selected
                            </>
                          ) : canSelectMore ? (
                            "Select"
                          ) : (
                            "Limit Reached"
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Continue Button */}
        {selectedModels.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 right-8"
          >
            <Button size="lg" onClick={handleContinue} className="shadow-2xl">
              Continue to Product Upload
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        )}
      </div>

      {/* Model Profile Modal */}
      {selectedProfileModel && (
        <ModelProfileModal
          model={selectedProfileModel}
          isOpen={profileModalOpen}
          onClose={closeProfile}
          isSelected={selectedModels.some(
            (m) => m.id === selectedProfileModel.id
          )}
          onToggleSelect={() => {
            handleModelToggle(selectedProfileModel);
          }}
        />
      )}
    </div>
  );
};
