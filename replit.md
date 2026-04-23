# TRUSTLENS AI – Real-Time Scam & Trust Intelligence Platform

## Overview

A production-quality, hackathon-grade AI web application for detecting scams and protecting consumers in India. Analyzes suspicious messages, UPI IDs, phone numbers, URLs, and job offers using OpenAI LLM. Features a real-time simulation mode, animated trust scores, and a live intelligence dashboard.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (Tailwind CSS v4, framer-motion, recharts, shadcn/ui)
- **Backend**: Express 5
- **AI**: OpenAI via Replit AI Integrations (gpt-5.1 for fraud analysis)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **TRUSTLENS AI** (`artifacts/trustlens`) — React + Vite frontend, hosted at `/`
- **API Server** (`artifacts/api-server`) — Express backend, hosted at `/api`

## Key Features

1. **Multi-Input Analysis** — Tab-based scanner: Message, Phone, UPI, URL, Job Offer
2. **AI Trust Engine** — GPT-powered scam detection with trust score (0–100), risk level, indicators, explanation, and recommendation
3. **Live Scam Simulation** — 5 scenario types (UPI fraud, fake job, phishing URL, lottery, impersonation) with highlighted suspicious phrases
4. **Trust Intelligence Dashboard** — Stats, Recharts risk trend area chart, recent flagged items
5. **Animated Trust Score Ring** — SVG circular gauge with live animation

## Database Schema

- `analyses` — stores all analysis results (input_type, content, trust_score, risk_level, indicators JSON, explanation, recommendation, analyzed_at)

## API Endpoints

- `POST /api/analyze` — analyze suspicious input with AI
- `POST /api/analyze/simulate` — run a scam simulation scenario
- `GET /api/analyze/history` — fetch recent analysis history
- `GET /api/dashboard/stats` — get dashboard statistics
- `GET /api/dashboard/recent-flags` — get recently flagged items

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Design

- Deep space dark theme, Deep Purple + White + Electric Cyan/Violet neon accents
- Canvas-based floating particle background animation
- framer-motion transitions and animated reveals
- Glassmorphism panels for analysis results
