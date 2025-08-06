'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface DiagramDisplayProps {
    title: string;
    icon: React.ElementType;
    diagram: string | null | undefined;
    isLoading: boolean;
}

export function DiagramDisplay({ title, icon: Icon, diagram, isLoading }: DiagramDisplayProps) {
    return (
        <Card className="shadow-lg border-border/60 bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4 p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">{title}</CardTitle>
            </CardHeader>
            <CardContent className="min-h-[300px] flex items-center justify-center p-6 pt-0">
                {isLoading ? (
                    <div className="space-y-4 w-full p-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-[80%]" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-[90%]" />
                        <Skeleton className="h-6 w-[60%]" />
                    </div>
                ) : diagram ? (
                    <pre className="bg-muted/50 p-6 rounded-lg overflow-x-auto text-sm w-full font-mono leading-relaxed">
                        <code>{diagram}</code>
                    </pre>
                ) : (
                    <p className="text-muted-foreground text-center py-12 px-4 text-lg">
                        Enter a repository URL and click &quot;Analyze&quot; to generate this diagram.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
