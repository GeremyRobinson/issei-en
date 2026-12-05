import { forwardRef, useLayoutEffect, useRef, type ComponentType, type MutableRefObject } from "react"

/**
 * Text morph: when a text layer's content changes, the new text types in over the old one
 * from left to right, the way the Fragment rails text does.
 *
 * It works in two situations:
 * 1. The layer stays on screen and its text changes (variants, hover).
 * 2. The page changes and a layer in the same place on the new page shows different text,
 *    for example the Details text when going from one item to another. Each layer saves its
 *    text outside the page; if no matching layer appears within a second (you left for
 *    another kind of page), the saved text is cleared and the next arrival just appears.
 */

// Time between each step of the morph, in milliseconds.
const STEP_MS = 35
// Longest a morph may take; long text (a description) advances several letters per step.
const MAX_DURATION_MS = 700
// How long saved text waits for the next page before it is cleared.
const CARRY_OVER_MS = 1000
// How many named parent layers make up a layer's key.
const KEY_DEPTH = 4

type Saved = { text: string; owner: number; clear?: number }
const saved = new Map<string, Saved>()
let nextOwner = 1

function keyOf(element: HTMLElement): string {
    const names: string[] = []
    let node: HTMLElement | null = element
    while (node && names.length < KEY_DEPTH) {
        const name = node.getAttribute("data-studio-name")
        if (name) names.unshift(name)
        node = node.parentElement
    }
    return names.join("/")
}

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
        const owner = useRef(0)
        const key = useRef("")
        const running = useRef<{ timer: number; nodes: Text[]; values: (string | null)[] } | null>(null)

        if (!owner.current) owner.current = nextOwner++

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
            if (!key.current) key.current = keyOf(element)

            // Text from this layer's last render, or from the matching layer on the previous page.
            let previous = lastText.current
            const entry = key.current ? saved.get(key.current) : undefined
            if (previous === null && entry && entry.owner !== owner.current) previous = entry.text
            if (entry?.clear) window.clearTimeout(entry.clear)
            lastText.current = target
            if (key.current) saved.set(key.current, { text: target, owner: owner.current })

            if (previous === null || previous === target) return
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

            const nodes = textNodesOf(element)
            if (nodes.length === 0) return
            const values = nodes.map((node) => node.nodeValue)
            const frames = morphFrames(previous, target)
            const perStep = Math.max(1, Math.ceil((frames.length * STEP_MS) / MAX_DURATION_MS))
            nodes.forEach((node, index) => (node.nodeValue = index === 0 ? previous : ""))

            let step = 0
            const timer = window.setInterval(() => {
                if (step >= frames.length) {
                    stop()
                    return
                }
                nodes[0].nodeValue = frames[step]
                step += perStep
            }, STEP_MS)
            running.current = { timer, nodes, values }
        })

        useLayoutEffect(
            () => () => {
                stop()
                const entry = key.current ? saved.get(key.current) : undefined
                if (!entry || entry.owner !== owner.current) return
                const me = owner.current
                entry.clear = window.setTimeout(() => {
                    if (saved.get(key.current)?.owner === me) saved.delete(key.current)
                }, CARRY_OVER_MS)
            },
            []
        )

        return <Component ref={setRefs} {...props} />
    })
}
