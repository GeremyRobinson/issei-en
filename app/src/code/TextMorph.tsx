import { forwardRef, useLayoutEffect, useRef, type ComponentType, type MutableRefObject } from "react"

/**
 * Text morph: when a text layer's content changes (for example between variants),
 * the new text types in over the old one from left to right, the way the Fragment rails text does.
 * Studio can't animate one string into another natively, so this is the only code involved.
 */

// Time between each step of the morph, in milliseconds.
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

function textNodesOf(element: HTMLElement): Text[] {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    while (walker.nextNode()) nodes.push(walker.currentNode as Text)
    return nodes
}

export function withTextMorph(Component): ComponentType {
    return forwardRef(function TextMorph(props: any, ref) {
        const elementRef = useRef<HTMLElement | null>(null)
        const lastText = useRef<string | null>(null)
        const running = useRef<{ timer: number; nodes: Text[]; values: (string | null)[] } | null>(null)

        const setRefs = (node: HTMLElement | null) => {
            elementRef.current = node
            if (typeof ref === "function") ref(node)
            else if (ref) (ref as MutableRefObject<unknown>).current = node
        }

        const stop = () => {
            const current = running.current
            if (!current) return
            window.clearInterval(current.timer)
            current.nodes.forEach((node, index) => (node.nodeValue = current.values[index]))
            running.current = null
        }

        useLayoutEffect(() => {
            const element = elementRef.current
            if (!element) return
            stop()
            const target = element.textContent ?? ""
            const previous = lastText.current
            lastText.current = target
            if (previous === null || previous === target) return
            if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

            const nodes = textNodesOf(element)
            if (nodes.length === 0) return
            const values = nodes.map((node) => node.nodeValue)
            const frames = morphFrames(previous, target)
            nodes.forEach((node, index) => (node.nodeValue = index === 0 ? previous : ""))

            let step = 0
            const timer = window.setInterval(() => {
                if (step >= frames.length) {
                    stop()
                    return
                }
                nodes[0].nodeValue = frames[step]
                step += 1
            }, STEP_MS)
            running.current = { timer, nodes, values }
        })

        useLayoutEffect(() => () => stop(), [])

        return <Component ref={setRefs} {...props} />
    })
}
