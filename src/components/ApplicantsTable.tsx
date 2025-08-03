"use client";

import { useState } from "react";
import type { Applicant } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Download, Search } from "lucide-react";

export default function ApplicantsTable({ applicants }: { applicants: Applicant[] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredApplicants = applicants.filter((applicant) =>
    Object.values(applicant).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const exportToCsv = () => {
    const headers = ["Full Name", "Email", "Phone", "Age", "Availability", "Area of Interest", "Resume", "Submission Date"];
    const csvRows = [
      headers.join(","),
      ...filteredApplicants.map((applicant) =>
        [
          `"${applicant.fullName}"`,
          `"${applicant.email}"`,
          `"${applicant.phone}"`,
          applicant.age,
          `"${applicant.availability}"`,
          `"${applicant.areaOfInterest}"`,
          `"${applicant.resumeFilename}"`,
          `"${new Date(applicant.submissionDate).toLocaleString()}"`,
        ].join(",")
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "applicants.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Applicants</CardTitle>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
          <div className="relative w-full md:w-1/3">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search applicants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={exportToCsv} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Area of Interest</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead>Submission Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplicants.length > 0 ? (
                filteredApplicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell className="font-medium">{applicant.fullName}</TableCell>
                    <TableCell>{applicant.email}</TableCell>
                    <TableCell>{applicant.phone}</TableCell>
                    <TableCell>{applicant.areaOfInterest}</TableCell>
                    <TableCell>{applicant.availability}</TableCell>
                    <TableCell>{new Date(applicant.submissionDate).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24">
                    No applicants found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
