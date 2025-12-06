
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link as LinkIcon, RefreshCw, Trash2 } from 'lucide-react';

interface AdminActionsProps {
    scrapeUrl: string;
    onScrapeUrlChange: (url: string) => void;
    onScrape: () => void;
    onClearDemoData: () => void;
    loading: boolean;
}

export function AdminActions({
    scrapeUrl,
    onScrapeUrlChange,
    onScrape,
    onClearDemoData,
    loading
}: AdminActionsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Web Scraping</CardTitle>
                    <CardDescription>
                        Fetch competitions from a specific URL
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <div className="relative">
                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="https://devfolio.co/hackathons"
                                className="pl-9"
                                value={scrapeUrl}
                                onChange={(e) => onScrapeUrlChange(e.target.value)}
                            />
                        </div>
                        <Button
                            onClick={onScrape}
                            disabled={loading}
                            className="w-full"
                        >
                            {loading ? (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                    Scraping...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Scrape URL
                                </>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Demo Data</CardTitle>
                    <CardDescription>
                        Remove all demo posts and competitions
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        onClick={onClearDemoData}
                        disabled={loading}
                        variant="destructive"
                        className="w-full"
                    >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear Demo Data
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
