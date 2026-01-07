---
name: supabase-rls
description: Row Level Security patterns for multi-tenant league data. Use when creating or modifying database tables and policies.
allowed-tools: Read, Write, Edit
---

# Supabase RLS Patterns for League Management

This skill provides Row Level Security patterns for the multi-tenant league management system.

## Core Principles

1. **Defense in Depth**: RLS is your last line of defense, not your only one
2. **Least Privilege**: Only grant the minimum permissions needed
3. **Explicit Policies**: Be explicit about what's allowed, deny by default
4. **Performance**: Use efficient queries in policies

## User Role Helper Function

```sql
-- Create a helper function to get user role
CREATE OR REPLACE FUNCTION auth.user_role()
RETURNS TEXT AS $$
  SELECT role FROM public.users WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Create a helper to check if user is commissioner of a league
CREATE OR REPLACE FUNCTION public.is_league_commissioner(league_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.leagues
    WHERE id = league_id AND commissioner_id = auth.uid()
  )
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Check if user is captain of a team
CREATE OR REPLACE FUNCTION public.is_team_captain(team_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.teams
    WHERE id = team_id AND captain_id = auth.uid()
  )
$$ LANGUAGE sql SECURITY DEFINER STABLE;
```

## Leagues Table Policies

```sql
-- Enable RLS
ALTER TABLE public.leagues ENABLE ROW LEVEL SECURITY;

-- Commissioners can do everything with their leagues
CREATE POLICY "commissioners_all_access" ON public.leagues
  FOR ALL
  USING (commissioner_id = auth.uid())
  WITH CHECK (commissioner_id = auth.uid());

-- Public can read public leagues
CREATE POLICY "public_read_public_leagues" ON public.leagues
  FOR SELECT
  USING (is_public = true);

-- Authenticated users can read leagues they're part of
CREATE POLICY "members_read_leagues" ON public.leagues
  FOR SELECT
  USING (
    auth.uid() IN (
      SELECT p.user_id FROM players p
      JOIN teams t ON t.id = p.team_id
      WHERE t.league_id = leagues.id
    )
  );
```

## Teams Table Policies

```sql
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;

-- Commissioners can manage teams in their leagues
CREATE POLICY "commissioners_manage_teams" ON public.teams
  FOR ALL
  USING (is_league_commissioner(league_id))
  WITH CHECK (is_league_commissioner(league_id));

-- Captains can update their team
CREATE POLICY "captains_update_team" ON public.teams
  FOR UPDATE
  USING (captain_id = auth.uid())
  WITH CHECK (captain_id = auth.uid());

-- Public can read teams from public leagues
CREATE POLICY "public_read_teams" ON public.teams
  FOR SELECT
  USING (
    league_id IN (SELECT id FROM leagues WHERE is_public = true)
  );
```

## Players Table Policies

```sql
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;

-- Commissioners can manage all players in their leagues
CREATE POLICY "commissioners_manage_players" ON public.players
  FOR ALL
  USING (
    team_id IN (
      SELECT t.id FROM teams t
      WHERE is_league_commissioner(t.league_id)
    )
  );

-- Captains can manage players on their team
CREATE POLICY "captains_manage_roster" ON public.players
  FOR ALL
  USING (is_team_captain(team_id))
  WITH CHECK (is_team_captain(team_id));

-- Players can update their own profile (if linked)
CREATE POLICY "players_update_self" ON public.players
  FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Public can read players from public leagues
CREATE POLICY "public_read_players" ON public.players
  FOR SELECT
  USING (
    team_id IN (
      SELECT t.id FROM teams t
      JOIN leagues l ON l.id = t.league_id
      WHERE l.is_public = true
    )
  );
```

## Games Table Policies

```sql
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;

-- Commissioners can manage games
CREATE POLICY "commissioners_manage_games" ON public.games
  FOR ALL
  USING (is_league_commissioner(league_id));

-- Gamekeepers can update game status and stats
CREATE POLICY "gamekeepers_update_games" ON public.games
  FOR UPDATE
  USING (
    -- Gamekeeper is assigned to this game
    gamekeeper_id = auth.uid()
  );

-- Public can read games from public leagues
CREATE POLICY "public_read_games" ON public.games
  FOR SELECT
  USING (
    league_id IN (SELECT id FROM leagues WHERE is_public = true)
  );
```

## Game Events Table Policies

```sql
ALTER TABLE public.game_events ENABLE ROW LEVEL SECURITY;

-- Commissioners and gamekeepers can insert events
CREATE POLICY "authorized_insert_events" ON public.game_events
  FOR INSERT
  WITH CHECK (
    game_id IN (
      SELECT g.id FROM games g
      WHERE is_league_commissioner(g.league_id)
         OR g.gamekeeper_id = auth.uid()
    )
  );

-- Everyone can read events from public leagues
CREATE POLICY "public_read_events" ON public.game_events
  FOR SELECT
  USING (
    game_id IN (
      SELECT g.id FROM games g
      JOIN leagues l ON l.id = g.league_id
      WHERE l.is_public = true
    )
  );
```

## Media Table Policies

```sql
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;

-- Commissioners and captains can upload media
CREATE POLICY "authorized_upload_media" ON public.media
  FOR INSERT
  WITH CHECK (
    -- Commissioner of the game's league
    (game_id IS NOT NULL AND game_id IN (
      SELECT g.id FROM games g WHERE is_league_commissioner(g.league_id)
    ))
    OR
    -- Captain of the team
    (team_id IS NOT NULL AND is_team_captain(team_id))
  );

-- Public can view media from public leagues
CREATE POLICY "public_read_media" ON public.media
  FOR SELECT
  USING (
    game_id IN (
      SELECT g.id FROM games g
      JOIN leagues l ON l.id = g.league_id
      WHERE l.is_public = true
    )
    OR
    team_id IN (
      SELECT t.id FROM teams t
      JOIN leagues l ON l.id = t.league_id
      WHERE l.is_public = true
    )
  );
```

## Testing RLS Policies

```sql
-- Test as a specific user
SET request.jwt.claim.sub = 'user-uuid-here';
SET request.jwt.claim.role = 'authenticated';

-- Run queries to verify policies
SELECT * FROM leagues; -- Should only see authorized leagues

-- Reset
RESET request.jwt.claim.sub;
RESET request.jwt.claim.role;
```

## Performance Tips

1. Create indexes on columns used in RLS policies
2. Use `SECURITY DEFINER` functions for complex checks
3. Keep policy conditions simple and efficient
4. Use `EXISTS` instead of `IN` for large tables
