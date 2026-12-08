import Link from 'next/link';
import { Header } from '@/components/layout';
import { RiskBadge } from '@/components/dashboard/risk-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, FileWarning, ShieldX } from 'lucide-react';
import { getMockVendorById } from '@/lib/mock-data';
import { getEvidenceGaps } from '@/lib/evidence-gaps';

interface VendorDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function VendorDetailPage({ params }: VendorDetailPageProps) {
  const { id } = await params;
  const vendor = getMockVendorById(id);
  const gaps = vendor ? getEvidenceGaps(vendor) : [];

  return (
    <div className="min-h-screen bg-background">
      <Header
        title={vendor ? vendor.name : 'Vendor not found'}
        subtitle={vendor ? vendor.serviceType : undefined}
      />

      <div className="p-6 space-y-6">
        {!vendor ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <ShieldX className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="text-lg font-medium">Vendor not found</p>
              <p className="text-sm text-muted-foreground mt-1">
                No vendor exists with id {id}
              </p>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/vendors">Back to vendors</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <RiskBadge level={vendor.riskLevel} size="md" />
              <Button variant="outline" size="sm" asChild>
                <Link href="/vendors">Back to vendors</Link>
              </Button>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">
                  Evidence Gaps
                </CardTitle>
              </CardHeader>
              <CardContent>
                {gaps.length === 0 ? (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    No gaps — all evidence complete
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {gaps.map((gap) => (
                      <li
                        key={gap}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        {gap}
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
