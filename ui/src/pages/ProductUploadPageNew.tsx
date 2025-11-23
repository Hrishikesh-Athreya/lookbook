import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Upload,
  X,
  Plus,
  Image as ImageIcon,
  Trash2,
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
import { Input } from "../components/ui/Input";
import { BackgroundBeams } from "../components/ui/background-beams";
import {
  FloatingShapes,
  SparkleEffect,
} from "../components/ui/decorative-elements";
import { useCampaignStore } from "../store/newCampaignStore";
import type { Product } from "../types/campaignTiers";

export const ProductUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentCampaign,
    selectedTier,
    uploadedProducts,
    addProduct,
    removeProduct,
    updateCampaignStatus,
  } = useCampaignStore();

  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productImages, setProductImages] = useState<string[]>([]);
  const [isEditingProduct, setIsEditingProduct] = useState(false);

  if (!currentCampaign || !selectedTier) {
    navigate("/campaign/tier-selection");
    return null;
  }

  const maxProducts = selectedTier.deliverables.products || 1;
  const maxImagesPerProduct = selectedTier.deliverables.imagesPerProduct || 3;
  const canAddMoreProducts = uploadedProducts.length < maxProducts;
  const canAddMoreImages = productImages.length < maxImagesPerProduct;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const remainingSlots = maxImagesPerProduct - productImages.length;
    const filesToProcess = Array.from(files).slice(0, remainingSlots);

    filesToProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImages((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index: number) => {
    setProductImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveProduct = () => {
    if (!productName.trim() || productImages.length === 0) return;

    const newProduct: Product = {
      id: `product-${Date.now()}`,
      name: productName,
      category: productCategory || "General",
      imageUrl: productImages[0], // Primary image
      images: productImages,
      description: "",
    };

    addProduct(newProduct);

    // Reset form
    setProductName("");
    setProductCategory("");
    setProductImages([]);
    setIsEditingProduct(false);
  };

  const handleEditProduct = (index: number) => {
    const product = uploadedProducts[index];
    setProductName(product.name);
    setProductCategory(product.category);
    setProductImages(product.images || [product.imageUrl]);
    setIsEditingProduct(true);
    removeProduct(product.id);
  };

  const handleContinue = () => {
    if (uploadedProducts.length === 0) return;

    if (selectedTier.id === "promotional") {
      updateCampaignStatus("poster_design");
      navigate("/campaign/poster-design");
    } else {
      updateCampaignStatus("generating");
      navigate("/campaign/generating");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50 py-8 px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <SparkleEffect />
        <FloatingShapes />
        <BackgroundBeams className="opacity-30" />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/campaign/model-selection")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Model Selection
          </Button>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Add Your Products</h1>
              <p className="text-gray-600">
                Upload multiple images for each product (different angles,
                views)
              </p>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="mb-2">
                <ImageIcon className="w-3 h-3 mr-1" />
                {maxImagesPerProduct} images per product
              </Badge>
              <div className="text-sm text-gray-500">Products Added</div>
              <div className="text-2xl font-bold text-purple-600">
                {uploadedProducts.length} / {maxProducts}
              </div>
            </div>
          </div>
        </div>

        {/* Current Products Grid */}
        {uploadedProducts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Your Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uploadedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group hover:shadow-lg transition-shadow">
                    <CardHeader className="p-0 relative">
                      <div className="relative aspect-square overflow-hidden rounded-t-lg">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-2 right-2">
                          {product.images?.length || 1} photos
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleEditProduct(index)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => removeProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-lg mb-1">
                        {product.name}
                      </CardTitle>
                      <p className="text-sm text-gray-500">
                        {product.category}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Add/Edit Product Form */}
        {(canAddMoreProducts || isEditingProduct) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  {isEditingProduct ? "Edit Product" : "Add New Product"}
                </CardTitle>
                <CardDescription>
                  Upload up to {maxImagesPerProduct} images for this product
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Product Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Product Name *
                    </label>
                    <Input
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g., Summer Dress"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Category
                    </label>
                    <Input
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                      placeholder="e.g., Clothing"
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Product Images * ({productImages.length}/
                    {maxImagesPerProduct})
                  </label>

                  {/* Image Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <AnimatePresence>
                      {productImages.map((image, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="relative aspect-square group"
                        >
                          <img
                            src={image}
                            alt={`Product ${index + 1}`}
                            className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                          />
                          <Badge className="absolute top-2 left-2 text-xs">
                            {index === 0 ? "Primary" : `#${index + 1}`}
                          </Badge>
                          <button
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Upload Button */}
                    {canAddMoreImages && (
                      <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-xs text-gray-500 text-center px-2">
                          Add Image
                        </span>
                      </label>
                    )}
                  </div>

                  <p className="text-xs text-gray-500">
                    First image will be used as the primary product image. You
                    can upload multiple angles and views.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    onClick={handleSaveProduct}
                    disabled={!productName.trim() || productImages.length === 0}
                    className="flex-1"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {isEditingProduct ? "Update Product" : "Add Product"}
                  </Button>
                  {isEditingProduct && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setProductName("");
                        setProductCategory("");
                        setProductImages([]);
                        setIsEditingProduct(false);
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Continue Button */}
        {uploadedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 flex justify-end"
          >
            <Button size="lg" onClick={handleContinue} className="px-8">
              Continue to{" "}
              {selectedTier.id === "promotional"
                ? "Poster Design"
                : "Generation"}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        )}

        {/* Empty State */}
        {uploadedProducts.length === 0 && !canAddMoreProducts && (
          <Card className="text-center py-12">
            <CardContent>
              <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Products Yet</h3>
              <p className="text-gray-500 mb-4">
                Start by adding your first product above
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProductUploadPage;
