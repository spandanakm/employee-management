import { createClient } from "@supabase/supabase-js";


export const supabase = createClient(
    "https://vvxelkyiklpufdhaczoy.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ2eGVsa3lpa2xwdWZkaGFjem95Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwMTIzOTksImV4cCI6MjA4NzU4ODM5OX0.OqHBwZiYNWjsUNA2KxaqL3Qzl1_xBQl0kDe-0E7aU7s")