import { useMemo, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "../studio.js"

interface SweetnessSquareProps {
    ratio: string
    aminoColor: string
    catechinColor: string
    gap: number
    radius: number
    style?: CSSProperties
}

function toParts(value: string): number {
    const parsed = Number.parseInt(String(value ?? "").trim(), 10)
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 20) : 0
}

/**
 * One column per part of the ratio: amino acids first, catechins after.
 * @studioSupportedLayoutWidth any
 * @studioSupportedLayoutHeight any
 * @studioIntrinsicWidth 200
 * @studioIntrinsicHeight 200
 */
export default function SweetnessSquare(props: SweetnessSquareProps) {
    const { ratio, aminoColor, catechinColor, gap, radius, style } = props
    const segments = useMemo(() => {
        const [aminoRaw = "", catechinRaw = ""] = String(ratio ?? "").split(":")
        const amino = toParts(aminoRaw)
        const catechin = toParts(catechinRaw)
        return [
            ...Array.from({ length: amino }, () => aminoColor),
            ...Array.from({ length: catechin }, () => catechinColor),
        ]
    }, [ratio, aminoColor, catechinColor])

    return (
        <div style={{ ...style, display: "flex", gap: Math.max(0, gap || 0), width: "100%", height: "100%", boxSizing: "border-box" }}>
            {segments.map((color, index) => (
                <div key={`sweetness-part-${index}`} style={{ flex: 1, height: "100%", backgroundColor: color, borderRadius: Math.max(0, radius || 0) }} />
            ))}
        </div>
    )
}

SweetnessSquare.displayName = "Sweetness Square"

addPropertyControls(SweetnessSquare, {
    ratio: { type: ControlType.String, title: "Ratio", defaultValue: "1:2" },
    aminoColor: { type: ControlType.Color, title: "Amino", defaultValue: "rgb(205, 226, 166)" },
    catechinColor: { type: ControlType.Color, title: "Catechin", defaultValue: "rgb(20, 100, 31)" },
    gap: { type: ControlType.Number, title: "Gap", defaultValue: 5, min: 0, max: 40, step: 1 },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 0, min: 0, max: 999, step: 1 },
})
