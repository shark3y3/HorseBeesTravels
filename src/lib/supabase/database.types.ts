export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      admins: {
        Row: {
          user_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      offices: {
        Row: {
          id: string;
          name: string;
          city: string;
          country: string;
          country_code: string;
          address: string;
          email: string;
          phone: string | null;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          city: string;
          country: string;
          country_code: string;
          address: string;
          email: string;
          phone?: string | null;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          city?: string;
          country?: string;
          country_code?: string;
          address?: string;
          email?: string;
          phone?: string | null;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      posts: {
        Row: {
          id: string;
          slug: string;
          title: string;
          category: string;
          excerpt: string;
          body: string;
          cover_path: string | null;
          published_at: string;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          category: string;
          excerpt: string;
          body: string;
          cover_path?: string | null;
          published_at?: string;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          category?: string;
          excerpt?: string;
          body?: string;
          cover_path?: string | null;
          published_at?: string;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          description: string;
          image_key: string;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary: string;
          description: string;
          image_key: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          summary?: string;
          description?: string;
          image_key?: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: number;
          whatsapp_number: string;
          contact_email: string;
          phone: string;
          address: string;
          tagline: string | null;
          social_links: Json;
          highlighted_countries: string[];
          updated_at: string;
        };
        Insert: {
          id?: number;
          whatsapp_number: string;
          contact_email: string;
          phone: string;
          address: string;
          tagline?: string | null;
          social_links?: Json;
          highlighted_countries?: string[];
          updated_at?: string;
        };
        Update: {
          id?: number;
          whatsapp_number?: string;
          contact_email?: string;
          phone?: string;
          address?: string;
          tagline?: string | null;
          social_links?: Json;
          highlighted_countries?: string[];
          updated_at?: string;
        };
        Relationships: [];
      };
      stats: {
        Row: {
          id: string;
          label: string;
          value: number;
          suffix: string;
          prefix: string;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          label: string;
          value: number;
          suffix?: string;
          prefix?: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          label?: string;
          value?: number;
          suffix?: string;
          prefix?: string;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
