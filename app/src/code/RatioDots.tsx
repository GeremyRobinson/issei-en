import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, useSyncExternalStore, type ComponentType, type CSSProperties, type MutableRefObject } from "react"
import { addPropertyControls, ControlType } from "../studio.js"

/**
 * Ratio Dots: one dot per part of a ratio like "1:2", laid out as an evenly spaced shape
 * (2 parts side by side, 3 a triangle, 4 a square, 5 a pentagon...). Studio can't create a
 * number of layers from a CMS value, so this part is code; size, spacing and colours are controls.
 */

type Show = "amino" | "catechin"
type State = { ratio: string; show: Show } | null

let state: State = null
const listeners = new Set<() => void>()
function publish(next: State) {
    if (state && next && state.ratio === next.ratio && state.show === next.show) return
    state = next
    for (const listener of listeners) listener()
}
function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}
function useRatioState(): State {
    return useSyncExternalStore(subscribe, () => state, () => null)
}

function parseRatio(ratio: string): [number, number] {
    const [a = "", b = ""] = String(ratio ?? "").split(":")
    const clean = (value: string) => {
        const parsed = Number.parseInt(value.trim(), 10)
        return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 12) : 0
    }
    return [clean(a), clean(b)]
}

function layout(total: number, dot: number, gap: number) {
    if (total <= 0) return { points: [] as { x: number; y: number }[], size: dot }
    const spacing = dot + gap
    let raw: { x: number; y: number }[] = []
    if (total === 1) raw = [{ x: 0, y: 0 }]
    else if (total === 2) raw = [{ x: -spacing / 2, y: 0 }, { x: spacing / 2, y: 0 }]
    else {
        const radius = spacing / (2 * Math.sin(Math.PI / total))
        const start = -Math.PI / 2 - (total % 2 === 0 ? Math.PI / total : 0)
        for (let i = 0; i < total; i++) {
            const angle = start + (i / total) * Math.PI * 2
            raw.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) })
        }
    }
    const xs = raw.map((p) => p.x)
    const ys = raw.map((p) => p.y)
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2
    const extent = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) + dot
    const scale = extent > 100 ? 100 / extent : 1
    return { points: raw.map((p) => ({ x: 50 + (p.x - cx) * scale, y: 50 + (p.y - cy) * scale })), size: dot * scale }
}

interface RatioDotsProps {
    ratio: string
    level: number
    total: number
    show: Show
    dotSize: number
    gap: number
    filledColor: string
    emptyColor: string
    stagger: number
    style?: CSSProperties
}

/**
 * @studioSupportedLayoutWidth any
 * @studioSupportedLayoutHeight any
 * @studioIntrinsicWidth 100
 * @studioIntrinsicHeight 100
 */
export default function RatioDots(props: RatioDotsProps) {
    const { ratio, level, total, show, dotSize, gap, filledColor, emptyColor, stagger, style } = props
    // With no ratio, show a level out of a total instead (e.g. roast 2 of 6).
    const useLevel = !String(ratio ?? "").includes(":") && Number.isFinite(total) && total > 0
    const [amino, catechin] = useLevel
        ? [Math.max(0, Math.min(Math.round(level || 0), Math.round(total))), Math.max(0, Math.round(total) - Math.max(0, Math.min(Math.round(level || 0), Math.round(total))))]
        : parseRatio(ratio)
    const { points, size } = useMemo(() => layout(amino + catechin, dotSize ?? 40, gap ?? 10), [amino, catechin, dotSize, gap])

    useEffect(() => {
        if (useLevel) return
        publish({ ratio: `${amino}:${catechin}`, show: show ?? "amino" })
    }, [amino, catechin, show, useLevel])
    useEffect(() => () => publish(null), [])

    const lit = (index: number) => (show === "catechin" ? index >= amino : index < amino)
    const order = (index: number) => (show === "catechin" ? index - amino : index)

    return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" style={{ ...style, display: "block", width: "100%", height: "100%", overflow: "visible" }}>
            {points.map((point, index) => (
                <circle
                    key={index}
                    cx={point.x}
                    cy={point.y}
                    r={size / 2}
                    style={{
                        fill: lit(index) ? filledColor : emptyColor,
                        transition: `fill 0.2s ease-in-out ${Math.max(0, order(index)) * (stagger ?? 0.1)}s`,
                    }}
                />
            ))}
        </svg>
    )
}

RatioDots.displayName = "Ratio Dots"

addPropertyControls(RatioDots, {
    ratio: { type: ControlType.String, title: "Ratio", defaultValue: "1:2" },
    level: { type: ControlType.Number, title: "Level", defaultValue: 0, min: 0, max: 12, step: 1 },
    total: { type: ControlType.Number, title: "Total", defaultValue: 0, min: 0, max: 12, step: 1 },
    show: { type: ControlType.Enum, title: "Show", options: ["amino", "catechin"], optionTitles: ["Amino acids", "Catechins"], defaultValue: "amino" },
    dotSize: { type: ControlType.Number, title: "Dot Size", defaultValue: 40, min: 5, max: 100, step: 1, unit: "%" },
    gap: { type: ControlType.Number, title: "Gap", defaultValue: 10, min: 0, max: 100, step: 1, unit: "%" },
    filledColor: { type: ControlType.Color, title: "Filled", defaultValue: "rgb(0, 0, 0)" },
    emptyColor: { type: ControlType.Color, title: "Empty", defaultValue: "rgb(204, 204, 204)" },
    stagger: { type: ControlType.Number, title: "Stagger", defaultValue: 0.1, min: 0, max: 1, step: 0.05, unit: "s" },
})

// --- Caption value: the ratio, read the other way round while catechins are shown, with the text morph ---

const STEP_MS = 35

function morphFrames(from: string, to: string): string[] {
    const steps = Math.max(from.length, to.length)
    const frames: string[] = []
    for (let i = 1; i <= steps; i++) {
        const head = to.slice(0, i)
        const length = Math.round(from.length + (to.length - from.length) * (i / steps))
        frames.push(head + from.slice(i, i + Math.max(0, length - head.length)))
    }
    return frames
}

export function withRatioValue(Component): ComponentType {
    return forwardRef(function RatioValue(props: any, ref) {
        const current = useRatioState()
        const elementRef = useRef<HTMLElement | null>(null)
        const lastText = useRef<string | null>(null)
        const timer = useRef<number | null>(null)

        const text = current ? (current.show === "catechin" ? current.ratio.split(":").reverse().join(":") : current.ratio) : undefined

        const setRefs = (node: HTMLElement | null) => {
            elementRef.current = node
            if (typeof ref === "function") ref(node)
            else if (ref) (ref as MutableRefObject<unknown>).current = node
        }

        useLayoutEffect(() => {
            const element = elementRef.current
            if (!element) return
            if (timer.current) window.clearInterval(timer.current)
            const target = element.textContent ?? ""
            const previous = lastText.current
            lastText.current = target
            if (previous === null || previous === target) return
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
            const node = walker.nextNode() as Text | null
            if (!node) return
            const frames = morphFrames(previous, target)
            node.nodeValue = previous
            let step = 0
            timer.current = window.setInterval(() => {
                if (step >= frames.length) {
                    if (timer.current) window.clearInterval(timer.current)
                    node.nodeValue = target
                    timer.current = null
                    return
                }
                node.nodeValue = frames[step]
                step += 1
            }, STEP_MS)
        })

        useEffect(() => () => {
            if (timer.current) window.clearInterval(timer.current)
        }, [])

        return text === undefined ? <Component ref={setRefs} {...props} /> : <Component ref={setRefs} {...props} text={text} />
    })
}
