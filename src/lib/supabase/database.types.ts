export type Database = {
  public: {
    Tables: {
      site_settings: {
        Row: {
          id: number;
          whatsapp_number: string;
          contact_email: string;
          phone: string;
          address: string;
        };
        Insert: {
          id?: number;
          whatsapp_number: string;
          contact_email: string;
          phone: string;
          address: string;
        };
        Update: {
          id?: number;
          whatsapp_number?: string;
          contact_email?: string;
          phone?: string;
          address?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
