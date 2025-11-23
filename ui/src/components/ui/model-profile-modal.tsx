import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  MapPin,
  Ruler,
  Award,
  TrendingUp,
  Image as ImageIcon,
  Calendar,
  Instagram,
  Globe,
  CheckCircle,
  Users,
  Eye,
  Heart,
} from "lucide-react";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { Card } from "./Card";
import type { Model } from "../../types/campaignTiers";

interface ModelProfileModalProps {
  model: Model;
  isOpen: boolean;
  onClose: () => void;
  isSelected: boolean;
  onToggleSelect: () => void;
}

export const ModelProfileModal: React.FC<ModelProfileModalProps> = ({
  model,
  isOpen,
  onClose,
  isSelected,
  onToggleSelect,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!isOpen) return null;

  // Generate multiple portfolio images (in real app, these would come from the model data)
  const portfolioImages =
    model.photos && model.photos.length > 0
      ? model.photos
      : [
          model.imageUrl || model.photos[0],
          model.imageUrl || model.photos[0],
          model.imageUrl || model.photos[0],
          model.imageUrl || model.photos[0],
          model.imageUrl || model.photos[0],
        ];

  const modelPrice = model.rate || model.pricing?.pricePerImage || 0;
  const modelTier = model.tier || model.pricing?.tier || "basic";
  const modelGender =
    model.gender || model.attributes?.gender || "Not specified";
  const modelEthnicity =
    model.ethnicity || model.attributes?.ethnicity || "Not specified";

  const stats = [
    {
      icon: Eye,
      label: "Profile Views",
      value: "12.5K",
      color: "text-blue-600",
    },
    {
      icon: TrendingUp,
      label: "Success Rate",
      value: "96%",
      color: "text-green-600",
    },
    {
      icon: Users,
      label: "Completed Shoots",
      value: model.totalShoots || 45,
      color: "text-purple-600",
    },
    {
      icon: Heart,
      label: "Client Rating",
      value: `${model.rating}/5`,
      color: "text-pink-600",
    },
  ];

  const experience = [
    { brand: "Fashion Nova", year: "2024", type: "Campaign" },
    { brand: "Zara", year: "2024", type: "Lookbook" },
    { brand: "H&M", year: "2023", type: "Editorial" },
    { brand: "ASOS", year: "2023", type: "E-commerce" },
  ];

  const skills = [
    "Fashion Photography",
    "Editorial Shoots",
    "E-commerce",
    "Runway",
    "Fitness Modeling",
    "Commercial",
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
            {/* Left Side - Images */}
            <div className="w-full md:w-1/2 bg-gray-50 p-6 overflow-y-auto">
              {/* Main Image */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-gray-200">
                <img
                  src={portfolioImages[activeImageIndex]}
                  alt={model.name}
                  className="w-full h-full object-cover"
                />
                {model.verified && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="default" className="bg-blue-600 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                )}
              </div>

              {/* Thumbnail Grid */}
              <div className="grid grid-cols-5 gap-2">
                {portfolioImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square rounded-lg overflow-hidden transition-all ${
                      activeImageIndex === idx
                        ? "ring-2 ring-purple-600 scale-95"
                        : "hover:scale-95 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${model.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side - Info */}
            <div className="w-full md:w-1/2 p-6 pt-14 overflow-y-auto">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-2 gap-4">
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">
                      {model.name}
                    </h2>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{model.location || "New York, USA"}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-2xl font-bold text-purple-600">
                      ${modelPrice}
                    </div>
                    <div className="text-sm text-gray-500">per shoot</div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge
                    variant={
                      modelTier === "elite"
                        ? "destructive"
                        : modelTier === "premium"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {modelTier.toUpperCase()}
                  </Badge>
                  <Badge variant="outline">{modelGender}</Badge>
                  <Badge variant="outline">{modelEthnicity}</Badge>
                  {model.popular && (
                    <Badge variant="default" className="bg-orange-600">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(model.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">{model.rating}</span>
                  <span className="text-sm text-gray-500">(248 reviews)</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {stats.map((stat, idx) => (
                  <Card key={idx} className="p-4 border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className={`${stat.color}`}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">
                          {stat.label}
                        </div>
                        <div className="text-lg font-bold text-gray-900">
                          {stat.value}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Bio */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  About
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {model.bio ||
                    `Professional fashion model with ${
                      model.experience || 5
                    }+ years of experience in high-end fashion, editorial, and commercial photography. Known for versatility and professionalism. Available for fashion campaigns, e-commerce shoots, and editorial work.`}
                </p>
              </div>

              {/* Measurements */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-purple-600" />
                  Measurements
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Height:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.height || "5'10\""}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Bust:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.bust || '34"'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Waist:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.waist || '24"'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Hips:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.hips || '36"'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Hair:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.hair || "Brown"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Eyes:</span>
                    <span className="ml-2 font-semibold">
                      {model.attributes?.eyes || "Brown"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Specializations
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, idx) => (
                    <Badge key={idx} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Recent Work
                </h3>
                <div className="space-y-3">
                  {experience.map((exp, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <div className="font-semibold text-gray-900">
                          {exp.brand}
                        </div>
                        <div className="text-sm text-gray-500">{exp.type}</div>
                      </div>
                      <div className="text-sm text-gray-600">{exp.year}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Connect
                </h3>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Instagram className="w-4 h-4 mr-2" />
                    Instagram
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Globe className="w-4 h-4 mr-2" />
                    Portfolio
                  </Button>
                </div>
              </div>

              {/* Action Button */}
              <div className="sticky bottom-0 pt-4 pb-2 bg-gradient-to-t from-white via-white to-transparent">
                <Button
                  onClick={onToggleSelect}
                  variant={isSelected ? "outline" : "default"}
                  className="w-full"
                  size="lg"
                >
                  {isSelected ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Selected
                    </>
                  ) : (
                    <>
                      <Users className="w-5 h-5 mr-2" />
                      Select Model
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
