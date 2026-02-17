"use client"

import { createClient } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const supabase = createClient()
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="flex justify-between items-center p-4 border-b">
      <h1 className="text-xl font-bold">Smart Bookmark</h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </div>
  )
}
