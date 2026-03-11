"use client"

import { useEffect, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSession } from "next-auth/react"
import { profileSchema, type ProfileInput } from "@/lib/validations/profile"
import { updateProfileAction } from "@/actions/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, Save } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
  const { data: session } = useSession()
  const [isPending, startTransition] = useTransition()

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: session?.user?.name ?? "",
      profession: "",
      bio: "",
      image: session?.user?.image ?? "",
    },
  })

  useEffect(() => {
    if (session?.user) {
      form.reset({
        name: session.user.name ?? "",
        image: session.user.image ?? "",
      })
    }
  }, [session, form])

  function onSubmit(data: ProfileInput) {
    startTransition(async () => {
      const result = await updateProfileAction(data)
      if (result?.error) {
        toast.error(result.error)
      } else {
        toast.success("Profil mis à jour !")
      }
    })
  }

  const name = form.watch("name")
  const image = form.watch("image")

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mon profil</h1>
        <p className="text-muted-foreground mt-1">Ces informations apparaissent sur votre portfolio public</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Avatar */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Photo de profil</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={image ?? ""} />
              <AvatarFallback className="bg-indigo-100 text-indigo-700 text-2xl">
                {name?.[0]?.toUpperCase() ?? "U"}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2 flex-1">
              <Label>URL de l&apos;image</Label>
              <Input
                placeholder="https://exemple.com/photo.jpg"
                {...form.register("image")}
              />
              {form.formState.errors.image && (
                <p className="text-sm text-destructive">{form.formState.errors.image.message}</p>
              )}
              <p className="text-xs text-muted-foreground">Collez une URL d&apos;image (Gravatar, GitHub, etc.)</p>
            </div>
          </CardContent>
        </Card>

        {/* Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Informations personnelles</CardTitle>
            <CardDescription>Votre identité professionnelle</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Nom complet *</Label>
              <Input placeholder="Jean Dupont" {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Profession</Label>
              <Input placeholder="Développeur Full-Stack" {...form.register("profession")} />
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                placeholder="Présentez-vous en quelques mots..."
                rows={4}
                maxLength={500}
                {...form.register("bio")}
              />
              <p className="text-xs text-muted-foreground text-right">
                {form.watch("bio")?.length ?? 0}/500
              </p>
            </div>
          </CardContent>
        </Card>

        <Button type="submit" disabled={isPending} className="bg-indigo-600 hover:bg-indigo-700">
          {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Enregistrer les modifications
        </Button>
      </form>
    </div>
  )
}
