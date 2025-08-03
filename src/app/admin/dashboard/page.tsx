import { getApplicants } from "@/app/actions";
import ApplicantsTable from "@/components/ApplicantsTable";
import Header from "@/components/Header";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth-token');

  if (!authToken || authToken.value !== 'super-secret-admin-token') {
    redirect('/admin');
  }

  const applicants = await getApplicants();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 md:p-8 lg:p-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold font-headline mb-2">Applicants Dashboard</h1>
          <p className="text-muted-foreground mb-6">View and manage all volunteer and intern registrations.</p>
          <ApplicantsTable applicants={applicants} />
        </div>
      </main>
    </div>
  );
}
