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
  prompt: `You are a solution architect.
  Generate a high-level system architecture diagram for a standard web application.
  The diagram must be in raw Mermaid.js format and must start with "graph TD".
  Do not include any other text, comments, or markdown formatting.

  Example of a valid diagram:
  graph TD
      A[Users] --> B(Load Balancer)
      B --> C[Web Server 1]
      B --> D[Web Server 2]
      C --> E{API Gateway}
      D --> E
      E --> F[Microservices]
      E --> G(Database)
      E --> H(Cache)
  `,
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
