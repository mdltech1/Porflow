import type { PortfolioData } from "@/db/schema"
import { MinimalTemplate } from "./MinimalTemplate"
import { CreativeTemplate } from "./CreativeTemplate"
import { BusinessTemplate } from "./BusinessTemplate"
import { DeveloperTemplate } from "./DeveloperTemplate"
import { ArtistTemplate } from "./ArtistTemplate"
import { ConsultantTemplate } from "./ConsultantTemplate"
import { FounderTemplate } from "./FounderTemplate"
import { PhotographerTemplate } from "./PhotographerTemplate"
import { AcademicTemplate } from "./AcademicTemplate"
import { VideoTemplate } from "./VideoTemplate"
import { DesignerTemplate } from "./DesignerTemplate"
import { AgencyTemplate } from "./AgencyTemplate"

const TEMPLATE_MAP = {
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  business: BusinessTemplate,
  developer: DeveloperTemplate,
  artist: ArtistTemplate,
  consultant: ConsultantTemplate,
  founder: FounderTemplate,
  photographer: PhotographerTemplate,
  academic: AcademicTemplate,
  video: VideoTemplate,
  designer: DesignerTemplate,
  agency: AgencyTemplate,
} as const

export type TemplateName = keyof typeof TEMPLATE_MAP

export function PortfolioTemplate({ data }: { data: PortfolioData }) {
  const Template = TEMPLATE_MAP[data.portfolio.template as TemplateName] ?? MinimalTemplate
  return <Template {...data} />
}
