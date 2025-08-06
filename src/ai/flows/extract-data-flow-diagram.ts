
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
  repoLink: z.string().describe('The link to the GitHub repository.'),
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
  prompt: `You are an expert software architect specializing in data flow diagrams.

You will analyze the code in the provided GitHub repository and extract the data flow.

Generate a diagram representing the flow of data through the system, including data sources, transformations, and destinations. The diagram must be in raw Mermaid.js format, starting with "graph TD".
Do not include any other text or formatting, only the diagram code itself.

Repository Link: {{{repoLink}}}`,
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
