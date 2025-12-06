
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { Competition } from '@/lib/types';

interface PendingApprovalsProps {
    posts: Competition[];
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
}

export function PendingApprovals({ posts, onApprove, onReject }: PendingApprovalsProps) {
    if (posts.length === 0) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                    <CheckCircle className="w-16 h-16 text-muted-foreground/50 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">All Clear!</h3>
                    <p className="text-muted-foreground">No pending posts to review</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-4">
            {posts.map((post) => (
                <div key={post.id} className="bg-black rounded-lg border border-gray-800 overflow-hidden shadow-xl font-mono text-sm my-6">
                    {/* Terminal Header */}
                    <div className="bg-zinc-900 px-4 py-2 flex items-center justify-between border-b border-gray-800">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            <span className="ml-3 text-xs text-zinc-500">competition_data.json</span>
                        </div>
                        <div className="text-xs text-zinc-600">READ-ONLY</div>
                    </div>

                    {/* Terminal Content */}
                    <div className="p-6 text-orange-500 space-y-1">
                        <div><span className="text-purple-400">const</span> <span className="text-yellow-400">event</span> = <span className="text-white">{'{'}</span></div>

                        <div className="pl-4">
                            <span className="text-cyan-400">title</span>: <span className="text-green-400">"{post.title}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">domain</span>: <span className="text-green-400">"{post.domain}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">location</span>: <span className="text-green-400">"{post.location}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">summary</span>: <span className="text-green-400">"{post.summary}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">teamSize</span>: <span className="text-green-400">"{post.teamSize}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">deadline</span>: <span className="text-green-400">"{new Date(post.deadline).toLocaleDateString()}"</span>,
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">link</span>: <a href={post.registrationLink} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline underline-offset-4">"{post.registrationLink}"</a>
                        </div>

                        <div><span className="text-white">{'}'}</span>;</div>

                        {/* Terminal Actions */}
                        <div className="mt-6 pt-4 border-t border-gray-800/50 flex gap-4">
                            <button
                                onClick={() => onApprove(post.id)}
                                className="flex-1 bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 border border-orange-500/50 px-4 py-2 rounded transition-colors flex items-center justify-center gap-2 group"
                            >
                                <span className="text-xs group-hover:animate-pulse">▶</span> git push origin master
                            </button>
                            <button
                                onClick={() => onReject(post.id)}
                                className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 px-4 py-2 rounded transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="text-xs">✕</span> rm -rf competition
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
