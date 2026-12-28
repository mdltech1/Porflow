"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { useUploadThing } from "@/lib/uploadthing-client"
import { Upload, X, Link, Loader2, ImageIcon, CheckCircle } from "lucide-react"
import Image from "@/components/ui/SafeImage"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface Props {
  value: string
  onChange: (url: string) => void
  endpoint: "avatar" | "projectImage"
  label?: string
  aspectRatio?: "square" | "video"
}

export function ImageUpload({ value, onChange, endpoint, label = "Image", aspectRatio = "square" }: Props) {
  const [mode, setMode] = useState<"upload" | "url">("upload")
  const [urlInput, setUrlInput] = useState(value || "")
  const [progress, setProgress] = useState(0)

  const { startUpload, isUploading } = useUploadThing(endpoint, {
    onUploadProgress: (p) => setProgress(p),
    onClientUploadComplete: (res) => {
      if (res?.[0]?.url) {
        onChange(res[0].url)
        toast.success("Image uploadée !")
        setProgress(0)
      }
    },
    onUploadError: (err) => {
      toast.error(`Erreur upload : ${err.message}`)
      setProgress(0)
    },
  })

  const onDrop = useCallback(async (files: File[]) => {
    if (!files[0]) return
    await startUpload(files)
  }, [startUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".gif", ".webp"] },
    maxFiles: 1,
    maxSize: endpoint === "avatar" ? 4 * 1024 * 1024 : 8 * 1024 * 1024,
    disabled: isUploading,
  })

  const handleUrlApply = () => {
    if (!urlInput.trim()) return
    onChange(urlInput.trim())
    toast.success("URL appliquée !")
  }

  const handleRemove = () => {
    onChange("")
    setUrlInput("")
  }

  return (
    <div className="space-y-3">
      {/* Label + mode toggle */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/55 font-medium">{label}</span>
        <div className="flex items-center bg-white/5 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all",
              mode === "upload" ? "bg-white/10 text-white" : "text-white/55 hover:text-white/80"
            )}>
            <Upload className="w-3 h-3" />
            Upload
          </button>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all",
              mode === "url" ? "bg-white/10 text-white" : "text-white/55 hover:text-white/80"
            )}>
            <Link className="w-3 h-3" />
            URL
          </button>
        </div>
      </div>

      {/* Preview si image présente */}
      {value && (
        <div className={cn(
          "relative overflow-hidden rounded-xl border border-white/10 bg-white/5 group",
          aspectRatio === "square" ? "w-24 h-24" : "w-full h-40"
        )}>
          <Image src={value} alt="preview" fill className="object-cover" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity hover:bg-red-500/80"
           aria-label="Retirer">
            <X className="w-3 h-3 text-white" />
          </button>
          <div className="absolute bottom-1.5 left-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400 drop-shadow-sm" />
          </div>
        </div>
      )}

      {/* Upload zone */}
      {mode === "upload" && (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-xl transition-all cursor-pointer",
            aspectRatio === "video" ? "h-36" : "h-28",
            isDragActive
              ? "border-indigo-500 bg-indigo-500/10"
              : isUploading
              ? "border-white/10 bg-white/3 cursor-not-allowed"
              : "border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 bg-white/3"
          )}>
          <input {...getInputProps({ "aria-label": "Choisir une image" })} />
          <div className="h-full flex flex-col items-center justify-center gap-2 p-4">
            {isUploading ? (
              <>
                <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                <div className="w-full max-w-32">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-white/55 text-center mt-1">{progress}%</p>
                </div>
              </>
            ) : (
              <>
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                  isDragActive ? "bg-indigo-500/20" : "bg-white/5"
                )}>
                  <ImageIcon className={cn("w-5 h-5", isDragActive ? "text-indigo-400" : "text-white/55")} />
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium text-white/55">
                    {isDragActive ? "Déposez ici" : "Glissez une image ou cliquez"}
                  </p>
                  <p className="text-[10px] text-white/55 mt-0.5">
                    JPG, PNG, WebP — max {endpoint === "avatar" ? "4" : "8"} MB
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* URL mode */}
      {mode === "url" && (
        <div className="flex gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            placeholder="https://exemple.com/image.jpg"
            className="flex-1 bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-indigo-500/50 transition-colors"
          />
          <button
            type="button"
            onClick={handleUrlApply}
            disabled={!urlInput.trim()}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-30 shrink-0"
          >
            OK
          </button>
        </div>
      )}
    </div>
  )
}
