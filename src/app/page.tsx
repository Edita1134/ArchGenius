import { Bot } from 'lucide-react';
import ArchGeniusApp from '@/components/arch-genius-app';
import { Toaster } from "@/components/ui/toaster";


export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="py-4 border-b shadow-sm bg-card sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-center sm:justify-start gap-3 px-4">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-headline">ArchGenius</h1>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <ArchGeniusApp />
      </main>
      <footer className="py-4 border-t mt-8 bg-card/50">
          <div className="container mx-auto text-center text-muted-foreground text-sm px-4">
            Powered by GenAI. Designed for developers.
          </div>
      </footer>
      <Toaster />
    </div>
  );
}
