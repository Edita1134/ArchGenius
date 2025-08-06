
'use client';

import { useState, useTransition } from 'react';
import { Github, Loader2, BarChart, Route, Share2, Database, Network } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { analyzeRepository, type DiagramResults } from '@/app/actions';
import { DiagramDisplay } from './diagram-display';

const FormSchema = z.object({
  repoUrl: z.string().url({ message: 'Please enter a valid URL.' }).min(1, 'GitHub URL is required.'),
});

export default function ArchGeniusApp() {
  const [isPending, startTransition] = useTransition();
  const [diagrams, setDiagrams] = useState<DiagramResults | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      repoUrl: '',
    },
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    setDiagrams(null);
    startTransition(async () => {
      const result = await analyzeRepository(data.repoUrl);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Analysis Error',
          description: result.error,
        });
        setDiagrams(null);
      } else {
        setDiagrams(result);
        toast({
          title: 'Analysis Complete',
          description: 'All diagrams have been generated successfully.',
        });
      }
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <Card className="shadow-lg border-border/40 bg-card overflow-hidden">
        <CardHeader className="text-center p-8 bg-secondary/30">
          <CardTitle className="text-4xl font-extrabold tracking-tight">Generate Architecture Diagrams</CardTitle>
          <CardDescription className="text-lg text-muted-foreground pt-2 max-w-2xl mx-auto">
            Enter a public GitHub repository URL to visualize its architecture, data flows, and more using AI.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-center gap-4 max-w-3xl mx-auto">
              <FormField
                control={form.control}
                name="repoUrl"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="sr-only">GitHub Repository URL</FormLabel>
                    <div className="relative">
                      <Github className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <FormControl>
                        <Input
                          placeholder="https://github.com/user/repo"
                          className="pl-12 h-14 text-base"
                          {...field}
                          disabled={isPending}
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="pt-2" />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full sm:w-auto h-14 px-10 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-all duration-200 flex-shrink-0">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Tabs defaultValue="data-flow" className="w-full">
        <div className="flex justify-center">
            <TabsList className="grid w-full max-w-3xl grid-cols-2 sm:grid-cols-5 bg-muted h-auto p-2 rounded-lg">
                <TabsTrigger value="data-flow" className="py-3 text-base">
                    <BarChart className="mr-2 h-5 w-5" />
                    Data Flow
                </TabsTrigger>
                <TabsTrigger value="user-flow" className="py-3 text-base">
                    <Route className="mr-2 h-5 w-5" />
                    User Flow
                </TabsTrigger>
                <TabsTrigger value="system-architecture" className="py-3 text-base">
                    <Share2 className="mr-2 h-5 w-5" />
                    System Arch
                </TabsTrigger>
                <TabsTrigger value="database-schema" className="py-3 text-base">
                    <Database className="mr-2 h-5 w-5" />
                    DB Schema
                </TabsTrigger>
                <TabsTrigger value="api-interaction" className="py-3 text-base">
                    <Network className="mr-2 h-5 w-5" />
                    API Interaction
                </TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="data-flow" className="mt-6">
          <DiagramDisplay
            title="Data Flow Diagram"
            icon={BarChart}
            diagram={diagrams?.dataFlow?.diagram}
            isLoading={isPending && !diagrams}
          />
        </TabsContent>
        <TabsContent value="user-flow" className="mt-6">
          <DiagramDisplay
            title="User Flow Diagram"
            icon={Route}
            diagram={diagrams?.userFlow?.diagram}
            isLoading={isPending && !diagrams}
          />
        </TabsContent>
        <TabsContent value="system-architecture" className="mt-6">
          <DiagramDisplay
            title="System Architecture Diagram"
            icon={Share2}
            diagram={diagrams?.systemArchitecture?.diagram}
            isLoading={isPending && !diagrams}
          />
        </TabsContent>
        <TabsContent value="database-schema" className="mt-6">
          <DiagramDisplay
            title="Database Schema Diagram"
            icon={Database}
            diagram={diagrams?.databaseSchema?.diagram}
            isLoading={isPending && !diagrams}
          />
        </TabsContent>
        <TabsContent value="api-interaction" className="mt-6">
          <DiagramDisplay
            title="API Interaction Diagram"
            icon={Network}
            diagram={diagrams?.apiInteraction?.diagram}
            isLoading={isPending && !diagrams}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
