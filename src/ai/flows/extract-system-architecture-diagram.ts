'use server';

/**
 * @fileOverview Generates a high-level system architecture diagram from a codebase.
 *
 * - extractSystemArchitectureDiagram - A function that generates the system architecture diagram.
 * - ExtractSystemArchitectureDiagramInput - The input type for the extractSystemArchitectureDiagram function.
 * - ExtractSystemArchitectureDiagramOutput - The return type for the extractSystemArchitectureDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractSystemArchitectureDiagramInputSchema = z.object({
  codebaseDescription: z
    .string()
    .describe('A description of the codebase to analyze.'),
  relevantContext: z.string().describe('Additional context for the codebase.'),
});
export type ExtractSystemArchitectureDiagramInput = z.infer<
  typeof ExtractSystemArchitectureDiagramInputSchema
>;

const ExtractSystemArchitectureDiagramOutputSchema = z.object({
  diagram: z
    .string()
    .describe(
      'A high-level system architecture diagram in raw Mermaid.js format, starting with "graph TD".'
    ),
});
export type ExtractSystemArchitectureDiagramOutput = z.infer<
  typeof ExtractSystemArchitectureDiagramOutputSchema
>;

export async function extractSystemArchitectureDiagram(
  input: ExtractSystemArchitectureDiagramInput
): Promise<ExtractSystemArchitectureDiagramOutput> {
  return extractSystemArchitectureDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractSystemArchitectureDiagramPrompt',
  input: {schema: ExtractSystemArchitectureDiagramInputSchema},
  output: {schema: ExtractSystemArchitectureDiagramOutputSchema},
  prompt: `You are a solution architect tasked with creating a system architecture diagram from a given codebase description and context.

  Description: {{{codebaseDescription}}}
  Context: {{{relevantContext}}}

  Based on this information, generate a high-level system architecture diagram that clearly outlines the main components, their interactions, and the overall structure of the system.
  The diagram should be easy to understand and suitable for presentation to stakeholders.
  The diagram must be returned in raw Mermaid.js format, starting with "graph TD" and without any markdown formatting.
  Consider architectural patterns, key technologies, and deployment considerations when creating the diagram.

  Diagram:`,
});

const extractSystemArchitectureDiagramFlow = ai.defineFlow(
  {
    name: 'extractSystemArchitectureDiagramFlow',
    inputSchema: ExtractSystemArchitectureDiagramInputSchema,
    outputSchema: ExtractSystemArchitectureDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
