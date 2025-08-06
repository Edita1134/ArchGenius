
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
  repoUrl: z.string().url().describe('The URL of the GitHub repository.'),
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
Generate a likely database schema diagram based on the following GitHub repository URL.
Use the repository name and your knowledge of common software patterns to infer the database schema.
The diagram must be in raw Mermaid.js format and must start with "erDiagram".
Do not include any other text, comments, or markdown formatting.

Repository URL:
{{repoUrl}}

Example of a valid diagram:
erDiagram
    USERS ||--o{ POSTS : "writes"
    POSTS ||--o{ COMMENTS : "has"
    USERS ||--o{ COMMENTS : "writes"
    USERS {
        int id PK
        string name
        string email
    }
    POSTS {
        int id PK
        string title
        int user_id FK
    }
    COMMENTS {
        int id PK
        string text
        int user_id FK
        int post_id FK
    }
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
