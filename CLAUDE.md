# League Loom - Basketball League Management System

## Project Overview
A comprehensive basketball league management system with ESPN-style analytics,
real-time game scoring, media highlights, and commissioner controls.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (cookie-based sessions)
- **Real-time**: Supabase Realtime
- **Storage**: Supabase Storage (videos, images)
- **State**: Zustand (for gamekeeper dashboard)

## Key Conventions

### File Structure
```
app/
├── (public)/           # Public routes (no auth)
│   ├── page.tsx        # ESPN-style homepage
│   ├── leagues/[id]/
│   ├── teams/[id]/
│   ├── players/[id]/
│   └── games/[id]/
├── (auth)/             # Auth routes
│   ├── sign-in/
│   └── sign-up/
├── dashboard/          # Protected routes
│   ├── commissioner/
│   ├── gamekeeper/
│   └── player/
└── api/                # API routes (minimal - prefer Server Actions)
```

### Database
- ALWAYS use Supabase MCP server for accuracy
- ALWAYS implement RLS policies for multi-tenant security
- Use `game_events` table for event sourcing (not direct stat updates)
- Aggregate stats via PostgreSQL views/functions

### Real-time
- Use Supabase Realtime channels for live scoring
- Channel naming: `game:{gameId}`
- Implement optimistic updates with rollback

### Forms
- Use Next.js 16 `Form` component for progressive enhancement
- Use Server Actions for mutations (no separate API routes)
- Validate with Zod on both client and server

### Styling
- Dark mode by default
- Use CSS variables for theming
- Prefer shadcn/ui components
- Add micro-interactions with Framer Motion

### Media Uploads
- Use Supabase Storage with signed URLs
- Generate thumbnails for videos
- Compress images before upload

## MCP Servers to Use
- **Supabase MCP**: For database operations, RLS policies, migrations
- **Context7 MCP**: For latest Next.js 16 / React 19 documentation

## Sub-Agents Available
- `database-architect`: Schema design, RLS, migrations
- `realtime-scorer`: Live game scoring, Supabase Realtime
- `stats-analyst`: Analytics, aggregations, charts
- `media-handler`: Video/image uploads, Supabase Storage
- `homepage-designer`: ESPN-style UI components

## Common Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run db:migrate   # Apply migrations (via Supabase CLI)
npm run db:types     # Generate TypeScript types from schema
```

## Testing
- Use Vitest for unit tests
- Use Playwright for E2E tests
- Test RLS policies with different user roles

## Do NOT
- Skip RLS policies on any table
- Use localStorage for game state (use Supabase)
- Create API routes when Server Actions work
- Ignore TypeScript errors
- Use `any` without proper typing

## Database Schema Overview

### Core Tables
- `leagues` - League configuration, commissioner relationship
- `teams` - Team data, logos, captain assignment
- `players` - Player profiles (optional user account linking)
- `games` - Game schedule, status, scores
- `game_events` - Play-by-play event sourcing
- `game_stats` - Aggregated player stats per game (view)
- `media` - Game highlights, photos, videos
- `announcements` - League news for homepage

### User Roles
- **Commissioner**: Full control over their leagues
- **Captain**: Manage team roster
- **Player**: View personal stats (if account linked)
- **Spectator**: Public read access

### RLS Pattern
```sql
-- Example: Commissioners see only their leagues
CREATE POLICY "commissioners_own_leagues" ON leagues
  FOR ALL USING (commissioner_id = auth.uid());

-- Example: Public can read public leagues
CREATE POLICY "public_read_leagues" ON leagues
  FOR SELECT USING (is_public = true);
```
