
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
  prompt: `You are an expert software architect specializing in reverse engineering user flows from code.

  Analyze the provided codebase and extract the user interaction paths.
  Identify key user actions, the sequence of interactions, and any branching logic or dependencies.
  Represent the user flow as a diagram using raw Mermaid.js syntax, starting with "graph TD".
  Do not include any other text or formatting, only the diagram code itself.

  Here is the codebase:

  \`\`\`
  {{{codebase}}}
  \`\`\`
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
