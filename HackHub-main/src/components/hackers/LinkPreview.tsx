"use client";

import { ExternalLink } from "lucide-react";

interface LinkPreviewProps {
    url: string;
}

export function LinkPreview({ url }: LinkPreviewProps) {
    // In a real app, this would fetch OpenGraph data.
    // For this mock, we'll generate static preview data based on the URL domain.

    const getDomain = (url: string) => {
        try {
            return new URL(url).hostname.replace('www.', '');
        } catch {
            return url;
        }
    };

    const domain = getDomain(url);

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 mb-1 group"
        >
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden transition-all group-hover:border-zinc-700 group-hover:bg-zinc-900/40">
                <div className="flex">
                    <div className="w-1 bg-orange-500/50 group-hover:bg-orange-500 transition-colors" />
                    <div className="p-3">
                        <div className="text-xs text-zinc-500 mb-1 flex items-center gap-1 font-mono">
                            {domain} <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="text-sm text-zinc-300 group-hover:text-blue-400 group-hover:underline transition-colors line-clamp-1 font-medium">
                            {url}
                        </div>
                        <div className="text-xs text-zinc-600 mt-1 line-clamp-2">
                            Click to view external resource. Link preview metadata would be fetched here in a production environment.
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
}
