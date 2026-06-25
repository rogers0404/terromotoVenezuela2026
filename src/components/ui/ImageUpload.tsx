'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  onFilesSelected: (files: File[]) => void
  maxFiles?: number
  className?: string
  existingUrls?: string[]
}

export function ImageUpload({ onFilesSelected, maxFiles = 3, className, existingUrls = [] }: ImageUploadProps) {
  const [previews, setPreviews] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, maxFiles)
    const urls = files.map((f) => URL.createObjectURL(f))
    setPreviews(urls)
    onFilesSelected(files)
  }

  const allPreviews = [...existingUrls, ...previews]

  return (
    <div className={cn('space-y-2', className)}>
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-red-500 transition-colors"
      >
        <p className="text-slate-400 text-sm">📷 Toca para agregar fotos</p>
        <p className="text-slate-600 text-xs mt-1">Máximo {maxFiles} fotos · JPG, PNG, HEIC</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleChange}
      />
      {allPreviews.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {allPreviews.map((url, i) => (
            <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-700">
              <Image src={url} alt="Foto" fill className="object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
