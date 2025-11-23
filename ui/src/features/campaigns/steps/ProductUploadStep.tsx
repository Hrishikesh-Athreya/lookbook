import { useState } from "react";
import { Upload, X, Plus } from "lucide-react";
import { useCampaignStore } from "../../../store/campaignStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { generateId } from "../../../utils/helpers";
import type { Product } from "../../../types";

export default function ProductUploadStep() {
  const { products, addProduct, removeProduct } = useCampaignStore();
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: "",
    category: "",
    colors: [],
  });

  const handleAddProduct = () => {
    if (newProduct.name) {
      addProduct({
        id: generateId(),
        name: newProduct.name,
        category: newProduct.category || "General",
        colors: newProduct.colors || [],
        images: [],
      });
      setNewProduct({ name: "", category: "", colors: [] });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Product & Asset Upload</h2>
        <p className="text-gray-600">
          Upload your products and brand assets for the campaign
        </p>
      </div>

      {/* Product Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Add the products you want to feature in this campaign
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Product Form */}
          <div className="flex space-x-4">
            <Input
              placeholder="Product name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <Input
              placeholder="Category"
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
            />
            <Button onClick={handleAddProduct}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {/* Drag-Drop Zone */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">
              Drag and drop product images here, or click to browse
            </p>
            <p className="text-sm text-gray-500">
              Supports JPG, PNG, WebP (max 10MB each)
            </p>
            <Button variant="outline" className="mt-4">
              Browse Files
            </Button>
          </div>

          {/* Product List */}
          {products.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold">
                Added Products ({products.length})
              </h4>
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-gray-600">{product.category}</p>
                  </div>
                  <button
                    onClick={() => removeProduct(product.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Brand Assets */}
      <Card>
        <CardHeader>
          <CardTitle>Brand Assets (Optional)</CardTitle>
          <CardDescription>
            Upload logos, fonts, and define brand colors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <p className="text-sm font-medium mb-2">Logos</p>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <p className="text-sm font-medium mb-2">Fonts</p>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <p className="text-sm font-medium mb-2">Brand Colors</p>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Colors
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
