"use client"

import { useState, useEffect } from "react"

export default function ScrollToTop() {

const [visible, setVisible] = useState(false)

useEffect(() => {

const toggleVisibility = () => {

  if (window.scrollY > 300) {
    setVisible(true)
  } else {
    setVisible(false)
  }

}

window.addEventListener("scroll", toggleVisibility)

return () => window.removeEventListener("scroll", toggleVisibility)

}, [])

const scrollToTop = () => {

window.scrollTo({
  top: 0,
  behavior: "smooth"
})

}

if (!visible) return null

return (

<button
  onClick={scrollToTop}
  className="
    fixed bottom-6 right-6
    bg-gradient-to-r from-cyan-500 to-blue-500
    text-white
    w-12 h-12
    rounded-full
    shadow-lg
    hover:scale-110
    transition
    z-50
  "
>
  ↑
</button>

)

}
