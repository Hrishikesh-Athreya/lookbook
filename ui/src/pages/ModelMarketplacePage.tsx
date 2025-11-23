import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Users,
  Search,
  Filter,
  Star,
  TrendingUp,
  Shield,
  Heart,
  ArrowLeft,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Spotlight } from "../components/ui/spotlight";
import { BackgroundBeams } from "../components/ui/background-beams";

// Mock model data
const models = [
  {
    id: "1",
    name: "Marcus Silva",
    specialty: "Fashion & Lifestyle",
    rating: 4.9,
    campaigns: 1248,
    royaltyRate: "2.5%",
    image: "/assets/model_1.jpg",
    verified: true,
    trending: true,
    description:
      "Golden brown beach aesthetic, perfect for summer and lifestyle brands",
  },
  {
    id: "2",
    name: "Jamal Thompson",
    specialty: "Streetwear & Urban",
    rating: 4.8,
    campaigns: 892,
    royaltyRate: "2.0%",
    image: "/assets/model_2.jpg",
    verified: true,
    trending: false,
    description: "Strong presence for urban and streetwear campaigns",
  },
  {
    id: "3",
    name: "Derek Morrison",
    specialty: "Rugged & Masculine",
    rating: 4.7,
    campaigns: 634,
    royaltyRate: "2.0%",
    image: "/assets/model_3.avif",
    verified: true,
    trending: false,
    description: "Bearded, macho aesthetic for outdoor and workwear brands",
  },
  {
    id: "4",
    name: "Ethan Parker",
    specialty: "Contemporary & Minimal",
    rating: 5.0,
    campaigns: 1567,
    royaltyRate: "3.0%",
    image: "/assets/model_4.jpg",
    verified: true,
    trending: true,
    description: "Slim build, perfect for contemporary and minimalist fashion",
  },
  {
    id: "5",
    name: "Ryan Mitchell",
    specialty: "Versatile & Professional",
    rating: 4.9,
    campaigns: 945,
    royaltyRate: "2.5%",
    image: "/assets/model_5.jpg",
    verified: true,
    trending: true,
    description: "Diamond face structure, versatile for various campaigns",
  },
  {
    id: "6",
    name: "Jin Park",
    specialty: "High Fashion & Editorial",
    rating: 4.9,
    campaigns: 1567,
    royaltyRate: "3.0%",
    image: "/assets/model_6.webp",
    verified: true,
    trending: true,
    description: "Professional model for corporate and formal wear campaigns",
  },
];

export default function ModelMarketplacePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const categories = [
    "All Models",
    "Fashion & Lifestyle",
    "Streetwear & Urban",
    "Luxury & Editorial",
    "Activewear & Sports",
    "Beauty & Cosmetics",
    "Formal & Business",
  ];

  const toggleFavorite = (modelId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(modelId)) {
      newFavorites.delete(modelId);
    } else {
      newFavorites.add(modelId);
    }
    setFavorites(newFavorites);
  };

  const filteredModels = models.filter((model) => {
    const matchesSearch =
      searchQuery === "" ||
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory ||
      selectedCategory === "All Models" ||
      model.specialty === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-lg supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Home
              </Button>
              <div className="flex items-center space-x-2">
                <Users className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold">Model Marketplace</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <Button onClick={() => navigate("/campaign/tier-selection")}>
                <Sparkles className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="hsl(var(--primary))"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4" variant="outline">
              <Shield className="w-3 h-3 mr-1" />
              Verified & Consented Models
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-playfair">
              <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Discover Models
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Work with verified models who receive fair compensation for every
              campaign
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search models by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {models.length}
              </div>
              <div className="text-sm text-muted-foreground">
                Verified Models
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {models.reduce((acc, m) => acc + m.campaigns, 0)}
              </div>
              <div className="text-sm text-muted-foreground">
                Total Campaigns
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {(
                  models.reduce((acc, m) => acc + m.rating, 0) / models.length
                ).toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Ethical AI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  setSelectedCategory(
                    category === selectedCategory ? null : category
                  )
                }
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <BackgroundBeams className="opacity-20" />
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">
            {filteredModels.length} Model
            {filteredModels.length !== 1 ? "s" : ""} Available
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all group">
                {/* Model Image */}
                <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Badges Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <div className="flex flex-col gap-2">
                      {model.verified && (
                        <Badge className="bg-white/90 text-primary">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {model.trending && (
                        <Badge variant="secondary" className="bg-white/90">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                    <button
                      onClick={() => toggleFavorite(model.id)}
                      className="p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.has(model.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-600"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        {model.name}
                      </CardTitle>
                      <CardDescription>{model.specialty}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{model.rating}</span>
                    </div>
                    <div className="text-muted-foreground">
                      {model.campaigns} campaigns
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {model.description}
                  </p>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm text-muted-foreground">
                      Royalty Rate
                    </span>
                    <span className="font-semibold text-primary">
                      {model.royaltyRate}
                    </span>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => navigate("/campaign/tier-selection")}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Create Campaign
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
