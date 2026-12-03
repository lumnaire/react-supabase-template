// types/index.ts — shared TypeScript "shapes" of our data.

// Matches the "messages" table in supabase/schema.sql
export interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

// What we send when inserting (id + created_at are made by the database)
export type NewMessage = Omit<Message, "id" | "created_at">;

// Used by the navbar/footer link lists
export interface NavItem {
  label: string;
  to: string;
}
