import { useState } from "react";
import { useCampaignStore } from "../../../store/campaignStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Check } from "lucide-react";
import { generateId } from "../../../utils/helpers";
import type {
  Scene,
  LightingPreset,
  PosePreset,
  ExpressionPreset,
} from "../../../types";

const PRESET_BACKGROUNDS = [
  { id: "studio_white", name: "Studio White", img: "🏢" },
  { id: "outdoor_park", name: "Outdoor Park", img: "🌳" },
  { id: "urban_street", name: "Urban Street", img: "🏙️" },
  { id: "beach_sunset", name: "Beach Sunset", img: "🏖️" },
  { id: "cozy_home", name: "Cozy Home", img: "🏠" },
  { id: "modern_office", name: "Modern Office", img: "💼" },
];

const LIGHTING_PRESETS: { id: LightingPreset; name: string }[] = [
  { id: "golden_hour", name: "Golden Hour" },
  { id: "studio_soft", name: "Studio Soft" },
  { id: "dramatic", name: "Dramatic" },
  { id: "natural", name: "Natural" },
  { id: "neon", name: "Neon" },
  { id: "sunset", name: "Sunset" },
];

const POSE_PRESETS: { id: PosePreset; name: string }[] = [
  { id: "standing", name: "Standing" },
  { id: "walking", name: "Walking" },
  { id: "sitting", name: "Sitting" },
  { id: "product_focus", name: "Product Focus" },
  { id: "action", name: "Action" },
  { id: "casual", name: "Casual" },
];

const EXPRESSION_PRESETS: { id: ExpressionPreset; name: string }[] = [
  { id: "smiling", name: "Smiling" },
  { id: "serious", name: "Serious" },
  { id: "laughing", name: "Laughing" },
  { id: "confident", name: "Confident" },
  { id: "neutral", name: "Neutral" },
  { id: "surprised", name: "Surprised" },
];

export default function SceneBuilderStep() {
  const { scenes, addScene } = useCampaignStore();
  const [selectedBackground, setSelectedBackground] = useState("studio_white");
  const [selectedLighting, setSelectedLighting] =
    useState<LightingPreset>("studio_soft");
  const [selectedPose, setSelectedPose] = useState<PosePreset>("standing");
  const [selectedExpression, setSelectedExpression] =
    useState<ExpressionPreset>("smiling");

  const handleAddScene = () => {
    const newScene: Scene = {
      id: generateId(),
      name: `Scene ${scenes.length + 1}`,
      type: "preset",
      background: selectedBackground,
      lighting: selectedLighting,
      pose: selectedPose,
      expression: selectedExpression,
    };
    addScene(newScene);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Scene & Environment Builder</h2>
        <p className="text-gray-600">
          Create scenes by combining backgrounds, lighting, poses, and
          expressions
        </p>
      </div>

      {/* Background Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Background</CardTitle>
          <CardDescription>
            Choose from preset backgrounds or upload custom
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PRESET_BACKGROUNDS.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setSelectedBackground(bg.id)}
                className={`p-4 text-center border rounded-lg transition-all ${
                  selectedBackground === bg.id
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-4xl mb-2">{bg.img}</div>
                <p className="text-xs font-medium">{bg.name}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lighting */}
      <Card>
        <CardHeader>
          <CardTitle>Lighting</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {LIGHTING_PRESETS.map((light) => (
              <button
                key={light.id}
                onClick={() => setSelectedLighting(light.id)}
                className={`p-3 text-center border rounded-lg text-sm transition-all ${
                  selectedLighting === light.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {light.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pose */}
      <Card>
        <CardHeader>
          <CardTitle>Pose</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {POSE_PRESETS.map((pose) => (
              <button
                key={pose.id}
                onClick={() => setSelectedPose(pose.id)}
                className={`p-3 text-center border rounded-lg text-sm transition-all ${
                  selectedPose === pose.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {pose.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Expression */}
      <Card>
        <CardHeader>
          <CardTitle>Expression</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {EXPRESSION_PRESETS.map((expr) => (
              <button
                key={expr.id}
                onClick={() => setSelectedExpression(expr.id)}
                className={`p-3 text-center border rounded-lg text-sm transition-all ${
                  selectedExpression === expr.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {expr.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Scene Button */}
      <div className="flex justify-center">
        <Button size="lg" onClick={handleAddScene}>
          <Check className="w-4 h-4 mr-2" />
          Add Scene to Campaign
        </Button>
      </div>

      {/* Added Scenes */}
      {scenes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Added Scenes ({scenes.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scenes.map((scene) => (
                <div key={scene.id} className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">{scene.name}</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Background: {scene.background}</p>
                    <p>Lighting: {scene.lighting}</p>
                    <p>Pose: {scene.pose}</p>
                    <p>Expression: {scene.expression}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
