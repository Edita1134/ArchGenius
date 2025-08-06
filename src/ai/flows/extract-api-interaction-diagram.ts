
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
  repoLink: z.string().describe('The link to the GitHub repository.'),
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
Generate an API interaction diagram for a standard web application.
The diagram must be in raw Mermaid.js format and must start with "graph TD".
Do not include any other text, comments, or markdown formatting.

Example of a valid diagram:
graph TD
    A[Client] -->|Request| B(API Gateway)
    B --> C{Authentication}
    C -->|Valid| D(User Service)
    C -->|Invalid| A
    B --> E(Product Service)
    B --> F(Order Service)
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
