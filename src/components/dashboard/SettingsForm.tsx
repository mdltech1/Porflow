"use client"

import { SITE_HOST } from "@/lib/site"
import { useState, useTransition, useEffect } from "react"
import { useRouter } from "next/navigation"
import { checkUsernameAvailability, togglePublishAction } from "@/actions/profile"
import { deleteAccountAction, updateUsernameAction } from "@/actions/settings"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Check, Loader2, AlertTriangle, Globe, AtSign } from "lucide-react"

interface SettingsFormProps {
  currentUsername: string
  isPublished: boolean
}

export function SettingsForm({ currentUsername, isPublished }: SettingsFormProps) {
  const [username, setUsername] = useState(currentUsername)
  // Dernière réponse du serveur, associée au nom vérifié.
  const [check, setCheck] = useState<{ username: string; status: "available" | "taken" | "invalid" } | null>(null)
  const [published, setPublished] = useState(isPublished)
  const [isPending, startTransition] = useTransition()
  const [isPublishPending, startPublishTransition] = useTransition()

  const needsCheck = username !== currentUsername && username.length >= 3
  const usernameStatus = !needsCheck ? "idle" : check?.username === username ? check.status : "checking"

  useEffect(() => {
    if (!needsCheck) return
    const timer = setTimeout(async () => {
      const result = await checkUsernameAvailability(username)
      setCheck({ username, status: result.error ? "invalid" : result.available ? "available" : "taken" })
    }, 500)
    return () => clearTimeout(timer)
  }, [username, needsCheck])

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
      else { setPublished(checked); toast.success(checked ? "Portfolio publié !" : "Portfolio dépublié") }
    })
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Paramètres</h1>
        <p className="text-white/40 text-sm mt-1">Gérez votre compte et votre portfolio</p>
      </div>
      {/* Publication */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
              <Globe className={`w-4 h-4 ${published ? "text-emerald-400" : "text-white/30"}`} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white/80">Publication</p>
              <p className="text-xs text-white/30 mt-0.5">
                {published
                  ? `Accessible sur ${SITE_HOST}/${currentUsername}`
                  : "Seul vous pouvez voir votre portfolio"}
              </p>
            </div>
          </div>
          <Switch
            aria-label="Publier le portfolio"
            checked={published}
            onCheckedChange={handlePublishToggle}
            disabled={isPublishPending}
            className="data-[state=checked]:bg-indigo-600"
          />
        </div>
      </div>

      {/* Username */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <AtSign className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white/80">Nom d&apos;utilisateur</p>
            <p className="text-xs text-white/30 mt-0.5">Votre URL publique : {SITE_HOST}/username</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex flex-1 items-center">
            <span className="bg-white/5 border border-white/8 border-r-0 rounded-l-xl px-2.5 sm:px-3 py-2.5 text-xs text-white/30 whitespace-nowrap">
              {SITE_HOST}/
            </span>
            <Input
              aria-label="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase())}
              className="rounded-l-none bg-white/5 border-white/8 text-white focus-visible:ring-indigo-500"
            />
          </div>
          <button
            onClick={handleUsernameUpdate}
            disabled={isPending || usernameStatus !== "available"}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all disabled:opacity-30 shrink-0"
          >
            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Changer"}
          </button>
        </div>

        <div className="text-xs">
          {usernameStatus === "checking" && <span className="text-white/30 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Vérification...</span>}
          {usernameStatus === "available" && <span className="text-emerald-400 flex items-center gap-1"><Check className="w-3 h-3" /> Disponible</span>}
          {usernameStatus === "taken" && <span className="text-red-400">Ce nom est déjà pris</span>}
          {usernameStatus === "invalid" && <span className="text-red-400">Nom réservé ou invalide (3-30 caractères : lettres minuscules, chiffres, tirets)</span>}
        </div>
      </div>

      <DeleteAccount username={currentUsername} />
    </div>
  )
}

function DeleteAccount({ username }: { username: string }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [confirmation, setConfirmation] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteAccountAction(confirmation)
      if (result.error) { toast.error(result.error); return }
      router.replace("/")
      router.refresh()
    })
  }

  return (
    <div className="border border-red-500/20 rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white/80">Supprimer le compte</p>
            <p className="text-xs text-white/30 mt-0.5">Action irréversible — toutes vos données seront perdues</p>
          </div>
        </div>
        {!isOpen && (
          <button onClick={() => setIsOpen(true)}
            className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-medium transition-colors">
            Supprimer
          </button>
        )}
      </div>

      {isOpen && (
        <div className="space-y-3">
          <label htmlFor="delete-confirmation" className="block text-xs text-white/50">
            Saisissez <strong className="text-white/80">{username}</strong> pour confirmer
          </label>
          <Input id="delete-confirmation" autoComplete="off" value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            className="bg-white/5 border-white/8 text-white focus-visible:ring-red-500" />
          <div className="flex gap-2">
            <button onClick={() => { setIsOpen(false); setConfirmation("") }}
              className="px-4 py-2 rounded-xl border border-white/10 text-white/50 hover:text-white text-xs font-medium transition-colors">
              Annuler
            </button>
            <button onClick={handleDelete} disabled={isPending || confirmation !== username}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors disabled:opacity-30">
              {isPending && <Loader2 className="w-3 h-3 animate-spin" />}
              Supprimer définitivement
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
