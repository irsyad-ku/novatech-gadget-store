"use client"

import { useRouter } from "next/navigation"

export default function BackButton() {

const router = useRouter()

return (
<button
onClick={() => router.back()}
className="
flex items-center gap-2
text-gray-600 hover:text-cyan-600
transition font-medium
mb-6
"
> <span className="text-xl">←</span>
Back </button>
)
}
