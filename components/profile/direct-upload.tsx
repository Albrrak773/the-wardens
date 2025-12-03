"use client"

import React from "react"
import { Button } from "@/components/ui/button"

interface DirectUploadProps {
  onSuccess: (url: string) => void
  buttonText?: string
  className?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
  isIconOnly?: boolean
  iconClassName?: string
  updateProfile?: (url: string) => Promise<void>
  fileType: "avatar" | "banner"
}

export default function DirectUpload({ onSuccess, buttonText = "Upload Image", className = "" }: DirectUploadProps) {
  return (
    <div>
      <Button disabled className={className}>
        Upload disabled (Supabase removed)
      </Button>
      <p className="text-xs text-gray-400 mt-2">Image uploads have been disabled — Supabase was removed.</p>
    </div>
  )
}
