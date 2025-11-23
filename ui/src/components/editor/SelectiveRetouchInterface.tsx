import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit3, Sparkles, Eraser, Undo, Check, X } from "lucide-react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface Asset {
  id: string;
  url: string;
  thumbnailUrl: string;
}

interface SelectiveRetouchInterfaceProps {
  assets: Asset[];
  onRetouch: (assetId: string, edits: any) => void;
  onClose: () => void;
}

export const SelectiveRetouchInterface: React.FC<
  SelectiveRetouchInterfaceProps
> = ({ assets, onRetouch, onClose }) => {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showRetouchModal, setShowRetouchModal] = useState(false);
  const [retouchMode, setRetouchMode] = useState<
    "enhance" | "remove" | "adjust"
  >("enhance");
  const [brushSize, setBrushSize] = useState(50);
  const [intensity, setIntensity] = useState(0.5);

  const handleAssetSelect = (asset: Asset) => {
    setSelectedAsset(asset);
    setShowRetouchModal(true);
  };

  const handleApplyRetouch = () => {
    if (!selectedAsset) return;

    const edits = {
      mode: retouchMode,
      brushSize,
      intensity,
      timestamp: Date.now(),
    };

    onRetouch(selectedAsset.id, edits);
    setShowRetouchModal(false);
    setSelectedAsset(null);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Selective Retouching</h2>
          <p className="text-gray-600 mt-1">
            Select an image to enhance specific areas using AI-powered tools
          </p>
        </div>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {assets.map((asset) => (
          <motion.div
            key={asset.id}
            whileHover={{ scale: 1.02 }}
            className="relative group cursor-pointer"
            onClick={() => handleAssetSelect(asset)}
          >
            <img
              src={asset.thumbnailUrl || asset.url}
              alt="Asset"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <Edit3 className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm font-semibold">Edit Image</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Retouch Modal */}
      <AnimatePresence>
        {showRetouchModal && selectedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-6xl"
            >
              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Retouch Editor</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowRetouchModal(false)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="flex gap-6">
                    {/* Image Preview */}
                    <div className="flex-1">
                      <div className="relative">
                        <img
                          src={selectedAsset.url}
                          alt="Selected asset"
                          className="w-full h-auto rounded-lg shadow-lg"
                        />
                        {/* Canvas overlay would go here */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="text-center text-white/80 pt-8">
                            <p className="text-sm">
                              Click and drag to select areas for retouching
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Before/After Comparison */}
                      <div className="mt-4 flex gap-4">
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-600 mb-2">
                            Before
                          </p>
                          <img
                            src={selectedAsset.url}
                            alt="Before"
                            className="w-full h-32 object-cover rounded"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-600 mb-2">
                            After (Preview)
                          </p>
                          <div className="w-full h-32 bg-gray-200 rounded flex items-center justify-center">
                            <p className="text-sm text-gray-500">
                              Preview will appear here
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Controls Panel */}
                    <div className="w-80 space-y-6">
                      {/* Retouch Mode */}
                      <div>
                        <label className="text-sm font-semibold mb-3 block">
                          Retouch Mode:
                        </label>
                        <div className="space-y-2">
                          <button
                            onClick={() => setRetouchMode("enhance")}
                            className={`w-full p-3 rounded-lg border-2 transition-colors flex items-center gap-3 ${
                              retouchMode === "enhance"
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <Sparkles className="w-5 h-5 text-blue-500" />
                            <div className="text-left">
                              <p className="font-semibold">Enhance</p>
                              <p className="text-xs text-gray-600">
                                Improve skin, lighting, colors
                              </p>
                            </div>
                          </button>

                          <button
                            onClick={() => setRetouchMode("remove")}
                            className={`w-full p-3 rounded-lg border-2 transition-colors flex items-center gap-3 ${
                              retouchMode === "remove"
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <Eraser className="w-5 h-5 text-blue-500" />
                            <div className="text-left">
                              <p className="font-semibold">Remove</p>
                              <p className="text-xs text-gray-600">
                                Remove blemishes, objects
                              </p>
                            </div>
                          </button>

                          <button
                            onClick={() => setRetouchMode("adjust")}
                            className={`w-full p-3 rounded-lg border-2 transition-colors flex items-center gap-3 ${
                              retouchMode === "adjust"
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <Edit3 className="w-5 h-5 text-blue-500" />
                            <div className="text-left">
                              <p className="font-semibold">Adjust</p>
                              <p className="text-xs text-gray-600">
                                Fine-tune specific areas
                              </p>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Brush Size */}
                      <div>
                        <label className="text-sm font-semibold mb-2 block">
                          Brush Size: {brushSize}px
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="200"
                          value={brushSize}
                          onChange={(e) =>
                            setBrushSize(parseInt(e.target.value))
                          }
                          className="w-full"
                        />
                      </div>

                      {/* Intensity */}
                      <div>
                        <label className="text-sm font-semibold mb-2 block">
                          Intensity: {Math.round(intensity * 100)}%
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={intensity}
                          onChange={(e) =>
                            setIntensity(parseFloat(e.target.value))
                          }
                          className="w-full"
                        />
                      </div>

                      {/* Quick Presets */}
                      <div>
                        <label className="text-sm font-semibold mb-3 block">
                          Quick Presets:
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" size="sm">
                            Smooth Skin
                          </Button>
                          <Button variant="outline" size="sm">
                            Brighten Eyes
                          </Button>
                          <Button variant="outline" size="sm">
                            Whiten Teeth
                          </Button>
                          <Button variant="outline" size="sm">
                            Remove Shine
                          </Button>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2 pt-6 border-t">
                        <Button variant="outline" className="w-full">
                          <Undo className="w-4 h-4 mr-2" />
                          Undo Changes
                        </Button>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            onClick={() => setShowRetouchModal(false)}
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={handleApplyRetouch}
                            className="flex-1"
                          >
                            <Check className="w-4 h-4 mr-2" />
                            Apply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
