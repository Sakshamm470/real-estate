export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      lead_activity: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: string;
          lead_id: string;
          note: string;
          type: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          lead_id: string;
          note: string;
          type?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          lead_id?: string;
          note?: string;
          type?: string;
        };
        Relationships: [
          {
            foreignKeyName: "lead_activity_lead_id_fkey";
            columns: ["lead_id"];
            isOneToOne: false;
            referencedRelation: "leads";
            referencedColumns: ["id"];
          },
        ];
      };
      leads: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          notes: string | null;
          phone: string | null;
          property_id: string | null;
          source: Database["public"]["Enums"]["lead_source"];
          status: Database["public"]["Enums"]["lead_status"];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          notes?: string | null;
          phone?: string | null;
          property_id?: string | null;
          source?: Database["public"]["Enums"]["lead_source"];
          status?: Database["public"]["Enums"]["lead_status"];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          notes?: string | null;
          phone?: string | null;
          property_id?: string | null;
          source?: Database["public"]["Enums"]["lead_source"];
          status?: Database["public"]["Enums"]["lead_status"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "leads_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
      neighborhoods: {
        Row: {
          city: string;
          created_at: string;
          description: string;
          featured: boolean;
          hero_image: string;
          id: string;
          median_price: number | null;
          name: string;
          properties_count: number | null;
          slug: string;
        };
        Insert: {
          city?: string;
          created_at?: string;
          description: string;
          featured?: boolean;
          hero_image: string;
          id?: string;
          median_price?: number | null;
          name: string;
          properties_count?: number | null;
          slug: string;
        };
        Update: {
          city?: string;
          created_at?: string;
          description?: string;
          featured?: boolean;
          hero_image?: string;
          id?: string;
          median_price?: number | null;
          name?: string;
          properties_count?: number | null;
          slug?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          full_name: string | null;
          id: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          full_name?: string | null;
          id: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          full_name?: string | null;
          id?: string;
        };
        Relationships: [];
      };
      properties: {
        Row: {
          area: number;
          bathrooms: number;
          bedrooms: number;
          city: string;
          country: string;
          created_at: string;
          description: string;
          featured: boolean;
          features: Json;
          id: string;
          images: Json;
          lat: number | null;
          listing_type: Database["public"]["Enums"]["listing_type"];
          lng: number | null;
          location: string;
          neighborhood_slug: string | null;
          price: number;
          property_type: string;
          slug: string;
          sold_at: string | null;
          status: Database["public"]["Enums"]["property_status"];
          title: string;
          updated_at: string;
        };
        Insert: {
          area?: number;
          bathrooms?: number;
          bedrooms?: number;
          city?: string;
          country?: string;
          created_at?: string;
          description: string;
          featured?: boolean;
          features?: Json;
          id?: string;
          images?: Json;
          lat?: number | null;
          listing_type?: Database["public"]["Enums"]["listing_type"];
          lng?: number | null;
          location: string;
          neighborhood_slug?: string | null;
          price: number;
          property_type?: string;
          slug: string;
          sold_at?: string | null;
          status?: Database["public"]["Enums"]["property_status"];
          title: string;
          updated_at?: string;
        };
        Update: {
          area?: number;
          bathrooms?: number;
          bedrooms?: number;
          city?: string;
          country?: string;
          created_at?: string;
          description?: string;
          featured?: boolean;
          features?: Json;
          id?: string;
          images?: Json;
          lat?: number | null;
          listing_type?: Database["public"]["Enums"]["listing_type"];
          lng?: number | null;
          location?: string;
          neighborhood_slug?: string | null;
          price?: number;
          property_type?: string;
          slug?: string;
          sold_at?: string | null;
          status?: Database["public"]["Enums"]["property_status"];
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "properties_neighborhood_slug_fkey";
            columns: ["neighborhood_slug"];
            isOneToOne: false;
            referencedRelation: "neighborhoods";
            referencedColumns: ["slug"];
          },
        ];
      };
      recent_sales: {
        Row: {
          address: string;
          baths: number | null;
          beds: number | null;
          city: string;
          created_at: string;
          id: string;
          image: string;
          price: number;
          property_id: string | null;
          sold_at: string;
        };
        Insert: {
          address: string;
          baths?: number | null;
          beds?: number | null;
          city?: string;
          created_at?: string;
          id?: string;
          image: string;
          price: number;
          property_id?: string | null;
          sold_at?: string;
        };
        Update: {
          address?: string;
          baths?: number | null;
          beds?: number | null;
          city?: string;
          created_at?: string;
          id?: string;
          image?: string;
          price?: number;
          property_id?: string | null;
          sold_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "recent_sales_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
      site_settings: {
        Row: {
          accent_color: string;
          address: string;
          agent_bio: string;
          agent_name: string;
          agent_photo: string | null;
          agent_tagline: string;
          city: string;
          email: string;
          facebook_url: string | null;
          google_place_id: string | null;
          hero_image: string | null;
          id: number;
          instagram_url: string | null;
          linkedin_url: string | null;
          logo_url: string | null;
          map_lat: number;
          map_lng: number;
          phone: string;
          primary_color: string;
          stat_happy_clients: number;
          stat_properties_sold: number;
          stat_volume_million: number;
          stat_years_experience: number;
          updated_at: string;
          whatsapp_number: string;
        };
        Insert: {
          accent_color?: string;
          address?: string;
          agent_bio?: string;
          agent_name?: string;
          agent_photo?: string | null;
          agent_tagline?: string;
          city?: string;
          email?: string;
          facebook_url?: string | null;
          google_place_id?: string | null;
          hero_image?: string | null;
          id?: number;
          instagram_url?: string | null;
          linkedin_url?: string | null;
          logo_url?: string | null;
          map_lat?: number;
          map_lng?: number;
          phone?: string;
          primary_color?: string;
          stat_happy_clients?: number;
          stat_properties_sold?: number;
          stat_volume_million?: number;
          stat_years_experience?: number;
          updated_at?: string;
          whatsapp_number?: string;
        };
        Update: {
          accent_color?: string;
          address?: string;
          agent_bio?: string;
          agent_name?: string;
          agent_photo?: string | null;
          agent_tagline?: string;
          city?: string;
          email?: string;
          facebook_url?: string | null;
          google_place_id?: string | null;
          hero_image?: string | null;
          id?: number;
          instagram_url?: string | null;
          linkedin_url?: string | null;
          logo_url?: string | null;
          map_lat?: number;
          map_lng?: number;
          phone?: string;
          primary_color?: string;
          stat_happy_clients?: number;
          stat_properties_sold?: number;
          stat_volume_million?: number;
          stat_years_experience?: number;
          updated_at?: string;
          whatsapp_number?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          created_at: string;
          customer_name: string;
          customer_role: string | null;
          featured: boolean;
          id: string;
          image: string | null;
          rating: number;
          review: string;
        };
        Insert: {
          created_at?: string;
          customer_name: string;
          customer_role?: string | null;
          featured?: boolean;
          id?: string;
          image?: string | null;
          rating?: number;
          review: string;
        };
        Update: {
          created_at?: string;
          customer_name?: string;
          customer_role?: string | null;
          featured?: boolean;
          id?: string;
          image?: string | null;
          rating?: number;
          review?: string;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      lead_dashboard_stats: {
        Args: never;
        Returns: {
          closed_won: number;
          contacted: number;
          interested: number;
          new_today: number;
          total: number;
        }[];
      };
    };
    Enums: {
      app_role: "admin" | "user";
      lead_source: "property" | "contact" | "sell" | "valuation" | "home";
      lead_status: "new" | "contacted" | "interested" | "closed_won" | "closed_lost";
      listing_type: "sale" | "rent";
      property_status: "available" | "pending" | "sold";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      lead_source: ["property", "contact", "sell", "valuation", "home"],
      lead_status: ["new", "contacted", "interested", "closed_won", "closed_lost"],
      listing_type: ["sale", "rent"],
      property_status: ["available", "pending", "sold"],
    },
  },
} as const;
