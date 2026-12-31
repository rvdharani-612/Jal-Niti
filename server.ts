import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || (process.env.NODE_ENV === 'production' ? 10000 : 3000);

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      engine: 'deterministic-water-balance-5mod',
    });
  });

  app.post('/api/agents/synthesize', async (req, res) => {
    if (!ai) {
      return res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in the server environment. Set it in Settings > Secrets to run live multi-agent synthesis.',
      });
    }

    const { sector, district, baselineQuota, adjustmentPct, effectiveQuota, metrics } = req.body ?? {};
    if (
      typeof sector !== 'string' ||
      typeof district !== 'string' ||
      typeof baselineQuota !== 'number' ||
      typeof adjustmentPct !== 'number' ||
      !metrics ||
      typeof metrics !== 'object'
    ) {
      return res.status(400).json({ error: 'Invalid policy scenario payload.' });
    }

    try {
      const prompt = [
        `Evaluate this drought district water-allocation policy strictly from the deterministic figures below. Do not invent contradictory numbers.`,
        `Sector: ${sector}`,
        `District / Basin: ${district}`,
        `Baseline Quota: ${baselineQuota.toFixed(1)}%`,
        `Proposed Adjustment: ${adjustmentPct >= 0 ? '+' : ''}${adjustmentPct}pp (Effective Quota: ${Number(effectiveQuota).toFixed(1)}%)`,
        `Deterministic Metrics: ${JSON.stringify(metrics)}`,
        `Return a concise cabinet synthesis covering executive summary, 5 agent stances (Farmer Agent, Drinking-Water Agent, Groundwater Agent, Industry & Energy Agent, Equity Agent), key conflict, and preserved minority opinion.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are Jal-Niti, a deterministic-grounded multi-agent policy cabinet for Indian drought districts. Keep every response concise, factual, anchored in the supplied MCM, LPCD, INR crore, and groundwater figures, and preserve minority dissent explicitly.',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              executiveSummary: { type: 'string' },
              recommendedAction: { type: 'string' },
              keyConflict: { type: 'string' },
              minorityOpinion: { type: 'string' },
              agentBriefs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    agent: { type: 'string' },
                    stance: { type: 'string' },
                    statement: { type: 'string' },
                  },
                  required: ['agent', 'stance', 'statement'],
                },
              },
            },
            required: [
              'executiveSummary',
              'recommendedAction',
              'keyConflict',
              'minorityOpinion',
              'agentBriefs',
            ],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Gemini returned an empty synthesis payload.' });
      }

      const parsed = JSON.parse(rawText);
      return res.json({
        generatedAt: new Date().toISOString(),
        model: 'gemini-helium',
        synthesis: parsed,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error calling Gemini API.';
      console.error('Agent synthesis error:', err);
      return res.status(502).json({ error: `Agent synthesis failed: ${message}` });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jal-Niti server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Jal-Niti server:', err);
  process.exit(1);
});
