"use client"

import dynamic from "next/dynamic"
import { MotionConfig } from "framer-motion"
import type { PortfolioData } from "@/db/schema"
import type { TemplateName } from "@/lib/templates"

// Un chunk par template : un visiteur ne télécharge que celui du portfolio affiché.
const TEMPLATE_MAP = {
  minimal: dynamic(() => import("./MinimalTemplate").then((m) => m.MinimalTemplate)),
  creative: dynamic(() => import("./CreativeTemplate").then((m) => m.CreativeTemplate)),
  business: dynamic(() => import("./BusinessTemplate").then((m) => m.BusinessTemplate)),
  developer: dynamic(() => import("./DeveloperTemplate").then((m) => m.DeveloperTemplate)),
  artist: dynamic(() => import("./ArtistTemplate").then((m) => m.ArtistTemplate)),
  consultant: dynamic(() => import("./ConsultantTemplate").then((m) => m.ConsultantTemplate)),
  founder: dynamic(() => import("./FounderTemplate").then((m) => m.FounderTemplate)),
  photographer: dynamic(() => import("./PhotographerTemplate").then((m) => m.PhotographerTemplate)),
  academic: dynamic(() => import("./AcademicTemplate").then((m) => m.AcademicTemplate)),
  video: dynamic(() => import("./VideoTemplate").then((m) => m.VideoTemplate)),
  designer: dynamic(() => import("./DesignerTemplate").then((m) => m.DesignerTemplate)),
  agency: dynamic(() => import("./AgencyTemplate").then((m) => m.AgencyTemplate)),
} satisfies Record<TemplateName, unknown>

export function PortfolioTemplate({ data }: { data: PortfolioData }) {
  const Template = TEMPLATE_MAP[data.portfolio.template as TemplateName] ?? TEMPLATE_MAP.minimal
  return (
    <MotionConfig reducedMotion="user">
      <div className="light bg-background text-foreground scheme-light">
        <Template {...data} />
      </div>
    </MotionConfig>
  )
}
