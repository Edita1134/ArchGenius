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

export interface DiagramResults {
  dataFlow: ExtractDataFlowDiagramOutput | null;
  userFlow: ExtractUserFlowDiagramOutput | null;
  systemArchitecture: ExtractSystemArchitectureDiagramOutput | null;
  error?: string;
}

export async function analyzeRepository(repoUrl: string): Promise<DiagramResults> {
  if (!repoUrl || !repoUrl.includes('github.com')) {
    return {
      dataFlow: null,
      userFlow: null,
      systemArchitecture: null,
      error: 'Please provide a valid GitHub repository URL.',
    };
  }

  try {
    const dataFlowInput: ExtractDataFlowDiagramInput = { repoLink: repoUrl };
    // For flows that require codebase, we are passing the repo URL as a stand-in.
    // A full implementation would clone the repo and read its contents.
    const userFlowInput: ExtractUserFlowDiagramInput = { codebase: `Analyze the repository at: ${repoUrl}` };
    const systemArchitectureInput: ExtractSystemArchitectureDiagramInput = {
      codebaseDescription: `A software project located at the following GitHub repository: ${repoUrl}`,
      relevantContext: 'The user wants to understand the architecture of this project.',
    };

    // Run analyses in parallel
    const [dataFlowResult, userFlowResult, systemArchitectureResult] = await Promise.all([
      extractDataFlowDiagram(dataFlowInput),
      extractUserFlowDiagram(userFlowInput),
      extractSystemArchitectureDiagram(systemArchitectureInput),
    ]);

    return {
      dataFlow: dataFlowResult,
      userFlow: userFlowResult,
      systemArchitecture: systemArchitectureResult,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
    return {
      dataFlow: null,
      userFlow: null,
      systemArchitecture: null,
      error: `Failed to analyze repository: ${errorMessage}`,
    };
  }
}
