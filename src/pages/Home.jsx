import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card.jsx";
import { Button } from "../components/ui/button.jsx";

export default function Home(){
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader><CardTitle>Welcome</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-gray-600">Try the customer flow to request a ride, or the driver flow to confirm and start rides.</p>
          <div className="flex gap-2">
            <Link to="/customer/auth"><Button variant="outline">Customer</Button></Link>
            <Link to="/driver/dashboard"><Button>Driver</Button></Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
