'use server';

import {
  extractDataFlowDiagram,
  type ExtractDataFlowDiagramInput,
  type ExtractDataFlowDiagramOutput,
} from '@/ai/flows/extract-data-flow-diagram';
import {
  extractUserFlowDiagram,
  type ExtractUserFlowDiagramInput,
  type ExtractUserFlowDiagramOutput,
} from '@/ai/flows/extract-user-flow-diagram';
import {
  extractSystemArchitectureDiagram,
  type ExtractSystemArchitectureDiagramInput,
  type ExtractSystemArchitectureDiagramOutput,
} from '@/ai/flows/extract-system-architecture-diagram';
import {
  extractDatabaseSchemaDiagram,
  type ExtractDatabaseSchemaDiagramInput,
  type ExtractDatabaseSchemaDiagramOutput,
} from '@/ai/flows/extract-database-schema-diagram';
import {
  extractApiInteractionDiagram,
  type ExtractApiInteractionDiagramInput,
  type ExtractApiInteractionDiagramOutput,
} from '@/ai/flows/extract-api-interaction-diagram';

export interface DiagramResults {
  dataFlow: ExtractDataFlowDiagramOutput | null;
  userFlow: ExtractUserFlowDiagramOutput | null;
  systemArchitecture: ExtractSystemArchitectureDiagramOutput | null;
  databaseSchema: ExtractDatabaseSchemaDiagramOutput | null;
  apiInteraction: ExtractApiInteractionDiagramOutput | null;
  error?: string;
}

export async function analyzeRepository(repoUrl: string): Promise<DiagramResults> {
  if (!repoUrl || !repoUrl.includes('github.com')) {
    return {
      dataFlow: null,
      userFlow: null,
      systemArchitecture: null,
      databaseSchema: null,
      apiInteraction: null,
      error: 'Please provide a valid GitHub repository URL.',
    };
  }

  try {
    const dataFlowInput: ExtractDataFlowDiagramInput = { repoLink: repoUrl };
    const userFlowInput: ExtractUserFlowDiagramInput = { codebase: `Analyze the repository at: ${repoUrl}` };
    const systemArchitectureInput: ExtractSystemArchitectureDiagramInput = {
      codebaseDescription: `A software project located at the following GitHub repository: ${repoUrl}`,
      relevantContext: 'The user wants to understand the architecture of this project.',
    };
    const databaseSchemaInput: ExtractDatabaseSchemaDiagramInput = { repoLink: repoUrl };
    const apiInteractionInput: ExtractApiInteractionDiagramInput = { repoLink: repoUrl };

    // Run analyses in parallel
    const [
        dataFlowResult,
        userFlowResult,
        systemArchitectureResult,
        databaseSchemaResult,
        apiInteractionResult
    ] = await Promise.all([
      extractDataFlowDiagram(dataFlowInput),
      extractUserFlowDiagram(userFlowInput),
      extractSystemArchitectureDiagram(systemArchitectureInput),
      extractDatabaseSchemaDiagram(databaseSchemaInput),
      extractApiInteractionDiagram(apiInteractionInput),
    ]);

    return {
      dataFlow: dataFlowResult,
      userFlow: userFlowResult,
      systemArchitecture: systemArchitectureResult,
      databaseSchema: databaseSchemaResult,
      apiInteraction: apiInteractionResult,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
    return {
      dataFlow: null,
      userFlow: null,
      systemArchitecture: null,
      databaseSchema: null,
      apiInteraction: null,
      error: `Failed to analyze repository: ${errorMessage}`,
    };
  }
}
