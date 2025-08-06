'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface DiagramDisplayProps {
    title: string;
    icon: React.ElementType;
    diagram: string | null | undefined;
    isLoading: boolean;
}

const DiagramRenderer = ({ diagram, title }: { diagram: string; title: string }) => {
    const mermaidRef = useRef<HTMLDivElement>(null);
    const [rendered, setRendered] = useState(false);
    const [error, setError] = useState<string | null>(null);
  
    useEffect(() => {
      const initMermaid = async () => {
        if (diagram && mermaidRef.current) {
          setRendered(false);
          setError(null);
          mermaidRef.current.innerHTML = ''; // Clear previous diagram
  
          try {
            const computedStyle = getComputedStyle(document.documentElement);
            const getVar = (name: string) => `hsl(${computedStyle.getPropertyValue(name).trim()})`;
  
            mermaid.initialize({
              startOnLoad: false,
              theme: 'base',
              themeVariables: {
                background: getVar('--card'),
                primaryColor: getVar('--primary'),
                primaryTextColor: getVar('--primary-foreground'),
                primaryBorderColor: getVar('--border'),
                lineColor: getVar('--primary'),
                textColor: getVar('--foreground'),
                secondaryColor: getVar('--secondary'),
                tertiaryColor: getVar('--muted'),
              }
            });
  
            const graphId = 'graphDiv-' + title.replace(/\s+/g, '-').toLowerCase();
            const { svg } = await mermaid.render(graphId, diagram);
  
            if (mermaidRef.current) {
              mermaidRef.current.innerHTML = svg;
              setRendered(true);
            }
          } catch (e: any) {
            console.error('Caught Mermaid rendering error:', e);
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(`Could not render diagram. The diagram code might be invalid. Error: ${errorMessage}`);
            if (mermaidRef.current) {
                mermaidRef.current.innerHTML = `<pre class="text-left p-4 bg-secondary/30 rounded-md whitespace-pre-wrap"><code>${diagram}</code></pre>`;
                setRendered(true);
            }
          }
        }
      };
  
      initMermaid();
    }, [diagram, title]);
  
    if (error) {
        return (
            <div className="text-destructive text-center py-12 px-4 text-lg w-full">
                <p>{error.split('Error:')[0]}</p>
                {error.split('Error:')[1] && <p className="text-sm text-muted-foreground mt-2">Details: {error.split('Error:')[1]}</p>}
            </div>
        );
    }
  
    return (
        <div ref={mermaidRef} className="w-full flex justify-center mermaid-diagram">
            {!rendered && <div className="text-muted-foreground">Rendering diagram...</div>}
        </div>
    );
};
  

export function DiagramDisplay({ title, icon: Icon, diagram, isLoading }: DiagramDisplayProps) {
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
                    <DiagramRenderer key={diagram} diagram={diagram} title={title} />
                ) : (
                    <p className="text-muted-foreground text-center py-12 px-4 text-lg">
                        Enter a repository URL and click &quot;Analyze&quot; to generate this diagram.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}