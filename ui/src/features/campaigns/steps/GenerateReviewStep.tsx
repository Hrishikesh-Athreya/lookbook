import { useState } from "react";
import { Sparkles, Zap } from "lucide-react";
import { useCampaignStore } from "../../../store/campaignStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { calculateCampaignCost } from "../../../utils/helpers";

export default function GenerateReviewStep() {
  const { selectedModels, products, scenes, promotionalContent } =
    useCampaignStore();
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const imagesPerModel = scenes.length || 1;
  const totalImages = selectedModels.length * imagesPerModel;
  const estimatedCost = calculateCampaignCost(
    selectedModels.length,
    imagesPerModel,
    "standard"
  );

  const handleGenerate = () => {
    setGenerating(true);
    // Simulate generation progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setGenerating(false);
      }
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Generate & Review</h2>
        <p className="text-gray-600">
          Review your campaign settings and generate AI images
        </p>
      </div>

      {/* Campaign Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Models Selected</p>
              <p className="text-2xl font-bold">{selectedModels.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Products</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Scenes</p>
              <p className="text-2xl font-bold">{scenes.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Images</p>
              <p className="text-2xl font-bold">{totalImages}</p>
            </div>
          </div>

          {promotionalContent?.enabled && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="font-medium text-blue-900">
                Promotional Content: Enabled
              </p>
              <p className="text-sm text-blue-700">
                {promotionalContent.discountType} - {promotionalContent.ctaText}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cost Estimate */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Estimated Cost</p>
              <p className="text-3xl font-bold">${estimatedCost.toFixed(2)}</p>
              <p className="text-sm text-gray-600 mt-1">
                ${(estimatedCost / totalImages).toFixed(3)} per image
              </p>
            </div>
            <Zap className="w-12 h-12 text-blue-600" />
          </div>
        </CardContent>
      </Card>

      {/* Generate Button */}
      {!generating && progress === 0 && (
        <div className="flex justify-center">
          <Button size="lg" onClick={handleGenerate} className="px-12">
            <Sparkles className="w-5 h-5 mr-2" />
            Generate {totalImages} Images
          </Button>
        </div>
      )}

      {/* Generation Progress */}
      {generating && (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-medium">Generating images...</p>
                <p className="text-sm text-gray-600">{progress}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 text-center">
                Generating photorealistic images with FLUX.2 AI...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Generated Images Grid */}
      {progress === 100 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Images ({totalImages})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: totalImages }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8 text-blue-600" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
