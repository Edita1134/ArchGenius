'use client';

import { useState, useTransition } from 'react';
import { Github, Loader2, BarChart, Route, Share2 } from 'lucide-react';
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
          description: 'Diagrams have been generated successfully.',
        });
      }
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      <Card className="shadow-lg border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Generate Architecture Diagrams</CardTitle>
          <CardDescription>
            Enter a public GitHub repository URL to visualize its architecture with AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-start gap-4 max-w-2xl mx-auto">
              <FormField
                control={form.control}
                name="repoUrl"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="sr-only">GitHub Repository URL</FormLabel>
                    <div className="relative">
                      <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <FormControl>
                        <Input
                          placeholder="https://github.com/user/repo"
                          className="pl-10 h-12 text-base"
                          {...field}
                          disabled={isPending}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full sm:w-auto h-12 px-8 text-base bg-accent hover:bg-accent/90">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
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
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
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
            System Architecture
          </TabsTrigger>
        </TabsList>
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
      </Tabs>
    </div>
  );
}
