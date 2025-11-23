import React, { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";
import { SketchPicker } from "react-color";
import {
  Type,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Trash2,
  Download,
  Plus,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface TextOverlayEditorProps {
  imageUrl: string;
  onSave: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export const TextOverlayEditor: React.FC<TextOverlayEditorProps> = ({
  imageUrl,
  onSave,
  onCancel,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [selectedObject, setSelectedObject] = useState<fabric.Object | null>(
    null
  );
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(48);
  const [fontFamily, setFontFamily] = useState("Arial");

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 800,
      backgroundColor: "#f0f0f0",
    });

    // Load background image
    fabric.Image.fromURL(imageUrl, (img) => {
      if (!img) return;

      // Scale image to fit canvas
      const scale = Math.min(
        fabricCanvas.width! / img.width!,
        fabricCanvas.height! / img.height!
      );

      img.scale(scale);
      img.set({
        left: (fabricCanvas.width! - img.width! * scale) / 2,
        top: (fabricCanvas.height! - img.height! * scale) / 2,
        selectable: false,
        evented: false,
      });

      fabricCanvas.setBackgroundImage(
        img,
        fabricCanvas.renderAll.bind(fabricCanvas)
      );
    });

    // Handle object selection
    fabricCanvas.on("selection:created", (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on("selection:updated", (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on("selection:cleared", () => {
      setSelectedObject(null);
    });

    setCanvas(fabricCanvas);

    return () => {
      fabricCanvas.dispose();
    };
  }, [imageUrl]);

  const addText = () => {
    if (!canvas) return;

    const text = new fabric.IText("Double click to edit", {
      left: canvas.width! / 2,
      top: canvas.height! / 2,
      fontSize: fontSize,
      fontFamily: fontFamily,
      fill: textColor,
      fontWeight: "bold",
      stroke: "#000000",
      strokeWidth: 1,
      shadow: "rgba(0,0,0,0.3) 3px 3px 5px",
      textAlign: "center",
      originX: "center",
      originY: "center",
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  };

  const deleteSelected = () => {
    if (!canvas || !selectedObject) return;
    canvas.remove(selectedObject);
    canvas.renderAll();
    setSelectedObject(null);
  };

  const updateTextStyle = (property: string, value: any) => {
    if (!canvas || !selectedObject || selectedObject.type !== "i-text") return;

    (selectedObject as any).set(property, value);
    canvas.renderAll();
  };

  const toggleBold = () => {
    if (!selectedObject) return;
    const currentWeight = (selectedObject as any).fontWeight;
    updateTextStyle("fontWeight", currentWeight === "bold" ? "normal" : "bold");
  };

  const toggleItalic = () => {
    if (!selectedObject) return;
    const currentStyle = (selectedObject as any).fontStyle;
    updateTextStyle(
      "fontStyle",
      currentStyle === "italic" ? "normal" : "italic"
    );
  };

  const setTextAlign = (align: string) => {
    updateTextStyle("textAlign", align);
  };

  const handleColorChange = (color: any) => {
    setTextColor(color.hex);
    updateTextStyle("fill", color.hex);
  };

  const handleSave = () => {
    if (!canvas) return;

    // Export canvas as image
    const dataURL = canvas.toDataURL({
      format: "png",
      quality: 1,
    });

    onSave(dataURL);
  };

  const addPresetText = (text: string, style: string) => {
    if (!canvas) return;

    const presets: Record<string, any> = {
      sale: {
        fontSize: 72,
        fontWeight: "bold",
        fill: "#ff0000",
        fontFamily: "Impact, Arial Black",
      },
      new: {
        fontSize: 56,
        fontWeight: "bold",
        fill: "#00ff00",
        fontFamily: "Arial Black",
      },
      discount: {
        fontSize: 64,
        fontWeight: "bold",
        fill: "#ffffff",
        stroke: "#ff0000",
        strokeWidth: 3,
        fontFamily: "Impact",
      },
    };

    const preset = presets[style] || {};

    const textObj = new fabric.IText(text, {
      left: canvas.width! / 2,
      top: canvas.height! / 2,
      fontSize: preset.fontSize || 48,
      fontFamily: preset.fontFamily || "Arial",
      fill: preset.fill || "#ffffff",
      fontWeight: preset.fontWeight || "bold",
      stroke: preset.stroke || "#000000",
      strokeWidth: preset.strokeWidth || 1,
      shadow: "rgba(0,0,0,0.5) 4px 4px 6px",
      textAlign: "center",
      originX: "center",
      originY: "center",
    });

    canvas.add(textObj);
    canvas.setActiveObject(textObj);
    canvas.renderAll();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Text Overlay Editor</h2>

          <div className="flex gap-6">
            {/* Canvas */}
            <div className="flex-1">
              <canvas
                ref={canvasRef}
                className="border border-gray-300 rounded-lg shadow-lg"
              />
            </div>

            {/* Controls */}
            <div className="w-80 space-y-4">
              {/* Add Text Button */}
              <Button onClick={addText} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Text
              </Button>

              {/* Quick Presets */}
              <div className="space-y-2">
                <label className="text-sm font-semibold">Quick Add:</label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addPresetText("SALE", "sale")}
                  >
                    SALE
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addPresetText("NEW", "new")}
                  >
                    NEW
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addPresetText("50% OFF", "discount")}
                  >
                    50% OFF
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addPresetText("LIMITED", "discount")}
                  >
                    LIMITED
                  </Button>
                </div>
              </div>

              {/* Font Controls */}
              {selectedObject?.type === "i-text" && (
                <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                  <label className="text-sm font-semibold">Text Style:</label>

                  {/* Font Family */}
                  <div>
                    <label className="text-xs text-gray-600">Font:</label>
                    <select
                      className="w-full p-2 border rounded"
                      value={fontFamily}
                      onChange={(e) => {
                        setFontFamily(e.target.value);
                        updateTextStyle("fontFamily", e.target.value);
                      }}
                    >
                      <option value="Arial">Arial</option>
                      <option value="Helvetica">Helvetica</option>
                      <option value="Times New Roman">Times New Roman</option>
                      <option value="Impact">Impact</option>
                      <option value="Courier New">Courier New</option>
                      <option value="Georgia">Georgia</option>
                      <option value="Verdana">Verdana</option>
                    </select>
                  </div>

                  {/* Font Size */}
                  <div>
                    <label className="text-xs text-gray-600">
                      Size: {fontSize}px
                    </label>
                    <input
                      type="range"
                      min="12"
                      max="120"
                      value={fontSize}
                      onChange={(e) => {
                        const size = parseInt(e.target.value);
                        setFontSize(size);
                        updateTextStyle("fontSize", size);
                      }}
                      className="w-full"
                    />
                  </div>

                  {/* Text Alignment */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTextAlign("left")}
                    >
                      <AlignLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTextAlign("center")}
                    >
                      <AlignCenter className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTextAlign("right")}
                    >
                      <AlignRight className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Bold/Italic */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={toggleBold}>
                      <Bold className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={toggleItalic}>
                      <Italic className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Color Picker */}
                  <div>
                    <label className="text-xs text-gray-600">Text Color:</label>
                    <button
                      className="w-full h-10 rounded border-2 border-gray-300"
                      style={{ backgroundColor: textColor }}
                      onClick={() => setShowColorPicker(!showColorPicker)}
                    />
                    {showColorPicker && (
                      <div className="absolute z-10 mt-2">
                        <div
                          className="fixed inset-0"
                          onClick={() => setShowColorPicker(false)}
                        />
                        <SketchPicker
                          color={textColor}
                          onChange={handleColorChange}
                        />
                      </div>
                    )}
                  </div>

                  {/* Delete Button */}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={deleteSelected}
                    className="w-full"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Selected
                  </Button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" onClick={onCancel} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
