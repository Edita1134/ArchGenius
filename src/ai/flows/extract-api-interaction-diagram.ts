
'use server';
/**
 * @fileOverview API interaction diagram extraction AI agent.
 *
 * - extractApiInteractionDiagram - A function that handles the API interaction diagram extraction process.
 * - ExtractApiInteractionDiagramInput - The input type for the extractApiInteractionDiagram function.
 * - ExtractApiInteractionDiagramOutput - The return type for the extractApiInteractionDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractApiInteractionDiagramInputSchema = z.object({
  repoUrl: z.string().url().describe('The URL of the GitHub repository.'),
});
export type ExtractApiInteractionDiagramInput = z.infer<typeof ExtractApiInteractionDiagramInputSchema>;

const ExtractApiInteractionDiagramOutputSchema = z.object({
  diagram: z.string().describe('The API interaction diagram in raw Mermaid.js format, starting with "graph TD".'),
});
export type ExtractApiInteractionDiagramOutput = z.infer<typeof ExtractApiInteractionDiagramOutputSchema>;

export async function extractApiInteractionDiagram(input: ExtractApiInteractionDiagramInput): Promise<ExtractApiInteractionDiagramOutput> {
  return extractApiInteractionDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractApiInteractionDiagramPrompt',
  input: {schema: ExtractApiInteractionDiagramInputSchema},
  output: {schema: ExtractApiInteractionDiagramOutputSchema},
  prompt: `You are an expert software architect.
Generate a likely API interaction diagram based on the following GitHub repository URL.
Use the repository name and your knowledge of common software patterns to infer the architecture.
The diagram must be in raw Mermaid.js format and must start with "graph TD".
Do not include any other text, comments, or markdown formatting.

Repository URL:
{{repoUrl}}

Example of a valid diagram:
graph TD
    A[Client] --> B(API Gateway)
    B --> C{Auth Service}
    B --> D[Product Service]
    B --> E[Order Service]
    D --> F(Product DB)
    E --> G(Order DB)
`,
});

const extractApiInteractionDiagramFlow = ai.defineFlow(
  {
    name: 'extractApiInteractionDiagramFlow',
    inputSchema: ExtractApiInteractionDiagramInputSchema,
    outputSchema: ExtractApiInteractionDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
