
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
  repoUrl: z.string().url().describe('The URL of the GitHub repository.'),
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
  Generate a likely high-level system architecture diagram based on the following GitHub repository URL.
  Use the repository name and your knowledge of common software patterns to infer the architecture.
  The diagram must be in raw Mermaid.js format and must start with "graph TD".
  Do not include any other text, comments, or markdown formatting.

  Repository URL:
  {{repoUrl}}

  Example of a valid diagram:
  graph TD
      A[Users] --> B(Browser)
      B --> C(Load Balancer)
      C --> D[Web Servers]
      D --> E(API Gateway)
      E --> F{Microservices}
      F --> G[Database]
      F --> H[Cache]
      F --> I[Message Queue]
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
