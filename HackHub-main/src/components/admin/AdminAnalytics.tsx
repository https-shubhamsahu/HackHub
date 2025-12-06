
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';

export function AdminAnalytics() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Analytics Overview
                </CardTitle>
                <CardDescription>
                    Mock analytics data for demonstration
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div className="p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary">1,234</div>
                        <div className="text-sm text-muted-foreground">Total Users</div>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary">56</div>
                        <div className="text-sm text-muted-foreground">Active Competitions</div>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary">89%</div>
                        <div className="text-sm text-muted-foreground">Engagement Rate</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
