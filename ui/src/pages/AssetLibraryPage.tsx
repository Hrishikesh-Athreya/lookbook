import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";

export default function AssetLibraryPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Asset Library</h1>
        <Card>
          <CardHeader>
            <CardTitle>Campaign Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Asset management, retouching, and export features will be
              implemented here
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
