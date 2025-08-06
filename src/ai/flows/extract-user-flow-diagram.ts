
'use server';

/**
 * @fileOverview Extracts user interaction paths from the codebase to visualize user flows.
 *
 * - extractUserFlowDiagram - A function that handles the extraction of the user flow diagram.
 * - ExtractUserFlowDiagramInput - The input type for the extractUserFlowDiagram function.
 * - ExtractUserFlowDiagramOutput - The return type for the extractUserFlowDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractUserFlowDiagramInputSchema = z.object({
  codebase: z
    .string()
    .describe('The codebase to analyze, as a string.'),
});
export type ExtractUserFlowDiagramInput = z.infer<
  typeof ExtractUserFlowDiagramInputSchema
>;

const ExtractUserFlowDiagramOutputSchema = z.object({
  diagram: z
    .string()
    .describe('The user flow diagram, in raw Mermaid.js format, starting with "graph TD".'),
});
export type ExtractUserFlowDiagramOutput = z.infer<
  typeof ExtractUserFlowDiagramOutputSchema
>;

export async function extractUserFlowDiagram(
  input: ExtractUserFlowDiagramInput
): Promise<ExtractUserFlowDiagramOutput> {
  return extractUserFlowDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractUserFlowDiagramPrompt',
  input: {schema: ExtractUserFlowDiagramInputSchema},
  output: {schema: ExtractUserFlowDiagramOutputSchema},
  prompt: `You are an expert software architect.
  Generate a user flow diagram for a typical web application.
  The diagram must be in raw Mermaid.js format and must start with "graph TD".
  Do not include any other text, comments, or markdown formatting.

  Example of a valid diagram:
  graph TD
      A[Start] --> B(Visit Homepage)
      B --> C{User Logged In?}
      C -- Yes --> D[Dashboard]
      C -- No --> E[Login Page]
      E --> F(Submit Credentials)
      F --> D
      D --> G[Logout]
      G --> B
  `,
});

const extractUserFlowDiagramFlow = ai.defineFlow(
  {
    name: 'extractUserFlowDiagramFlow',
    inputSchema: ExtractUserFlowDiagramInputSchema,
    outputSchema: ExtractUserFlowDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
