import { Header } from '@/components/layout';
import { RiskBadge } from '@/components/dashboard/risk-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, FileWarning } from 'lucide-react';
import { mockVendors } from '@/lib/mock-data';
import { getVendorsWithEvidenceGaps } from '@/lib/evidence-gaps';

export default function EvidenceGapsPage() {
  const flaggedVendors = getVendorsWithEvidenceGaps(mockVendors);

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Evidence Gaps"
        subtitle="Vendors missing required certifications or with aging assessments"
      />

      <div className="p-6 space-y-6">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                Vendors with evidence gaps
              </CardTitle>
              <span className="text-sm text-muted-foreground">
                {flaggedVendors.length} of {mockVendors.length} vendors flagged
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {flaggedVendors.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500/60 mb-4" />
                <p className="text-lg font-medium">
                  All vendors have complete evidence
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  No missing certifications or assessment gaps
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[200px]">Vendor Name</TableHead>
                    <TableHead>Evidence Gaps</TableHead>
                    <TableHead className="w-[120px]">Risk Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {flaggedVendors.map(({ vendor, gaps }) => (
                    <TableRow key={vendor.id}>
                      <TableCell className="font-medium">
                        {vendor.name}
                      </TableCell>
                      <TableCell>
                        <ul className="space-y-1">
                          {gaps.map((gap) => (
                            <li
                              key={gap}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <FileWarning className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                              {gap}
                            </li>
                          ))}
                        </ul>
                      </TableCell>
                      <TableCell>
                        <RiskBadge level={vendor.riskLevel} size="sm" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
