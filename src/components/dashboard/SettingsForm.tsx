"use client"

import { useState, useTransition, useEffect } from "react"
import { checkUsernameAvailability, togglePublishAction } from "@/actions/profile"
import { updateUsernameAction } from "@/actions/settings"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { Check, Loader2, AlertTriangle } from "lucide-react"

interface SettingsFormProps {
  currentUsername: string
  isPublished: boolean
}

export function SettingsForm({ currentUsername, isPublished }: SettingsFormProps) {
  const [username, setUsername] = useState(currentUsername)
  const [usernameStatus, setUsernameStatus] = useState<"idle" | "checking" | "available" | "taken" | "invalid" | "same">("same")
  const [published, setPublished] = useState(isPublished)
  const [isPending, startTransition] = useTransition()
  const [isPublishPending, startPublishTransition] = useTransition()

  useEffect(() => {
    if (username === currentUsername) {
      setUsernameStatus("same")
      return
    }
    if (username.length < 3) {
      setUsernameStatus("idle")
      return
    }
    setUsernameStatus("checking")
    const timer = setTimeout(async () => {
      const result = await checkUsernameAvailability(username)
      if (result.error) setUsernameStatus("invalid")
      else setUsernameStatus(result.available ? "available" : "taken")
    }, 500)
    return () => clearTimeout(timer)
  }, [username, currentUsername])

  function handleUsernameUpdate() {
    startTransition(async () => {
      const result = await updateUsernameAction(username)
      if (result?.error) toast.error(result.error)
      else toast.success("Nom d'utilisateur mis à jour !")
    })
  }

  function handlePublishToggle(checked: boolean) {
    startPublishTransition(async () => {
      const result = await togglePublishAction(checked)
      if (result?.error) toast.error(result.error)
      else {
        setPublished(checked)
        toast.success(checked ? "Portfolio publié !" : "Portfolio dépublié")
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Publication */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Publication</CardTitle>
          <CardDescription>Rendez votre portfolio visible au public</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Portfolio {published ? "publié" : "non publié"}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {published
                ? `Accessible sur portflow.site/${currentUsername}`
                : "Seul vous pouvez le voir"}
            </p>
          </div>
          <Switch
            checked={published}
            onCheckedChange={handlePublishToggle}
            disabled={isPublishPending}
          />
        </CardContent>
      </Card>

      {/* Username */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nom d&apos;utilisateur</CardTitle>
          <CardDescription>Votre URL publique : portflow.site/username</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Nom d&apos;utilisateur</Label>
            <div className="flex gap-2">
              <div className="flex flex-1 items-center">
                <span className="bg-muted border border-r-0 rounded-l-md px-3 py-2 text-sm text-muted-foreground">
                  portflow.site/
                </span>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase())}
                  className="rounded-l-none"
                />
              </div>
              <Button
                onClick={handleUsernameUpdate}
                disabled={isPending || usernameStatus !== "available"}
                className="bg-indigo-600 hover:bg-indigo-700 shrink-0"
              >
                {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Changer"}
              </Button>
            </div>
            {usernameStatus === "available" && (
              <p className="text-sm text-green-600 flex items-center gap-1"><Check className="w-3 h-3" /> Disponible</p>
            )}
            {usernameStatus === "taken" && (
              <p className="text-sm text-destructive">Ce nom est déjà pris</p>
            )}
            {usernameStatus === "invalid" && (
              <p className="text-sm text-destructive">3-30 caractères, lettres minuscules et tirets uniquement</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-base text-destructive flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Zone de danger
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Supprimer mon compte</p>
              <p className="text-xs text-muted-foreground">Action irréversible — toutes vos données seront perdues</p>
            </div>
            <Button variant="destructive" size="sm" disabled>
              Supprimer
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
