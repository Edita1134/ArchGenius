
'use server';
/**
 * @fileOverview Database schema diagram extraction AI agent.
 *
 * - extractDatabaseSchemaDiagram - A function that handles the database schema diagram extraction process.
 * - ExtractDatabaseSchemaDiagramInput - The input type for the extractDatabaseSchemaDiagram function.
 * - ExtractDatabaseSchemaDiagramOutput - The return type for the extractDatabaseSchemaDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractDatabaseSchemaDiagramInputSchema = z.object({
  repoLink: z.string().describe('The link to the GitHub repository.'),
});
export type ExtractDatabaseSchemaDiagramInput = z.infer<typeof ExtractDatabaseSchemaDiagramInputSchema>;

const ExtractDatabaseSchemaDiagramOutputSchema = z.object({
  diagram: z.string().describe('The database schema diagram in raw Mermaid.js format, starting with "erDiagram".'),
});
export type ExtractDatabaseSchemaDiagramOutput = z.infer<typeof ExtractDatabaseSchemaDiagramOutputSchema>;

export async function extractDatabaseSchemaDiagram(input: ExtractDatabaseSchemaDiagramInput): Promise<ExtractDatabaseSchemaDiagramOutput> {
  return extractDatabaseSchemaDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractDatabaseSchemaDiagramPrompt',
  input: {schema: ExtractDatabaseSchemaDiagramInputSchema},
  output: {schema: ExtractDatabaseSchemaDiagramOutputSchema},
  prompt: `You are an expert database architect.

Generate a diagram representing a typical database schema with users, posts, and comments tables and their relationships. The diagram must be in raw Mermaid.js format, starting with "erDiagram".
Do not include any other text or formatting, only the diagram code itself.
`,
});

const extractDatabaseSchemaDiagramFlow = ai.defineFlow(
  {
    name: 'extractDatabaseSchemaDiagramFlow',
    inputSchema: ExtractDatabaseSchemaDiagramInputSchema,
    outputSchema: ExtractDatabaseSchemaDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
