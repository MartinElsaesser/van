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

// type NotObject<T> = T[keyof T] extends unknown ? true : false;
type OnlyIndexedTypes<T> = T extends Record<PropertyKey, any> ?
    T extends (...R: any) => any ? never : T
    : never;

type AnythingButObjects<T> = T extends Record<PropertyKey, any> ?
    T extends (...R: any) => any ? T : never
    : T;
type FilterIndexedTypes<T> = T extends unknown ? OnlyIndexedTypes<T> : never;
type RemoveIndexedTypes<T> = T extends unknown ? AnythingButObjects<T> : never;
type TestUnion = string | number | boolean | HTMLElement | Element | HTMLFormElement | HTMLSlotElement | ChildNode | ParentNode | CSSStyleDeclaration | Document | Window | ValidityState | (() => boolean);



type FilteredUnion = RemoveIndexedTypes<TestUnion>
//   ^?
type FilteredUnion2 = RemoveIndexedTypes<string>
//   ^?

type Filtered = Exclude<HTMLObjectElement[keyof HTMLObjectElement], Record<PropertyKey, unknown>>
//   ^?
// HTMLElementTagNameMap

type Probe = HTMLElement["style"]
//   ^?

type Out3 = Filter<Probe, PrimitiveValues>
//   ^?