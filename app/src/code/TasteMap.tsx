import { forwardRef, useEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "../studio.js"

type Tea = { code: string; title: string; ratio: string; umami: number }

let hovered: Tea | null = null
const listeners = new Set<() => void>()

function setHovered(next: Tea | null) {
    if (next === hovered || (next && hovered && next.code === hovered.code && next.title === hovered.title)) return
    hovered = next
    for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

function useHovered(): Tea | null {
    return useSyncExternalStore(subscribe, () => hovered, () => null)
}

function aminoShare(ratio: string): number | null {
    const [aminoRaw = "", catechinRaw = ""] = String(ratio ?? "").split(":")
    const amino = Number.parseFloat(aminoRaw)
    const catechin = Number.parseFloat(catechinRaw)
    if (!Number.isFinite(amino) || !Number.isFinite(catechin) || amino + catechin <= 0) return null
    return amino / (amino + catechin)
}

function formatNumber(value: number): string {
    const rounded = Math.round(value * 10) / 10
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

function clamp(value: number): number {
    return Math.max(0, Math.min(1, value))
}

interface TasteDotProps {
    ratio: string
    umami: number
    current: boolean
    code: string
    title: string
    sweetMin: number
    sweetMax: number
    umamiMin: number
    umamiMax: number
    size: number
    color: string
    restOpacity: number
    style?: CSSProperties
}

/**
 * One tea's dot on the taste map. Repeat it in a collection list inside a square plot:
 * across is amino acid share (bitter to sweet), up is L-theanine.
 * The wrapper has no height, so every dot measures from the plot's top left corner.
 * The plot is the nearest layer named "Plot"; its height sets how far down a dot can go.
 * @studioSupportedLayoutWidth any-prefer-fixed
 * @studioSupportedLayoutHeight fixed
 */
export default function TasteDot(props: TasteDotProps) {
    const { ratio, umami, current, code, title, sweetMin, sweetMax, umamiMin, umamiMax, size, color, restOpacity, style } = props
    const active = useHovered()
    const wrapperRef = useRef<HTMLDivElement>(null)
    const [plotHeight, setPlotHeight] = useState<number | null>(null)

    useEffect(() => {
        const plot = wrapperRef.current?.closest('[data-studio-name="Plot"]')
        if (!(plot instanceof HTMLElement)) return
        const update = () => setPlotHeight(plot.clientHeight)
        update()
        if (typeof ResizeObserver === "undefined") return
        const observer = new ResizeObserver(update)
        observer.observe(plot)
        return () => observer.disconnect()
    }, [])

    const share = aminoShare(ratio)
    if (share === null || !Number.isFinite(umami)) return <div ref={wrapperRef} style={{ ...style, height: 0 }} />

    const x = clamp((share - sweetMin) / (sweetMax - sweetMin || 1))
    const y = clamp((umami - umamiMin) / (umamiMax - umamiMin || 1))
    const lit = current || (active !== null && active.code === code && active.title === title)
    const dot = Math.max(1, size || 10)

    return (
        <div ref={wrapperRef} style={{ ...style, position: "relative", width: "100%", height: 0, overflow: "visible" }}>
            <div
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered({ code, title, ratio, umami })
                }}
                onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setHovered(null)
                }}
                style={{
                    position: "absolute",
                    left: `${x * 100}%`,
                    top: plotHeight === null ? 0 : (1 - y) * plotHeight,
                    marginTop: plotHeight === null ? `${(1 - y) * 100}%` : 0,
                    width: dot,
                    height: dot,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "50%",
                    backgroundColor: color,
                    opacity: lit ? 1 : restOpacity,
                    transition: "opacity 0.2s ease-in-out",
                }}
            />
        </div>
    )
}

TasteDot.displayName = "Taste Dot"

addPropertyControls(TasteDot, {
    ratio: { type: ControlType.String, title: "Sweetness", defaultValue: "1:2" },
    umami: { type: ControlType.Number, title: "Umami", defaultValue: 2.2, min: 0, max: 10, step: 0.1 },
    current: { type: ControlType.Boolean, title: "Current", defaultValue: true },
    code: { type: ControlType.String, title: "Code", defaultValue: "" },
    title: { type: ControlType.String, title: "Title", defaultValue: "" },
    sweetMin: { type: ControlType.Number, title: "Sweet Min", defaultValue: 0.2, min: 0, max: 1, step: 0.01 },
    sweetMax: { type: ControlType.Number, title: "Sweet Max", defaultValue: 0.4, min: 0, max: 1, step: 0.01 },
    umamiMin: { type: ControlType.Number, title: "Umami Min", defaultValue: 1.5, min: 0, max: 10, step: 0.1 },
    umamiMax: { type: ControlType.Number, title: "Umami Max", defaultValue: 2.5, min: 0, max: 10, step: 0.1 },
    size: { type: ControlType.Number, title: "Dot Size", defaultValue: 10, min: 1, max: 60, step: 1 },
    color: { type: ControlType.Color, title: "Color", defaultValue: "rgb(0, 0, 0)" },
    restOpacity: { type: ControlType.Number, title: "Rest Opacity", defaultValue: 0.25, min: 0, max: 1, step: 0.05 },
})

/** Caption: swaps to the hovered tea's code. */
export function withMapCode(Component): ComponentType {
    return forwardRef(function MapCode(props: any, ref) {
        const tea = useHovered()
        return tea ? <Component ref={ref} {...props} text={tea.code} /> : <Component ref={ref} {...props} />
    })
}

/** Caption: swaps to the hovered tea's title. */
export function withMapTitle(Component): ComponentType {
    return forwardRef(function MapTitle(props: any, ref) {
        const tea = useHovered()
        return tea ? <Component ref={ref} {...props} text={tea.title} /> : <Component ref={ref} {...props} />
    })
}

/** Caption: swaps to the hovered tea's sweetness ratio. */
export function withMapRatio(Component): ComponentType {
    return forwardRef(function MapRatio(props: any, ref) {
        const tea = useHovered()
        return tea ? <Component ref={ref} {...props} text={tea.ratio} /> : <Component ref={ref} {...props} />
    })
}

/** Caption: swaps to the hovered tea's L-theanine number. */
export function withMapUmami(Component): ComponentType {
    return forwardRef(function MapUmami(props: any, ref) {
        const tea = useHovered()
        return tea ? <Component ref={ref} {...props} text={formatNumber(tea.umami)} /> : <Component ref={ref} {...props} />
    })
}
