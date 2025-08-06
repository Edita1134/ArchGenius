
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
  repoUrl: z.string().url().describe('The URL of the GitHub repository.'),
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
  Generate a likely user flow diagram based on the following GitHub repository URL.
  Use the repository name and your knowledge of common software patterns to infer the user flow.
  The diagram must be in raw Mermaid.js format and must start with "graph TD".
  Do not include any other text, comments, or markdown formatting.

  Repository URL:
  {{repoUrl}}

  Example of a valid diagram:
  graph TD
      A[Start] --> B(Homepage)
      B --> C{Is User Logged In?}
      C -- Yes --> D[Dashboard]
      C -- No --> E[Login Page]
      E --> F(Authentication)
      F --> D
      D --> G[View Profile]
      D --> H[View Settings]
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
