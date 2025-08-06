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
        <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center gap-3">
                <Icon className="w-8 h-8 text-accent" />
                <CardTitle className="text-2xl font-headline">{title}</CardTitle>
            </CardHeader>
            <CardContent className="min-h-[200px] flex items-center justify-center">
                {isLoading ? (
                    <div className="space-y-4 w-full p-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[80%]" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-[90%]" />
                        <Skeleton className="h-4 w-[60%]" />
                    </div>
                ) : diagram ? (
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm w-full">
                        <code>{diagram}</code>
                    </pre>
                ) : (
                    <p className="text-muted-foreground text-center py-8 px-4">
                        Enter a repository URL and click &quot;Analyze&quot; to generate this diagram.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
