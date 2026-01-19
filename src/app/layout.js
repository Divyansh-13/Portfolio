'use client'
import './globals.css'
import { useEffect } from 'react'
import { initSmoothScroll } from '@/lib/smoothScroll'

export default function RootLayout({ children }) {
  useEffect(() => {
    initSmoothScroll()
  }, [])

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
