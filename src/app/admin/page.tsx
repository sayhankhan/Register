import AdminLogin from "@/components/AdminLogin";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function AdminLoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary rounded-full p-3 w-fit">
                    <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
              <CardTitle className="text-2xl font-headline mt-4">Admin Access</CardTitle>
              <CardDescription>Please enter your credentials to view the applicants dashboard.</CardDescription>
            </CardHeader>
            <CardContent>
              <AdminLogin />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
