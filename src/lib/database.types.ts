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
      users: {
        Row: {
          id: string;
          email: string;
          role: Database["public"]["Enums"]["user_role"];
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          role?: Database["public"]["Enums"]["user_role"];
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: Database["public"]["Enums"]["user_role"];
          created_at?: string;
        };
        Relationships: [];
      };
      leads: {
        Row: {
          id: string;
          google_place_id: string | null;
          source: string;
          search_query: string;
          city_bucket: string;
          lead_status: Database["public"]["Enums"]["lead_status"];
          internal_notes: string | null;
          last_contacted_at: string | null;
          next_follow_up_at: string | null;
          lead_score: number | null;
          score_reasons: string[];
          contact_history: string[];
          manual_business_name: string | null;
          manual_location_label: string | null;
          manual_phone: string | null;
          manual_instagram_url: string | null;
          manual_contact_hint: string | null;
          manual_vendor_type: string | null;
          manual_latitude: number | null;
          manual_longitude: number | null;
          demo_status: string;
          demo_theme: string;
          demo_generated_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          google_place_id?: string | null;
          source?: string;
          search_query: string;
          city_bucket: string;
          lead_status?: Database["public"]["Enums"]["lead_status"];
          internal_notes?: string | null;
          last_contacted_at?: string | null;
          next_follow_up_at?: string | null;
          lead_score?: number | null;
          score_reasons?: string[];
          contact_history?: string[];
          manual_business_name?: string | null;
          manual_location_label?: string | null;
          manual_phone?: string | null;
          manual_instagram_url?: string | null;
          manual_contact_hint?: string | null;
          manual_vendor_type?: string | null;
          manual_latitude?: number | null;
          manual_longitude?: number | null;
          demo_status?: string;
          demo_theme?: string;
          demo_generated_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          google_place_id?: string | null;
          source?: string;
          search_query?: string;
          city_bucket?: string;
          lead_status?: Database["public"]["Enums"]["lead_status"];
          internal_notes?: string | null;
          last_contacted_at?: string | null;
          next_follow_up_at?: string | null;
          lead_score?: number | null;
          score_reasons?: string[];
          contact_history?: string[];
          manual_business_name?: string | null;
          manual_location_label?: string | null;
          manual_phone?: string | null;
          manual_instagram_url?: string | null;
          manual_contact_hint?: string | null;
          manual_vendor_type?: string | null;
          manual_latitude?: number | null;
          manual_longitude?: number | null;
          demo_status?: string;
          demo_theme?: string;
          demo_generated_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      merchants: {
        Row: {
          id: string;
          owner_user_id: string | null;
          lead_id: string | null;
          slug: string;
          business_name: string;
          public_description: string | null;
          public_description_es: string | null;
          phone: string | null;
          email: string | null;
          address_line: string | null;
          city: string | null;
          service_area: string | null;
          instagram_url: string | null;
          tiktok_url: string | null;
          ordering_link: string | null;
          payment_link: string | null;
          catering_available: boolean;
          catering_modes: string[];
          sms_keyword: string | null;
          weekly_special: string | null;
          hero_image_url: string | null;
          google_place_id: string | null;
          yelp_business_id: string | null;
          is_claimed: boolean;
          plan: Database["public"]["Enums"]["merchant_plan"];
          status: Database["public"]["Enums"]["merchant_status"];
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_user_id?: string | null;
          lead_id?: string | null;
          slug: string;
          business_name: string;
          public_description?: string | null;
          public_description_es?: string | null;
          phone?: string | null;
          email?: string | null;
          address_line?: string | null;
          city?: string | null;
          service_area?: string | null;
          instagram_url?: string | null;
          tiktok_url?: string | null;
          ordering_link?: string | null;
          payment_link?: string | null;
          catering_available?: boolean;
          catering_modes?: string[];
          sms_keyword?: string | null;
          weekly_special?: string | null;
          hero_image_url?: string | null;
          google_place_id?: string | null;
          yelp_business_id?: string | null;
          is_claimed?: boolean;
          plan?: Database["public"]["Enums"]["merchant_plan"];
          status?: Database["public"]["Enums"]["merchant_status"];
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_user_id?: string | null;
          lead_id?: string | null;
          slug?: string;
          business_name?: string;
          public_description?: string | null;
          public_description_es?: string | null;
          phone?: string | null;
          email?: string | null;
          address_line?: string | null;
          city?: string | null;
          service_area?: string | null;
          instagram_url?: string | null;
          tiktok_url?: string | null;
          ordering_link?: string | null;
          payment_link?: string | null;
          catering_available?: boolean;
          catering_modes?: string[];
          sms_keyword?: string | null;
          weekly_special?: string | null;
          hero_image_url?: string | null;
          google_place_id?: string | null;
          yelp_business_id?: string | null;
          is_claimed?: boolean;
          plan?: Database["public"]["Enums"]["merchant_plan"];
          status?: Database["public"]["Enums"]["merchant_status"];
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "merchants_owner_user_id_fkey";
            columns: ["owner_user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "merchants_lead_id_fkey";
            columns: ["lead_id"];
            isOneToOne: false;
            referencedRelation: "leads";
            referencedColumns: ["id"];
          },
        ];
      };
      menus: {
        Row: {
          id: string;
          merchant_id: string;
          title: string;
          language: Database["public"]["Enums"]["language_code"];
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          title: string;
          language?: Database["public"]["Enums"]["language_code"];
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          title?: string;
          language?: Database["public"]["Enums"]["language_code"];
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "menus_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      menu_items: {
        Row: {
          id: string;
          menu_id: string;
          category: string;
          name: string;
          description: string | null;
          price: number;
          image_url: string | null;
          is_available: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          menu_id: string;
          category: string;
          name: string;
          description?: string | null;
          price?: number;
          image_url?: string | null;
          is_available?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          menu_id?: string;
          category?: string;
          name?: string;
          description?: string | null;
          price?: number;
          image_url?: string | null;
          is_available?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "menu_items_menu_id_fkey";
            columns: ["menu_id"];
            isOneToOne: false;
            referencedRelation: "menus";
            referencedColumns: ["id"];
          },
        ];
      };
      merchant_photos: {
        Row: {
          id: string;
          merchant_id: string;
          image_url: string;
          caption: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          image_url: string;
          caption?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          image_url?: string;
          caption?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "merchant_photos_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          id: string;
          merchant_id: string;
          customer_name: string;
          customer_phone: string;
          items_json: Json;
          total_estimate: number | null;
          status: Database["public"]["Enums"]["order_status"];
          payment_status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          customer_name: string;
          customer_phone: string;
          items_json?: Json;
          total_estimate?: number | null;
          status?: Database["public"]["Enums"]["order_status"];
          payment_status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          customer_name?: string;
          customer_phone?: string;
          items_json?: Json;
          total_estimate?: number | null;
          status?: Database["public"]["Enums"]["order_status"];
          payment_status?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      catering_requests: {
        Row: {
          id: string;
          merchant_id: string;
          customer_name: string;
          customer_phone: string;
          event_date: string | null;
          guest_count: number | null;
          message: string | null;
          status: Database["public"]["Enums"]["catering_request_status"];
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          customer_name: string;
          customer_phone: string;
          event_date?: string | null;
          guest_count?: number | null;
          message?: string | null;
          status?: Database["public"]["Enums"]["catering_request_status"];
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          customer_name?: string;
          customer_phone?: string;
          event_date?: string | null;
          guest_count?: number | null;
          message?: string | null;
          status?: Database["public"]["Enums"]["catering_request_status"];
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "catering_requests_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      qr_codes: {
        Row: {
          id: string;
          merchant_id: string;
          qr_type: Database["public"]["Enums"]["qr_type"];
          destination_url: string;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          qr_type: Database["public"]["Enums"]["qr_type"];
          destination_url: string;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          qr_type?: Database["public"]["Enums"]["qr_type"];
          destination_url?: string;
          image_url?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "qr_codes_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      campaigns: {
        Row: {
          id: string;
          merchant_id: string;
          title: string;
          message: string;
          channel: Database["public"]["Enums"]["campaign_channel"];
          sent_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          title: string;
          message: string;
          channel: Database["public"]["Enums"]["campaign_channel"];
          sent_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          title?: string;
          message?: string;
          channel?: Database["public"]["Enums"]["campaign_channel"];
          sent_at?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "campaigns_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
      subscriptions: {
        Row: {
          id: string;
          merchant_id: string;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          plan: Database["public"]["Enums"]["merchant_plan"];
          status: Database["public"]["Enums"]["subscription_status"];
          created_at: string;
        };
        Insert: {
          id?: string;
          merchant_id: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          plan: Database["public"]["Enums"]["merchant_plan"];
          status?: Database["public"]["Enums"]["subscription_status"];
          created_at?: string;
        };
        Update: {
          id?: string;
          merchant_id?: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          plan?: Database["public"]["Enums"]["merchant_plan"];
          status?: Database["public"]["Enums"]["subscription_status"];
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "subscriptions_merchant_id_fkey";
            columns: ["merchant_id"];
            isOneToOne: false;
            referencedRelation: "merchants";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: "admin" | "merchant";
      lead_status:
        | "new"
        | "reviewed"
        | "contacted"
        | "interested"
        | "signed"
        | "rejected";
      merchant_plan: "starter" | "growth" | "pro";
      merchant_status: "draft" | "live" | "paused";
      language_code: "en" | "es";
      order_status: "new" | "accepted" | "completed" | "cancelled";
      catering_request_status:
        | "new"
        | "reviewed"
        | "quoted"
        | "booked"
        | "completed"
        | "cancelled";
      qr_type: "menu" | "order" | "catering" | "review";
      campaign_channel: "sms" | "email" | "instagram";
      subscription_status:
        | "trialing"
        | "active"
        | "past_due"
        | "canceled"
        | "incomplete";
    };
    CompositeTypes: Record<string, never>;
  };
};
