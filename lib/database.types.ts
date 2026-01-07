export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      announcements: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          is_pinned: boolean
          league_id: string
          published_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          league_id: string
          published_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          league_id?: string
          published_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      game_events: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          event_type: string
          game_clock: string | null
          game_id: string
          id: string
          is_deleted: boolean
          period: number
          player_id: string | null
          team_id: string | null
          value: number | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          event_type: string
          game_clock?: string | null
          game_id: string
          id?: string
          is_deleted?: boolean
          period?: number
          player_id?: string | null
          team_id?: string | null
          value?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          event_type?: string
          game_clock?: string | null
          game_id?: string
          id?: string
          is_deleted?: boolean
          period?: number
          player_id?: string | null
          team_id?: string | null
          value?: number | null
        }
        Relationships: []
      }
      game_stats: {
        Row: {
          assists: number
          blocks: number
          created_at: string
          fg_attempted: number
          fg_made: number
          fg3_attempted: number
          fg3_made: number
          fouls: number
          ft_attempted: number
          ft_made: number
          game_id: string
          id: string
          minutes_played: number | null
          player_id: string
          plus_minus: number | null
          points: number
          rebounds_def: number
          rebounds_off: number
          steals: number
          team_id: string
          turnovers: number
          updated_at: string
        }
        Insert: {
          assists?: number
          blocks?: number
          created_at?: string
          fg_attempted?: number
          fg_made?: number
          fg3_attempted?: number
          fg3_made?: number
          fouls?: number
          ft_attempted?: number
          ft_made?: number
          game_id: string
          id?: string
          minutes_played?: number | null
          player_id: string
          plus_minus?: number | null
          points?: number
          rebounds_def?: number
          rebounds_off?: number
          steals?: number
          team_id: string
          turnovers?: number
          updated_at?: string
        }
        Update: {
          assists?: number
          blocks?: number
          created_at?: string
          fg_attempted?: number
          fg_made?: number
          fg3_attempted?: number
          fg3_made?: number
          fouls?: number
          ft_attempted?: number
          ft_made?: number
          game_id?: string
          id?: string
          minutes_played?: number | null
          player_id?: string
          plus_minus?: number | null
          points?: number
          rebounds_def?: number
          rebounds_off?: number
          steals?: number
          team_id?: string
          turnovers?: number
          updated_at?: string
        }
        Relationships: []
      }
      games: {
        Row: {
          away_score: number
          away_team_id: string
          created_at: string
          current_period: number | null
          ended_at: string | null
          gamekeeper_id: string | null
          home_score: number
          home_team_id: string
          id: string
          is_featured: boolean
          league_id: string
          location: string | null
          notes: string | null
          scheduled_at: string
          started_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          away_score?: number
          away_team_id: string
          created_at?: string
          current_period?: number | null
          ended_at?: string | null
          gamekeeper_id?: string | null
          home_score?: number
          home_team_id: string
          id?: string
          is_featured?: boolean
          league_id: string
          location?: string | null
          notes?: string | null
          scheduled_at: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          away_score?: number
          away_team_id?: string
          created_at?: string
          current_period?: number | null
          ended_at?: string | null
          gamekeeper_id?: string | null
          home_score?: number
          home_team_id?: string
          id?: string
          is_featured?: boolean
          league_id?: string
          location?: string | null
          notes?: string | null
          scheduled_at?: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      leagues: {
        Row: {
          commissioner_id: string
          created_at: string
          description: string | null
          id: string
          is_public: boolean
          logo_url: string | null
          name: string
          season: string | null
          settings: Json | null
          sport: string
          updated_at: string
        }
        Insert: {
          commissioner_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          logo_url?: string | null
          name: string
          season?: string | null
          settings?: Json | null
          sport?: string
          updated_at?: string
        }
        Update: {
          commissioner_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          logo_url?: string | null
          name?: string
          season?: string | null
          settings?: Json | null
          sport?: string
          updated_at?: string
        }
        Relationships: []
      }
      media: {
        Row: {
          created_at: string
          description: string | null
          duration_seconds: number | null
          file_size_bytes: number | null
          game_id: string | null
          id: string
          is_featured: boolean
          player_id: string | null
          storage_path: string
          team_id: string | null
          thumbnail_url: string | null
          title: string
          type: string
          uploaded_by: string
          view_count: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          file_size_bytes?: number | null
          game_id?: string | null
          id?: string
          is_featured?: boolean
          player_id?: string | null
          storage_path: string
          team_id?: string | null
          thumbnail_url?: string | null
          title: string
          type: string
          uploaded_by: string
          view_count?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          file_size_bytes?: number | null
          game_id?: string | null
          id?: string
          is_featured?: boolean
          player_id?: string | null
          storage_path?: string
          team_id?: string | null
          thumbnail_url?: string | null
          title?: string
          type?: string
          uploaded_by?: string
          view_count?: number
        }
        Relationships: []
      }
      players: {
        Row: {
          created_at: string
          height_inches: number | null
          id: string
          is_active: boolean
          jersey_number: number | null
          name: string
          photo_url: string | null
          position: string | null
          team_id: string
          updated_at: string
          user_id: string | null
          weight_lbs: number | null
        }
        Insert: {
          created_at?: string
          height_inches?: number | null
          id?: string
          is_active?: boolean
          jersey_number?: number | null
          name: string
          photo_url?: string | null
          position?: string | null
          team_id: string
          updated_at?: string
          user_id?: string | null
          weight_lbs?: number | null
        }
        Update: {
          created_at?: string
          height_inches?: number | null
          id?: string
          is_active?: boolean
          jersey_number?: number | null
          name?: string
          photo_url?: string | null
          position?: string | null
          team_id?: string
          updated_at?: string
          user_id?: string | null
          weight_lbs?: number | null
        }
        Relationships: []
      }
      teams: {
        Row: {
          abbreviation: string | null
          captain_id: string | null
          created_at: string
          id: string
          league_id: string
          logo_url: string | null
          losses: number
          name: string
          primary_color: string | null
          secondary_color: string | null
          updated_at: string
          wins: number
        }
        Insert: {
          abbreviation?: string | null
          captain_id?: string | null
          created_at?: string
          id?: string
          league_id: string
          logo_url?: string | null
          losses?: number
          name: string
          primary_color?: string | null
          secondary_color?: string | null
          updated_at?: string
          wins?: number
        }
        Update: {
          abbreviation?: string | null
          captain_id?: string | null
          created_at?: string
          id?: string
          league_id?: string
          logo_url?: string | null
          losses?: number
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          updated_at?: string
          wins?: number
        }
        Relationships: []
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          role: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          role?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      player_season_stats: {
        Row: {
          apg: number | null
          bpg: number | null
          fg_pct: number | null
          fg3_pct: number | null
          ft_pct: number | null
          games_played: number | null
          jersey_number: number | null
          league_id: string | null
          league_name: string | null
          photo_url: string | null
          player_id: string | null
          player_name: string | null
          position: string | null
          ppg: number | null
          rpg: number | null
          season: string | null
          spg: number | null
          team_id: string | null
          team_name: string | null
          total_assists: number | null
          total_blocks: number | null
          total_fg_attempted: number | null
          total_fg_made: number | null
          total_fg3_attempted: number | null
          total_fg3_made: number | null
          total_ft_attempted: number | null
          total_ft_made: number | null
          total_minutes: number | null
          total_points: number | null
          total_rebounds: number | null
          total_steals: number | null
          total_turnovers: number | null
        }
      }
      team_standings: {
        Row: {
          abbreviation: string | null
          games_behind_calc: number | null
          league_id: string | null
          league_name: string | null
          logo_url: string | null
          losses: number | null
          primary_color: string | null
          team_id: string | null
          team_name: string | null
          win_pct: number | null
          wins: number | null
        }
      }
    }
    Functions: {
      is_league_commissioner: {
        Args: { league_uuid: string }
        Returns: boolean
      }
      is_team_captain: {
        Args: { team_uuid: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Helper types for easier use
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
export type Views<T extends keyof Database['public']['Views']> = Database['public']['Views'][T]['Row']

// Convenient type aliases
export type User = Tables<'users'>
export type League = Tables<'leagues'>
export type Team = Tables<'teams'>
export type Player = Tables<'players'>
export type Game = Tables<'games'>
export type GameEvent = Tables<'game_events'>
export type GameStats = Tables<'game_stats'>
export type Media = Tables<'media'>
export type Announcement = Tables<'announcements'>

export type PlayerSeasonStats = Views<'player_season_stats'>
export type TeamStandings = Views<'team_standings'>

// Event types enum
export type GameEventType =
  | 'SCORE_2PT' | 'SCORE_3PT' | 'SCORE_FT_MADE' | 'SCORE_FT_MISSED'
  | 'REBOUND_OFF' | 'REBOUND_DEF'
  | 'ASSIST' | 'STEAL' | 'BLOCK' | 'TURNOVER'
  | 'FOUL_PERSONAL' | 'FOUL_TECHNICAL' | 'FOUL_FLAGRANT'
  | 'SUBSTITUTION_IN' | 'SUBSTITUTION_OUT'
  | 'TIMEOUT' | 'PERIOD_START' | 'PERIOD_END'
  | 'GAME_START' | 'GAME_END'

// Game status enum
export type GameStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'postponed'

// User role enum
export type UserRole = 'commissioner' | 'captain' | 'player' | 'gamekeeper' | 'spectator'

// Player position enum
export type PlayerPosition = 'PG' | 'SG' | 'SF' | 'PF' | 'C'
