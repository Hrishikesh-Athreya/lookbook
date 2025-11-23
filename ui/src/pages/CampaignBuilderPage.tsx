import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Save, Sparkles } from "lucide-react";
import { useCampaignStore } from "../store/campaignStore";
import { Button } from "../components/ui/Button";
import CampaignSetupStep from "../features/campaigns/steps/CampaignSetupStep";
import ModelSelectionStep from "../features/campaigns/steps/ModelSelectionStep";
import ProductUploadStep from "../features/campaigns/steps/ProductUploadStep";
import SceneBuilderStep from "../features/campaigns/steps/SceneBuilderStep";
import PromotionalContentStep from "../features/campaigns/steps/PromotionalContentStep";
import CampaignCompositionStep from "../features/campaigns/steps/CampaignCompositionStep";
import GenerateReviewStep from "../features/campaigns/steps/GenerateReviewStep";
import type { Campaign } from "../types";
import { generateId } from "../utils/helpers";

const STEPS = [
  { id: 0, title: "Campaign Setup", component: CampaignSetupStep },
  { id: 1, title: "Model Selection", component: ModelSelectionStep },
  { id: 2, title: "Product & Assets", component: ProductUploadStep },
  { id: 3, title: "Scene Builder", component: SceneBuilderStep },
  { id: 4, title: "Promotional Content", component: PromotionalContentStep },
  { id: 5, title: "Campaign Composition", component: CampaignCompositionStep },
  { id: 6, title: "Generate & Review", component: GenerateReviewStep },
];

export default function CampaignBuilderPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    currentStep,
    setCurrentStep,
    currentCampaign,
    setCurrentCampaign,
    nextStep,
    previousStep,
    updateCampaign,
  } = useCampaignStore();

  const [isEditing] = useState(!!id);

  useEffect(() => {
    if (!isEditing && !currentCampaign) {
      // Create new campaign
      const newCampaign: Campaign = {
        id: generateId(),
        brandId: "demo-brand",
        name: "Untitled Campaign",
        objective: "",
        status: "draft",
        platforms: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setCurrentCampaign(newCampaign);
    }
  }, [isEditing, currentCampaign, setCurrentCampaign]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      nextStep();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      previousStep();
    }
  };

  const handleSave = () => {
    if (currentCampaign) {
      updateCampaign(currentCampaign.id, {
        ...currentCampaign,
        updatedAt: new Date(),
      });
    }
  };

  const handleExit = () => {
    handleSave();
    navigate("/dashboard");
  };

  const CurrentStepComponent = STEPS[currentStep].component;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleExit}
                className="text-gray-600 hover:text-gray-900"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <div>
                  <h1 className="text-lg font-semibold">
                    {currentCampaign?.name || "New Campaign"}
                  </h1>
                  <p className="text-xs text-gray-500">
                    Step {currentStep + 1} of {STEPS.length}:{" "}
                    {STEPS[currentStep].title}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="ghost" size="sm" onClick={handleExit}>
                Exit
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex items-center">
                  <button
                    onClick={() => setCurrentStep(index)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      index === currentStep
                        ? "bg-blue-600 text-white"
                        : index < currentStep
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {index < currentStep ? "✓" : index + 1}
                  </button>
                  <span
                    className={`ml-2 text-sm font-medium hidden md:block ${
                      index === currentStep
                        ? "text-blue-600"
                        : index < currentStep
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 ${
                      index < currentStep ? "bg-green-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentStepComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <div className="text-sm text-gray-600">
              Step {currentStep + 1} of {STEPS.length}
            </div>
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext}>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={() => navigate("/dashboard")}>
                Complete Campaign
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
