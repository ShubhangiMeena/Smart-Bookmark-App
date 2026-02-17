🚀 Smart Bookmark Manager

A secure, real-time bookmark management application built using Next.js (App Router) and Supabase.

This project demonstrates authentication, row-level security, real-time database updates, and production deployment using modern full-stack architecture.

🔗 Live Demo

👉 https://smart-bookmark-app-liard-two.vercel.app/

✨ Features

🔐 Google Authentication (Supabase OAuth)

🔒 User-specific private bookmarks

➕ Add new bookmarks

🗑 Delete bookmarks with confirmation

⚡ Real-time updates across tabs

🔍 Instant search filtering

🎨 Clean UI with Tailwind CSS

🚀 Deployed on Vercel

🛠 Tech Stack
Layer Technology
Frontend Next.js (App Router)
Styling Tailwind CSS
Backend Supabase
Auth Supabase Google OAuth
Database Supabase PostgreSQL
Realtime Supabase Realtime
Deployment Vercel
🧠 Architecture Overview
Authentication Flow

User clicks Sign in with Google

Supabase handles OAuth

User session is created

Protected dashboard verifies authentication

Only authenticated users can access bookmarks

Database Design
Table: bookmarks
Column Type
id uuid
title text
url text
user_id uuid
created_at timestamp

🔐 Security (Row Level Security)

RLS policy ensures:

auth.uid() = user_id

This guarantees:

Users can only see their own bookmarks

Users cannot delete or modify others' data

Security enforced at database level

⚡ Realtime Implementation

Supabase Realtime subscriptions listen for:

INSERT events

DELETE events

The UI updates instantly without manual refresh.

🚀 Deployment

## 🔐 Environment Variables

Create a `.env.local` file in the root directory and add:

NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

Deployment Steps

Push project to GitHub

Import repository into Vercel

Add environment variables

Update Supabase Site URL

Configure Google OAuth redirect URI

Deploy

🧩 Challenges & Solutions
OAuth Redirect Issues

Problem: Login failed in production
Solution: Updated Supabase Site URL and Google OAuth redirect URI.

Data Isolation

Problem: Users could see others' bookmarks
Solution: Implemented user_id filtering + RLS policy.

React State Warning

Problem: setState inside effect warning
Solution: Proper async function handling inside useEffect.

📂 Project Structure
app/
auth/
dashboard/
components/
lib/

📈 What This Project Demonstrates

OAuth authentication flow understanding

Secure database design

Real-time event subscriptions

Protected routing

Production deployment workflow

Debugging & environment configuration skills

👨‍💻 Author

Shubhangi Meena

Backend developer transitioning toward secure full-stack and cloud-focused architecture.
