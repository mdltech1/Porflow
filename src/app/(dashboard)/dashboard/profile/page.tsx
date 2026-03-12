"use client"

import { useEffect, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "next-auth/react"
import { profileSchema, type ProfileInput } from "@/lib/validations/profile"
import { updateProfileAction } from "@/actions/profile"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, Save, User } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
  const { data: session } = useSession()
  const [isPending, startTransition] = useTransition()

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", profession: "", bio: "", image: "" },
  })

  useEffect(() => {
    if (session?.user) {
      form.reset({ name: session.user.name ?? "", image: session.user.image ?? "" })
    }
  }, [session, form])

  function onSubmit(data: ProfileInput) {
    startTransition(async () => {
      const result = await updateProfileAction(data)
      if (result?.error) toast.error(result.error)
      else toast.success("Profil mis à jour !")
    })
  }

  const name = form.watch("name")
  const image = form.watch("image")

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Mon profil</h1>
        <p className="text-white/40 text-sm mt-1">Ces informations apparaissent sur votre portfolio public</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* Avatar */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
          <p className="text-sm font-semibold text-white/50 mb-4">Photo de profil</p>
          <div className="flex items-center gap-5">
            <Avatar className="w-16 h-16 ring-2 ring-white/10 shrink-0">
              <AvatarImage src={image ?? ""} />
              <AvatarFallback className="bg-indigo-900 text-indigo-200 text-xl font-bold">
                {name?.[0]?.toUpperCase() ?? <User className="w-6 h-6" />}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <Label className="text-white/40 text-xs">URL de l&apos;image</Label>
              <Input
                placeholder="https://exemple.com/photo.jpg"
                {...form.register("image")}
                className="bg-white/5 border-white/8 text-white placeholder:text-white/20 focus-visible:ring-indigo-500"
              />
              {form.formState.errors.image && (
                <p className="text-xs text-red-400">{form.formState.errors.image.message}</p>
              )}
            </div>
          </div>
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
    </div>
  )
}
