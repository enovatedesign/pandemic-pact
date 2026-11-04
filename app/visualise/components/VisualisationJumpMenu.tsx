import { ReactNode } from "react"

import { DiseaseLabel, PolicyRoadmapEntryTypeHandle } from "@/app/helpers/types"
import { getVisualisationCards, resolveJumpCardItems } from "./helpers"

import ScrollJumpBar from "./ScrollJumpBar"

interface Props {
    policyRoadmapEntryType?: PolicyRoadmapEntryTypeHandle | null
    outbreak?: boolean
    disease?: DiseaseLabel
    actions?: ReactNode
}

const VisualisationJumpMenu = ({
    policyRoadmapEntryType = null,
    outbreak = false,
    disease,
    actions,
}: Props) => {
    const items = resolveJumpCardItems(
        getVisualisationCards({ policyRoadmapEntryType, outbreak, disease }),
        disease,
    )

    return <ScrollJumpBar items={items} actions={actions} />
}

export default VisualisationJumpMenu
