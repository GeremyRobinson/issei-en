import {
    forwardRef,
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useSyncExternalStore,
    type ComponentType,
    type CSSProperties,
    type KeyboardEvent,
    type MouseEvent,
} from "react"
import { addPropertyControls, ControlType } from "../studio.js"

/*
 * Shows "code, title" in the top bar on Index item pages.
 *
 * ItemLabelSource sits invisibly on the item page with its Code and Title
 * controls connected to the CMS. withItemLabel goes on the top bar "Item"
 * label: it shows "code, title" while an item page is open and falls back
 * to the label's normal text everywhere else. It keeps the label's
 * click-to-scroll-to-cart behavior, same as withCurrentPageCartScroll.
 */

type Part = "code" | "title"

const parts: Record<Part, Map<number, string>> = {
    code: new Map(),
    title: new Map(),
}
const listeners = new Set<() => void>()
let snapshot = ""
let nextOwner = 1

function latest(map: Map<number, string>): string {
    let value = ""
    for (const v of map.values()) value = v
    return value
}

function emit() {
    const code = latest(parts.code)
    const title = latest(parts.title)
    const next = code && title ? code + ", " + title : code || title
    if (next === snapshot) return
    snapshot = next
    for (const listener of listeners) listener()
}

function setPart(part: Part, owner: number, value: string) {
    const map = parts[part]
    map.delete(owner)
    if (value) map.set(owner, value)
}

function clearOwner(owner: number) {
    const a = parts.code.delete(owner)
    const b = parts.title.delete(owner)
    if (a || b) emit()
}

function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

const getSnapshot = () => snapshot
const getServerSnapshot = () => ""

interface ItemLabelSourceProps {
    code: string
    title: string
    style?: CSSProperties
}

/**
 * @studioSupportedLayoutWidth any
 * @studioSupportedLayoutHeight any
 */
export function ItemLabelSource(props: ItemLabelSourceProps) {
    const ownerRef = useRef(0)
    if (!ownerRef.current) ownerRef.current = nextOwner++

    useEffect(() => {
        const owner = ownerRef.current
        setPart("code", owner, String(props.code ?? "").trim())
        setPart("title", owner, String(props.title ?? "").trim())
        emit()
    }, [props.code, props.title])

    useEffect(() => {
        const owner = ownerRef.current
        return () => clearOwner(owner)
    }, [])

    return <div aria-hidden="true" style={{ ...props.style, pointerEvents: "none" }} />
}

addPropertyControls(ItemLabelSource, {
    code: { type: ControlType.String, title: "Code", defaultValue: "" },
    title: { type: ControlType.String, title: "Title", defaultValue: "" },
})

// Text morph (same as TextMorph.tsx): the new label types in over the old one, left to right.
const MORPH_STEP_MS = 35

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

export function withItemLabel(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<HTMLElement, any>(function ItemLabel(props, ref) {
        const label = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
        const elementRef = useRef<HTMLElement | null>(null)
        const previousLabel = useRef("")
        const timer = useRef<number | null>(null)

        const setRefs = useCallback(
            (node: HTMLElement | null) => {
                elementRef.current = node
                if (typeof ref === "function") ref(node)
                else if (ref) (ref as any).current = node
            },
            [ref]
        )

        // Morph from the previous item (or from nothing on arrival) to the new one.
        useLayoutEffect(() => {
            const from = previousLabel.current
            previousLabel.current = label
            if (timer.current) window.clearInterval(timer.current)
            timer.current = null
            const element = elementRef.current
            if (!element || !label || from === label) return
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
            const node = walker.nextNode() as Text | null
            if (!node) return
            const frames = morphFrames(from, label)
            node.nodeValue = from
            let step = 0
            timer.current = window.setInterval(() => {
                if (step >= frames.length) {
                    if (timer.current) window.clearInterval(timer.current)
                    timer.current = null
                    node.nodeValue = label
                    return
                }
                node.nodeValue = frames[step]
                step += 1
            }, MORPH_STEP_MS)
        }, [label])

        useEffect(() => () => {
            if (timer.current) window.clearInterval(timer.current)
        }, [])

        const scroll = useCallback(() => {
            if (typeof document === "undefined") return
            document
                .getElementById("cart")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }, [])

        const handleClick = useCallback(
            (event: MouseEvent<HTMLElement>) => {
                event.preventDefault()
                props.onClick?.(event)
                scroll()
            },
            [props, scroll]
        )

        const handleKeyDown = useCallback(
            (event: KeyboardEvent<HTMLElement>) => {
                props.onKeyDown?.(event)
                if (event.defaultPrevented) return
                if (event.key !== "Enter" && event.key !== " ") return
                event.preventDefault()
                scroll()
            },
            [props, scroll]
        )

        const shared = {
            ...props,
            ref: setRefs,
            role: props.role ?? "button",
            tabIndex: props.tabIndex ?? 0,
            onClick: handleClick,
            onKeyDown: handleKeyDown,
            style: { ...props.style, cursor: "pointer" },
        }

        return label ? <Component {...shared} text={label} /> : <Component {...shared} />
    })
}
