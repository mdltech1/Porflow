import type { PortfolioData } from "@/db/schema"
import { MinimalTemplate } from "./MinimalTemplate"
import { CreativeTemplate } from "./CreativeTemplate"
import { BusinessTemplate } from "./BusinessTemplate"
import { DeveloperTemplate } from "./DeveloperTemplate"
import { ArtistTemplate } from "./ArtistTemplate"

const TEMPLATE_MAP = {
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  business: BusinessTemplate,
  developer: DeveloperTemplate,
  artist: ArtistTemplate,
} as const

export type TemplateName = keyof typeof TEMPLATE_MAP

export function PortfolioTemplate({ data }: { data: PortfolioData }) {
  const Template = TEMPLATE_MAP[data.portfolio.template as TemplateName] ?? MinimalTemplate
  return <Template {...data} />
}
