import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Wand2,
  Users,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Camera,
  Image as ImageIcon,
  Palette,
  Rocket,
  Star,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Spotlight } from "../components/ui/spotlight";
import { BackgroundBeams } from "../components/ui/background-beams";
import { BentoGrid, BentoGridItem } from "../components/ui/bento-grid";
import { HoverEffect } from "../components/ui/hover-card-effect";

export default function HomePage() {
  const navigate = useNavigate();

  const bentoItems = [
    {
      title: "FLUX.2 AI Technology",
      description:
        "State-of-the-art image generation with photorealistic quality",
      header: (
        <div className="flex h-full min-h-[6rem] w-full flex-1 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 items-center justify-center">
          <Wand2 className="w-12 h-12 text-white" />
        </div>
      ),
      icon: <Wand2 className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Verified Model Marketplace",
      description:
        "Work with professional models who consent and earn from your campaigns",
      header: (
        <div className="flex h-full min-h-[6rem] w-full flex-1 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 items-center justify-center">
          <Users className="w-12 h-12 text-white" />
        </div>
      ),
      icon: <Users className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
    {
      title: "Campaign Analytics",
      description: "Track performance and optimize your marketing campaigns",
      header: (
        <div className="flex h-full min-h-[6rem] w-full flex-1 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 items-center justify-center">
          <TrendingUp className="w-12 h-12 text-white" />
        </div>
      ),
      icon: <TrendingUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Instant Export",
      description: "Download in any format for all social platforms",
      header: (
        <div className="flex h-full min-h-[6rem] w-full flex-1 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 items-center justify-center">
          <Zap className="w-12 h-12 text-white" />
        </div>
      ),
      icon: <Zap className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Real-time Editing",
      description: "Edit and regenerate images with text prompts",
      header: (
        <div className="flex h-full min-h-[6rem] w-full flex-1 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 items-center justify-center">
          <ImageIcon className="w-12 h-12 text-white" />
        </div>
      ),
      icon: <ImageIcon className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold">Lookbook</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate("/models")}>
                Models
              </Button>
              <Button variant="ghost" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <Button onClick={() => navigate("/campaign/tier-selection")}>
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Spotlight */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-white">
        <div className="absolute inset-0 z-0">
          <BackgroundBeams className="opacity-40" />
        </div>
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20 z-10"
          fill="hsl(var(--primary))"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <Badge className="mb-6" variant="outline">
              <Star className="w-3 h-3 mr-1" />
              Supermodel Campaigns in Minutes
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-playfair leading-tight">
              <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
                Launch Your Next Ad Campaign
              </span>
              <br />
              <span className="text-foreground">With a Supermodel</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              Celebrity faces drive sales. AI makes them affordable. Generate
              supermodel campaigns in minutes—no shoots, no six-figure deals.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-lg shadow-lg"
                onClick={() => navigate("/campaign/tier-selection")}
              >
                <Rocket className="w-5 h-5 mr-2" />
                Hire a Supermodel Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg"
                onClick={() => navigate("/models")}
              >
                <Users className="w-5 h-5 mr-2" />
                Browse Models
              </Button>
            </div>
          </motion.div>

          {/* Hero Visual - Campaign Preview Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            <Card className="overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-950 dark:to-purple-950 flex items-center justify-center">
                <Camera className="w-16 h-16 text-muted-foreground" />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2">LookBook</Badge>
                <p className="text-sm text-muted-foreground">
                  Promotional Campaign
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:scale-105 transition-transform duration-300 md:-mt-8">
              <div className="aspect-[3/4] bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950 flex items-center justify-center">
                <ImageIcon className="w-16 h-16 text-muted-foreground" />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2" variant="secondary">
                  Digital Presence
                </Badge>
                <p className="text-sm text-muted-foreground">
                  Website & Social Media
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="aspect-[3/4] bg-gradient-to-br from-pink-100 to-orange-100 dark:from-pink-950 dark:to-orange-950 flex items-center justify-center">
                <Wand2 className="w-16 h-16 text-muted-foreground" />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2" variant="outline">
                  Pro Catalogue
                </Badge>
                <p className="text-sm text-muted-foreground">
                  Complete Product Line
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution Info Cards Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Problem Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full border-red-200 dark:border-red-900 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30">
              <CardHeader>
                <CardTitle className="text-2xl text-red-900 dark:text-red-100 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  The Problem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-red-800 dark:text-red-200 leading-relaxed">
                  Celebrity faces sell. Period.{" "}
                  <span className="font-bold">
                    +59% increase in purchase intent
                  </span>{" "}
                  and{" "}
                  <span className="font-bold">+4% boost in conversions</span>.
                  But at six figures per endorsement and weeks of production
                  hell, most brands are locked out of the star power that
                  actually moves product.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Solution Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full border-green-200 dark:border-green-900 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
              <CardHeader>
                <CardTitle className="text-2xl text-green-900 dark:text-green-100 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  The Solution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-green-800 dark:text-green-200 leading-relaxed">
                  <span className="font-bold">Lookbook changes that.</span> Real
                  models license their likenesses for a fee on our AI platform.
                  Brands pick a face, upload their product, and generate
                  polished ad campaigns in minutes.
                </p>
                <p className="text-base text-green-800 dark:text-green-200 leading-relaxed mt-3 font-semibold">
                  No shoots. No six-figure deals. No waiting.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Everything You Need - Fancy Hover Cards */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4" variant="outline">
            <Zap className="w-3 h-3 mr-1" />
            Production-Ready in Minutes
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-playfair bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Star Power, Zero Wait Time
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to launch supermodel campaigns without the
            Hollywood hassle
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <HoverEffect
            items={[
              {
                title: "FLUX.2 AI Generation",
                description:
                  "State-of-the-art image generation with photorealistic quality. Create stunning product photos in seconds with advanced AI technology.",
                icon: <Wand2 className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500",
              },
              {
                title: "Verified Model Marketplace",
                description:
                  "Work with professional models who consent and earn royalties. Fair compensation and ethical AI practices guaranteed.",
                icon: <Users className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500",
              },
              {
                title: "Campaign Analytics",
                description:
                  "Track performance metrics and optimize your marketing campaigns with real-time insights and detailed reports.",
                icon: <TrendingUp className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-pink-500 via-orange-500 to-yellow-500",
              },
              {
                title: "Multi-Platform Export",
                description:
                  "Generate assets optimized for Instagram, Facebook, Google Ads, and more. All formats, all platforms, instantly.",
                icon: <Zap className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-green-500 via-teal-500 to-cyan-500",
              },
              {
                title: "Real-time Editing",
                description:
                  "Edit and regenerate images with simple text prompts. Add text overlays, adjust colors, and create variants instantly.",
                icon: <Palette className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500",
              },
              {
                title: "Ethical AI Framework",
                description:
                  "Built on consent-based practices with full transparency. Models earn royalties, and all AI usage is ethically governed.",
                icon: <Shield className="w-8 h-8 text-primary" />,
                gradient:
                  "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500",
              },
            ]}
            className="max-w-7xl mx-auto"
          />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "10K+", label: "Images Generated", icon: ImageIcon },
            { value: "500+", label: "Verified Models", icon: Users },
            { value: "99.9%", label: "Uptime", icon: Rocket },
            { value: "4.9/5", label: "User Rating", icon: Star },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-3">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* BentoGrid Section - Moved Below */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-muted/30">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-playfair">
            Powerful Features at Your Fingertips
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover what makes our platform the choice of leading fashion
            brands
          </p>
        </motion.div>

        <BentoGrid>
          {bentoItems.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </section>

      {/* Features Grid - Removed, replaced by HoverEffect above */}

      {/* How It Works */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        <BackgroundBeams className="opacity-40" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-playfair">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Choose Your Tier",
                desc: "Select the perfect campaign package for your needs",
                icon: TrendingUp,
              },
              {
                step: "2",
                title: "Select Models & Products",
                desc: "Pick verified models and upload your products",
                icon: Users,
              },
              {
                step: "3",
                title: "AI Generation",
                desc: "FLUX.2 creates stunning photorealistic images",
                icon: Wand2,
              },
              {
                step: "4",
                title: "Export & Launch",
                desc: "Download optimized assets for any platform",
                icon: Zap,
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      {item.step}
                    </div>
                    <item.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription>{item.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
        >
          <Card className="bg-gradient-to-br from-primary via-purple-600 to-pink-600 border-0 text-white">
            <CardContent className="p-12 md:p-16 text-center relative z-10">
              <Badge className="mb-6 bg-white/20 text-white border-white/30">
                <Shield className="w-3 h-3 mr-1" />
                Ethical AI Technology
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-playfair">
                Ready to Transform Your Fashion Brand?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Join the future of ethical AI-powered fashion photography.
                Create stunning campaigns in minutes.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-14 px-8 text-lg"
                  onClick={() => navigate("/campaign/tier-selection")}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Create Your First Campaign
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg bg-white/10 border-white/20 text-white hover:bg-white/20"
                  onClick={() => navigate("/models")}
                >
                  Explore Models
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">ModelAI</span>
            </div>
            <p className="text-muted-foreground text-center">
              Ethical AI-Powered Fashion Photography Platform
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="outline">FLUX.2 Powered</Badge>
              <Badge variant="outline">
                <Shield className="w-3 h-3 mr-1" />
                Ethical AI
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
