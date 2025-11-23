import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";

export default function CampaignCompositionStep() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Campaign Composition</h2>
        <p className="text-gray-600">
          Arrange and compose your campaign scenes (Advanced canvas editor)
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Canvas Composer</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">
              Canvas editor will be implemented here
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
