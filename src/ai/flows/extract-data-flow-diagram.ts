
'use server';
/**
 * @fileOverview Data flow diagram extraction AI agent.
 *
 * - extractDataFlowDiagram - A function that handles the data flow diagram extraction process.
 * - ExtractDataFlowDiagramInput - The input type for the extractDataFlowDiagram function.
 * - ExtractDataFlowDiagramOutput - The return type for the extractDataFlowDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractDataFlowDiagramInputSchema = z.object({
  repoUrl: z.string().url().describe('The URL of the GitHub repository.'),
});
export type ExtractDataFlowDiagramInput = z.infer<typeof ExtractDataFlowDiagramInputSchema>;

const ExtractDataFlowDiagramOutputSchema = z.object({
  diagram: z.string().describe('The data flow diagram in raw Mermaid.js format, starting with "graph TD".'),
});
export type ExtractDataFlowDiagramOutput = z.infer<typeof ExtractDataFlowDiagramOutputSchema>;

export async function extractDataFlowDiagram(input: ExtractDataFlowDiagramInput): Promise<ExtractDataFlowDiagramOutput> {
  return extractDataFlowDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractDataFlowDiagramPrompt',
  input: {schema: ExtractDataFlowDiagramInputSchema},
  output: {schema: ExtractDataFlowDiagramOutputSchema},
  prompt: `You are an expert software architect.
Generate a likely Data Flow Diagram based on the following GitHub repository URL.
Use the repository name and your knowledge of common software patterns to infer the architecture.
The diagram must be in raw Mermaid.js format and must start with "graph TD".
Do not include any other text, comments, or markdown formatting.

Repository URL:
{{repoUrl}}

Example of a valid diagram:
graph TD
    A[User] --> B(Browser)
    B --> C(API Server)
    C --> D{Data Processing}
    D --> E[Database]
    C --> F[Cache]
`,
});

const extractDataFlowDiagramFlow = ai.defineFlow(
  {
    name: 'extractDataFlowDiagramFlow',
    inputSchema: ExtractDataFlowDiagramInputSchema,
    outputSchema: ExtractDataFlowDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
