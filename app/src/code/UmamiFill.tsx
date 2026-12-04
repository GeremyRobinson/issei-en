import type { CSSProperties } from "react"
import { addPropertyControls, ControlType } from "../studio.js"

interface UmamiFillProps {
    value: number
    max: number
    fillColor: string
    radius: number
    style?: CSSProperties
}

/**
 * Fills from the bottom in proportion to value / max.
 * @studioSupportedLayoutWidth any
 * @studioSupportedLayoutHeight any
 * @studioIntrinsicWidth 200
 * @studioIntrinsicHeight 200
 */
export default function UmamiFill(props: UmamiFillProps) {
    const { value, max, fillColor, radius, style } = props
    const safeMax = Number.isFinite(max) && max > 0 ? max : 3
    const safeValue = Number.isFinite(value) ? value : 0
    const level = Math.max(0, Math.min(1, safeValue / safeMax))

    return (
        <div style={{ ...style, display: "flex", alignItems: "flex-end", width: "100%", height: "100%", boxSizing: "border-box" }}>
            <div style={{ width: "100%", height: `${level * 100}%`, backgroundColor: fillColor, borderRadius: Math.max(0, radius || 0) }} />
        </div>
    )
}

UmamiFill.displayName = "Umami Fill"

addPropertyControls(UmamiFill, {
    value: { type: ControlType.Number, title: "Value", defaultValue: 2.2, min: 0, max: 10, step: 0.1 },
    max: { type: ControlType.Number, title: "Max", defaultValue: 3, min: 0.1, max: 10, step: 0.1 },
    fillColor: { type: ControlType.Color, title: "Fill", defaultValue: "rgb(205, 226, 166)" },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 0, min: 0, max: 999, step: 1 },
})
