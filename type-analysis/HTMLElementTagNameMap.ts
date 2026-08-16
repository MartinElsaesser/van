import { expectTypeOf } from 'expect-type'


type HTMLElementTags = HTMLElementTagNameMap[keyof HTMLElementTagNameMap]
//   ^?


// ensure all Values of HTMLElementTagNameMap extend HTMLElement
type FilterOutHTMLElements<T> = T extends HTMLElement ? never : T;
expectTypeOf<FilterOutHTMLElements<HTMLElementTags>>().toEqualTypeOf<never>();


type Filter<T, FilterCrit> = T extends FilterCrit ? T : never;
type Remove<T, FilterCrit> = T extends FilterCrit ? never : T;
type PrimitiveValues = null | undefined | boolean | number | bigint | string | symbol;

// filter out all primitive values from all HTMLElementTags
type OUT = Filter<HTMLObjectElement[keyof HTMLObjectElement], PrimitiveValues>;
//   ^?
type OUT2 = Remove<HTMLObjectElement[keyof HTMLObjectElement], HTMLElement>;
//   ^?
type Filtered = Exclude<HTMLElementTags, Record<PropertyKey, unknown>>
//   ^?
// HTMLElementTagNameMap

type Probe = HTMLElement["style"]
//   ^?

type Out3 = Filter<Probe, PrimitiveValues>
//   ^?