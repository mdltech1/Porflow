"use client"

import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { profileSchema, type ProfileInput } from "@/lib/validations/profile"
import { updateProfileAction } from "@/actions/profile"
// import { generateBioAction } from "@/actions/ai"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ImageUpload } from "@/components/ui/ImageUpload"
import { Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import type { User } from "@/db/schema"

export function ProfileForm({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition()
  // const [isGenerating, startGenerating] = useTransition()

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name ?? "",
      profession: user.profession ?? "",
      bio: user.bio ?? "",
      image: user.image ?? "",
    },
  })

  function onSubmit(data: ProfileInput) {
    startTransition(async () => {
      const result = await updateProfileAction(data)
      if (result?.error) toast.error(result.error)
      else toast.success("Profil mis à jour !")
    })
  }

  const image = form.watch("image")

  // function handleGenerateBio() {
  //   const name = form.getValues("name")
  //   const profession = form.getValues("profession")
  //   startGenerating(async () => {
  //     const result = await generateBioAction({ name, profession })
  //     if (result.error) {
  //       toast.error(result.error)
  //     } else if (result.bio) {
  //       form.setValue("bio", result.bio)
  //       toast.success("Bio générée !")
  //     }
  //   })
  // }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 max-w-2xl">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Profil</h1>
        <p className="text-white/40 text-sm mt-1">Votre identité visible sur votre portfolio</p>
      </div>

      {/* Avatar */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
        <p className="text-sm font-semibold text-white/50 mb-4">Photo de profil</p>
        <ImageUpload
          value={image ?? ""}
          onChange={(url) => form.setValue("image", url)}
          endpoint="avatar"
          label="Photo de profil"
          aspectRatio="square"
        />
      </div>

      {/* Info */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-5">
        <p className="text-sm font-semibold text-white/50">Informations</p>

        <div className="space-y-1.5">
          <Label className="text-white/40 text-xs">Nom complet *</Label>
          <Input
            placeholder="Jean Dupont"
            {...form.register("name")}
            className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500"
          />
          {form.formState.errors.name && (
            <p className="text-xs text-red-400">{form.formState.errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label className="text-white/40 text-xs">Profession</Label>
          <Input
            placeholder="Développeur Full-Stack"
            {...form.register("profession")}
            className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-white/40 text-xs">Bio</Label>
            <span className="text-xs text-white/20">{form.watch("bio")?.length ?? 0}/500</span>
          </div>
          <Textarea
            placeholder="Présentez-vous en quelques mots..."
            rows={4}
            maxLength={500}
            {...form.register("bio")}
            className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500 resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
      >
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Enregistrer
      </button>
    </form>
  )
}
