import { config } from 'dotenv';
config();

import '@/ai/flows/extract-data-flow-diagram.ts';
import '@/ai/flows/extract-user-flow-diagram.ts';
import '@/ai/flows/extract-system-architecture-diagram.ts';
import '@/ai/flows/extract-database-schema-diagram.ts';
import '@/ai/flows/extract-api-interaction-diagram.ts';
import '@/ai/tools/github.ts';
