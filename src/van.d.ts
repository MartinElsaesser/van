export interface State<T> {
    val: T
    readonly oldVal: T
    readonly rawVal: T
}

// Defining readonly view of State<T> for covariance.
// Basically we want StateView<string> to implement StateView<string | number>
export type StateView<T> = Readonly<State<T>>

export type Val<T> = State<T> | T

export type Primitive = string | number | boolean | bigint

export type PropValue = Primitive | ((e: any) => void) | null

export type PropValueOrDerived = PropValue | StateView<PropValue> | (() => PropValue)


export type BaseProps = { class?: PropValueOrDerived; is?: string }
export type Props = Record<string, PropValueOrDerived> & BaseProps


export type PropsWithKnownKeys<ElementType> = Partial<{ [K in keyof ElementType]: ElementType[K] }>

export type ValidChildDomValue = Primitive | Node | null | undefined

export type BindingFunc = ((dom?: Node) => ValidChildDomValue) | ((dom?: Element) => Element)

export type ChildDom = ValidChildDomValue | StateView<Primitive | null | undefined> | BindingFunc | readonly ChildDom[]

export type TagFunc<Result> = (first?: Props & PropsWithKnownKeys<Result>, ...rest: readonly ChildDom[]) => Result


// html tags
export type HTMLTagFunc<Result> = (first?: BaseProps & PropsWithKnownKeys<Result>, ...rest: readonly ChildDom[]) => Result

type HTMLTags = {
    [K in keyof HTMLElementTagNameMap]: HTMLTagFunc<HTMLElementTagNameMap[K]>
}

declare function state<T>(): State<T>
declare function state<T>(initVal: T): State<T>

type LooseAutocomplete<T extends string> = T | Omit<string, T>; // source: https://github.com/kstratis/matt-pocock-typescript-tips/blob/main/12_sparkle_of_autocomplete.tsx
type NameSpaceURI = LooseAutocomplete<"http://www.w3.org/2000/svg" | "http://www.w3.org/1998/Math/MathML">

type NamespaceTags = (<T extends NameSpaceURI>(namespaceURI: T) =>
    T extends "http://www.w3.org/2000/svg" ?
    {
        [K in keyof SVGElementTagNameMap]: HTMLTagFunc<SVGElementTagNameMap[K]>
    } :
    T extends "http://www.w3.org/1998/Math/MathML" ?
    {
        [K in keyof MathMLElementTagNameMap]: HTMLTagFunc<MathMLElementTagNameMap[K]>
    } :
    Readonly<Record<string, TagFunc<Element>>>

);

export interface Van {
    readonly state: typeof state
    readonly derive: <T>(f: () => T) => State<T>
    readonly add: (dom: Element | DocumentFragment, ...children: readonly ChildDom[]) => Element
    readonly tags: HTMLTags & NamespaceTags
    readonly hydrate: <T extends Node>(dom: T, f: (dom: T) => T | null | undefined) => T
}

declare const van: Van

export default van
