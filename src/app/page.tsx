import { Bot } from 'lucide-react';
import ArchGeniusApp from '@/components/arch-genius-app';
import { Toaster } from "@/components/ui/toaster";


export default function Home() {
  return (
    <div className="min-h-screen bg-secondary text-foreground flex flex-col">
      <header className="py-4 border-b border-border/40 shadow-sm bg-background/95 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-center sm:justify-start gap-3 px-4">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-md">
            <Bot className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tighter">ArchGenius</h1>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <ArchGeniusApp />
      </main>
      <footer className="py-6 border-t border-border/40 mt-12 bg-background">
          <div className="container mx-auto text-center text-muted-foreground text-sm px-4">
            Powered by GenAI. Designed for developers.
          </div>
      </footer>
      <Toaster />
    </div>
  );
}
