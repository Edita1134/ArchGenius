'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface DiagramDisplayProps {
    title: string;
    icon: React.ElementType;
    diagram: string | null | undefined;
    isLoading: boolean;
}

mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
        background: '#ffffff',
        primaryColor: '#f0f4f8',
        primaryTextColor: '#1e293b',
        primaryBorderColor: '#e2e8f0',
        lineColor: '#64748b',
        textColor: '#0f172a',
        secondaryColor: '#e2e8f0',
        tertiaryColor: '#f8fafc',
    }
});


export function DiagramDisplay({ title, icon: Icon, diagram, isLoading }: DiagramDisplayProps) {
    const mermaidRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (diagram && mermaidRef.current) {
            try {
                mermaid.render('graphDiv-' + title.replace(/\s+/g, '-').toLowerCase(), diagram, (svgCode) => {
                    if (mermaidRef.current) {
                      mermaidRef.current.innerHTML = svgCode;
                    }
                }).catch(e => {
                    console.error('Mermaid rendering error:', e);
                    if (mermaidRef.current) {
                        mermaidRef.current.innerHTML = `<pre class="text-left p-4 bg-secondary/30 rounded-md"><code>${diagram}</code></pre>`;
                    }
                });
            } catch (error) {
                console.error('Mermaid rendering error:', error);
                if (mermaidRef.current) {
                    mermaidRef.current.innerHTML = `<pre class="text-left p-4 bg-secondary/30 rounded-md"><code>${diagram}</code></pre>`;
                }
            }
        }
    }, [diagram, title]);
    
    return (
        <Card className="shadow-lg border-border/60 bg-card">
            <CardHeader className="flex flex-row items-center gap-4 p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">{title}</CardTitle>
            </CardHeader>
            <CardContent className="min-h-[400px] flex items-center justify-center p-6 pt-0">
                {isLoading ? (
                    <div className="space-y-4 w-full p-4">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-[80%]" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-[90%]" />
                        <Skeleton className="h-8 w-[60%]" />
                    </div>
                ) : diagram ? (
                    <div ref={mermaidRef} className="w-full flex justify-center mermaid-diagram"></div>
                ) : (
                    <p className="text-muted-foreground text-center py-12 px-4 text-lg">
                        Enter a repository URL and click &quot;Analyze&quot; to generate this diagram.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
