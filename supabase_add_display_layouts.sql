-- Run once in Supabase > SQL Editor
-- Stores saved line-break layouts per template size, e.g.
-- {"plate":{"th":"ข้าวผัด\nกุ้ง","en":"Fried rice\nwith shrimp"},"mini":{"th":"...","en":"..."}}
alter table public.menus add column if not exists display_layouts jsonb;
