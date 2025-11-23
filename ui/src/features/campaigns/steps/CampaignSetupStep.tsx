import { useState, useEffect } from "react";
import { useCampaignStore } from "../../../store/campaignStore";
import { Input } from "../../../components/ui/Input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../components/ui/Card";
import type { Platform } from "../../../types";

const AVAILABLE_PLATFORMS: { id: Platform; name: string; icon: string }[] = [
  { id: "instagram", name: "Instagram", icon: "📷" },
  { id: "facebook", name: "Facebook", icon: "👥" },
  { id: "google_ads", name: "Google Ads", icon: "🔍" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "pinterest", name: "Pinterest", icon: "📌" },
];

const OBJECTIVES = [
  {
    id: "brand_awareness",
    name: "Brand Awareness",
    desc: "Increase visibility and recognition",
  },
  {
    id: "product_launch",
    name: "Product Launch",
    desc: "Introduce new products",
  },
  { id: "sales", name: "Drive Sales", desc: "Boost conversions and revenue" },
  {
    id: "engagement",
    name: "Engagement",
    desc: "Increase interaction with audience",
  },
  {
    id: "seasonal",
    name: "Seasonal Campaign",
    desc: "Holiday or seasonal promotions",
  },
];

export default function CampaignSetupStep() {
  const { currentCampaign, updateCampaign } = useCampaignStore();
  const [name, setName] = useState(currentCampaign?.name || "");
  const [objective, setObjective] = useState(currentCampaign?.objective || "");
  const [platforms, setPlatforms] = useState<Platform[]>(
    currentCampaign?.platforms || []
  );

  useEffect(() => {
    if (currentCampaign) {
      updateCampaign(currentCampaign.id, { name, objective, platforms });
    }
  }, [name, objective, platforms]);

  const togglePlatform = (platformId: Platform) => {
    setPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((p) => p !== platformId)
        : [...prev, platformId]
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Campaign Setup</h2>
        <p className="text-gray-600">
          Let's start by defining your campaign details and objectives
        </p>
      </div>

      {/* Campaign Name */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Name</CardTitle>
          <CardDescription>Give your campaign a memorable name</CardDescription>
        </CardHeader>
        <CardContent>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Summer Collection 2025"
            className="text-lg"
          />
        </CardContent>
      </Card>

      {/* Objective Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Objective</CardTitle>
          <CardDescription>
            What's the primary goal of this campaign?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OBJECTIVES.map((obj) => (
              <button
                key={obj.id}
                onClick={() => setObjective(obj.id)}
                className={`p-4 text-left border rounded-lg transition-all ${
                  objective === obj.id
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <h3 className="font-semibold mb-1">{obj.name}</h3>
                <p className="text-sm text-gray-600">{obj.desc}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Target Platforms</CardTitle>
          <CardDescription>
            Select where you'll publish this campaign (select multiple)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {AVAILABLE_PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`p-4 text-center border rounded-lg transition-all ${
                  platforms.includes(platform.id)
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-3xl mb-2">{platform.icon}</div>
                <p className="text-sm font-medium">{platform.name}</p>
              </button>
            ))}
          </div>
          {platforms.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>{platforms.length}</strong> platform
                {platforms.length > 1 ? "s" : ""} selected. We'll automatically
                optimize aspect ratios for each platform.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
