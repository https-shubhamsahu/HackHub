
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link as LinkIcon, Plus } from 'lucide-react';
import Link from 'next/link';

interface AdminOverviewProps {
    pendingCount: number;
}

export function AdminOverview({ pendingCount }: AdminOverviewProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">{pendingCount}</div>
                    <p className="text-xs text-muted-foreground">Scraped competitions</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Button asChild className="w-full" size="sm">
                        <Link href="/admin/create-tsec-post">
                            <Plus className="w-4 h-4 mr-2" />
                            New TSEC Post
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
