import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import CampaignBuilderPage from "./pages/CampaignBuilderPage";
import CampaignDashboardPage from "./pages/CampaignDashboardPage";
import ModelMarketplacePage from "./pages/ModelMarketplacePage";
import AssetLibraryPage from "./pages/AssetLibraryPage";
import RoyaltyDashboardPage from "./pages/RoyaltyDashboardPage";
import { TierSelectionPage } from "./pages/TierSelectionPage";
import { ModelSelectionPage } from "./pages/ModelSelectionPageNew";
import { ProductUploadPage } from "./pages/ProductUploadPageNew";
import { PosterDesignPage } from "./pages/PosterDesignPage";
import { GeneratingPage } from "./pages/GeneratingPage";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<CampaignDashboardPage />} />

        {/* New Campaign Flow */}
        <Route
          path="/campaign/tier-selection"
          element={<TierSelectionPage />}
        />
        <Route
          path="/campaign/model-selection"
          element={<ModelSelectionPage />}
        />
        <Route
          path="/campaign/product-upload"
          element={<ProductUploadPage />}
        />
        <Route path="/campaign/poster-design" element={<PosterDesignPage />} />
        <Route path="/campaign/generating" element={<GeneratingPage />} />

        {/* Old routes for backwards compatibility */}
        <Route path="/campaign/new" element={<CampaignBuilderPage />} />
        <Route path="/campaign/:id/edit" element={<CampaignBuilderPage />} />

        <Route path="/models" element={<ModelMarketplacePage />} />
        <Route path="/assets" element={<AssetLibraryPage />} />
        <Route path="/royalties" element={<RoyaltyDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
