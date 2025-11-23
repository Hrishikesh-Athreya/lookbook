import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Download,
  ArrowLeft,
  Check,
  RefreshCw,
  X,
  Zap,
  Clock,
  TrendingUp,
  Users,
  Image as ImageIcon,
  Package,
  Wand2,
  Star,
  Palette,
  Eye,
  Share2,
  AlertCircle,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { useCampaignStore } from "../store/newCampaignStore";
import { BackgroundBeams } from "../components/ui/background-beams";
import {
  FloatingShapes,
  DotPattern,
  SparkleEffect,
} from "../components/ui/decorative-elements";
import { apiService, type PromptItem } from "../services/apiService";

export const GeneratingPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentCampaign,
    selectedTier,
    selectedModels,
    uploadedProducts,
    promotionalPosters,
    updateCampaignStatus,
    saveCampaign,
  } = useCampaignStore();

  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("Initializing...");
  const [isComplete, setIsComplete] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Regeneration modal state
  const [regenerateModalOpen, setRegenerateModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [regeneratePrompt, setRegeneratePrompt] = useState("");
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [regenerateSuccess, setRegenerateSuccess] = useState(false);

  // Image expansion modal state
  const [expandedImageIndex, setExpandedImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!currentCampaign || !selectedTier) {
      navigate("/campaign/tier-selection");
      return;
    }

    generateCampaignImages();
  }, [currentCampaign, selectedTier, navigate]);

  const generateCampaignImages = async () => {
    try {
      setCurrentStep("Preparing prompts...");
      setProgress(10);

      // Build prompts based on tier and campaign data
      const prompts: PromptItem[] = [];

      // Get the first model's ID (or default)
      const modelId = selectedModels[0]?.id || "fal-ai/alpha-image-232/edit-image";

      // For promotional tier - add promotional posters
      if (selectedTier.id === "promotional") {
        promotionalPosters.forEach((poster, index) => {
          if (poster.description) {
            prompts.push({
              type: "promotion",
              model_id: modelId,
              prompt: poster.description, // Use the visual description as the prompt
              product_image_url: uploadedProducts[0]?.imageUrl,
              promotional_text: poster.message || undefined, // Include the promotional message if provided
            });
          }
        });
      }

      // Add product-based ads for other tiers or additional images
      if (selectedTier.id !== "promotional" || prompts.length === 0) {
        uploadedProducts.forEach((product) => {
          const imagesPerProduct = selectedTier.deliverables.imagesPerProduct || 1;
          
          for (let i = 0; i < imagesPerProduct; i++) {
            prompts.push({
              type: "ad",
              model_id: modelId,
              prompt: product.description || `Professional product photography of ${product.name}, ${product.category}, high quality, studio lighting`,
              product_image_url: product.imageUrl,
            });
          }
        });
      }

      // Fallback if no prompts were created
      if (prompts.length === 0) {
        prompts.push({
          type: "ad",
          model_id: modelId,
          prompt: "Professional fashion photography, high quality, studio lighting",
          product_image_url: uploadedProducts[0]?.imageUrl,
        });
      }

      setCurrentStep("Sending request to API...");
      setProgress(30);

      // Call the API
      const imageUrls = await apiService.generateImages({ prompts });

      setCurrentStep("Processing images...");
      setProgress(70);

      // Simulate some processing time
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setCurrentStep("Finalizing...");
      setProgress(90);

      await new Promise((resolve) => setTimeout(resolve, 500));

      // Set generated images
      setGeneratedImages(imageUrls);
      setProgress(100);
      setCurrentStep("Complete!");
      setIsComplete(true);
      updateCampaignStatus("completed");
      saveCampaign();

    } catch (err) {
      console.error("Generation error:", err);
      setError(err instanceof Error ? err.message : "Failed to generate images");
      setCurrentStep("Error occurred");
      setProgress(0);
      
      // Do NOT fallback to mock images - show error state
      // User can retry or go back
    }
  };

  const handleRegenerateImage = async () => {
    if (selectedImageIndex === null || !currentCampaign) return;

    setIsRegenerating(true);

    try {
      const modelId = selectedModels[0]?.id || "fal-ai/alpha-image-232/edit-image";
      const product = uploadedProducts[0];

      const prompts: PromptItem[] = [{
        type: "ad",
        model_id: modelId,
        prompt: regeneratePrompt,
        product_image_url: product?.imageUrl,
      }];

      const newImageUrls = await apiService.generateImages({ prompts });

      // Update the specific image with new URL
      setGeneratedImages((prev) => {
        const newImages = [...prev];
        newImages[selectedImageIndex] = newImageUrls[0];
        return newImages;
      });

      setIsRegenerating(false);
      setRegenerateModalOpen(false);
      setRegeneratePrompt("");
      setSelectedImageIndex(null);

      // Show success feedback
      setRegenerateSuccess(true);
      setTimeout(() => setRegenerateSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to regenerate image:", error);
      setIsRegenerating(false);
      alert("Failed to regenerate image. Please try again.");
    }
  };

  const openRegenerateModal = (index: number) => {
    setSelectedImageIndex(index);
    setRegenerateModalOpen(true);
  };

  const closeRegenerateModal = () => {
    if (!isRegenerating) {
      setRegenerateModalOpen(false);
      setRegeneratePrompt("");
      setSelectedImageIndex(null);
    }
  };

  if (!currentCampaign || !selectedTier) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      <DotPattern className="opacity-50" />
      <SparkleEffect />
      <FloatingShapes />
      <BackgroundBeams className="opacity-30" />

      <div className="max-w-7xl mx-auto py-8 px-4 relative z-10">
        {/* Success Banner */}
        <AnimatePresence>
          {regenerateSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 p-4 bg-green-500 text-white rounded-xl shadow-lg flex items-center justify-center"
            >
              <Check className="w-5 h-5 mr-2" />
              Image regenerated successfully!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Banner */}
        <AnimatePresence>
          {error && !isComplete && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 p-4 bg-red-500 text-white rounded-xl shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  <span>{error}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setError(null);
                      generateCampaignImages();
                    }}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    Retry
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate("/campaign/tier-selection")}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    Go Back
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isComplete && !error ? (
          // Generating State
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              {/* Animated Icon */}
              <motion.div className="relative w-32 h-32 mx-auto mb-6">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 blur-xl"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="relative z-10"
                >
                  <Sparkles className="w-32 h-32 text-primary" />
                </motion.div>
              </motion.div>

              <Badge className="mb-4" variant="outline">
                <Zap className="w-3 h-3 mr-1" />
                FLUX.2 AI Processing
              </Badge>

              <h1 className="text-5xl font-bold mb-4 font-playfair">
                <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Creating Magic
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-2">
                Generating professional images for{" "}
                <span className="font-semibold text-foreground">
                  {currentCampaign.name}
                </span>
              </p>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                Estimated time: 2-3 minutes
              </p>
            </motion.div>

            {/* Progress Card */}
            <Card className="mb-6 overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">{currentStep}</CardTitle>
                  <Badge variant="secondary">{Math.round(progress)}%</Badge>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary via-purple-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </CardHeader>

              <CardContent>
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {selectedModels.length}
                    </div>
                    <div className="text-xs text-muted-foreground">Models</div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <Package className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {uploadedProducts.length}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Products
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <ImageIcon className="w-8 h-8 text-pink-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {selectedTier.deliverables.promotionalPosters +
                        selectedTier.deliverables.productPosters +
                        selectedTier.deliverables.websiteImages +
                        selectedTier.deliverables.products *
                          selectedTier.deliverables.imagesPerProduct}
                    </div>
                    <div className="text-xs text-muted-foreground">Images</div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-center p-4 rounded-lg bg-muted/50"
                  >
                    <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {selectedTier.name}
                    </div>
                    <div className="text-xs text-muted-foreground">Tier</div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card className="bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Wand2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-2">Did you know?</h3>
                    <p className="text-sm text-muted-foreground">
                      Our AI analyzes thousands of professional fashion photos
                      to create perfectly composed images. Each model receives
                      fair compensation, and you can regenerate any image with
                      custom prompts after generation completes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground text-center mt-6">
              Please don't close this page. Your campaign will be saved
              automatically.
            </p>
          </div>
        ) : error ? (
          // Error State
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-16 h-16 text-red-600" />
              </div>

              <h2 className="text-3xl font-bold mb-4 text-red-600">
                Generation Failed
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {error}
              </p>

              <Card className="mb-8 text-left">
                <CardHeader>
                  <CardTitle>What happened?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>The API server might not be running on localhost:8000</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>There might be a network connectivity issue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>The server might be temporarily unavailable</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => {
                    setError(null);
                    setProgress(0);
                    generateCampaignImages();
                  }}
                >
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Try Again
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/campaign/tier-selection")}
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Start Over
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                >
                  Back to Dashboard
                </Button>
              </div>
            </motion.div>
          </div>
        ) : (
          // Complete State - (rest of the complete state remains the same)
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {/* Rest of complete state code... */}
            <div className="text-center mb-10">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="relative w-32 h-32 mx-auto mb-6"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full animate-pulse" />
                <div className="relative w-32 h-32 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50">
                  <Check className="w-16 h-16 text-white" />
                </div>
              </motion.div>

              <Badge className="mb-4">
                <TrendingUp className="w-3 h-3 mr-1" />
                Generation Complete
              </Badge>

              <h1 className="text-5xl font-bold mb-4 font-playfair">
                <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Campaign Ready!
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">
                  {generatedImages.length} professional images
                </span>{" "}
                generated successfully
              </p>
              <p className="text-sm text-muted-foreground">
                Review, download, or regenerate any image with custom prompts
              </p>
            </div>

            {/* Image Grid and other complete state UI */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {generatedImages.map((imageUrl, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 100,
                  }}
                >
                  <Card className="relative group overflow-hidden hover:shadow-lg transition-all">
                    <div
                      className="aspect-[3/4] bg-gray-100 overflow-hidden cursor-pointer"
                      onClick={() => setExpandedImageIndex(index)}
                    >
                      <motion.img
                        src={imageUrl}
                        alt={`Generated image ${index + 1}`}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Hover Overlay */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-4 gap-2"
                        initial={false}
                      >
                        <Button
                          size="sm"
                          variant="default"
                          onClick={(e) => {
                            e.stopPropagation();
                            alert("Downloading image...");
                          }}
                          className="w-full"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            openRegenerateModal(index);
                          }}
                          className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Regenerate
                        </Button>
                      </motion.div>
                    </div>

                    {/* Image Number Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge variant="secondary" className="text-xs">
                        #{index + 1}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button
                size="lg"
                onClick={() => navigate("/dashboard")}
                variant="outline"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Dashboard
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  alert("Downloading all images...");
                }}
              >
                <Download className="w-5 h-5 mr-2" />
                Download All Images
              </Button>
            </div>
          </motion.div>
        )}

        {/* Regenerate Modal */}
        <AnimatePresence>
          {regenerateModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={closeRegenerateModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg"
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <RefreshCw className="w-5 h-5 text-primary" />
                          Regenerate Image
                        </CardTitle>
                        <CardDescription className="mt-2">
                          Describe how you'd like to modify this image
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={closeRegenerateModal}
                        className="h-8 w-8 p-0"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Prompt Input */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Regeneration Prompt
                      </label>
                      <textarea
                        value={regeneratePrompt}
                        onChange={(e) => setRegeneratePrompt(e.target.value)}
                        placeholder="E.g., Make the lighting warmer, change background to urban setting..."
                        className="w-full h-32 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent resize-none bg-background"
                        disabled={isRegenerating}
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      <Button
                        variant="outline"
                        onClick={closeRegenerateModal}
                        className="flex-1"
                        disabled={isRegenerating}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleRegenerateImage}
                        className="flex-1"
                        disabled={!regeneratePrompt.trim() || isRegenerating}
                      >
                        {isRegenerating ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              className="mr-2"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </motion.div>
                            Regenerating...
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Regenerate Image
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};