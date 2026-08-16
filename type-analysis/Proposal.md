# Example: div

```
div([props], ...children) => <the created DOM element>
```

`props = {[Key: string]: Value}`

`Key` of props:
* should be of type `string` (according to the docs)
* `Key` could also be of the following types `Symbol | number` but these are unlikely to matter

values (`Value`) of props:
* primitive values (`boolean | number | bigint | string`) + `null`
    * => as is
    * => a `State<primitives | null>` object
    * => a `State` derived property: `<Value>() => Value` (where `Value`is the type of the value)
* `undefined`
    * => `null` => then process as seen above
    * TODO: check if undefined exists
* function
    * event handler: use the `Value` type
    * state-derived on... event handler
* other stuff like Interfaces, Arrays, Records
    * => `unknown` | `primitives | null`
    * => a `State<primitives | null>` object
    * => a `State` derived property: `<Value>() => Value` (where `Value`is the type of the value)

children can be of type:
* `HTMLElement`
* primitive values (`null | undefined | boolean | number | bigint | string | symbol`) => text node will be created
* function (component)
* `State` object
* `State` derived child

questions for values:
* are there functions other than event handlers?
* does `null` exist
* does `undefined` exist
    * how should it be handled?


`children`
feedback instead of allowing Array arguments like these:
```
const {li, ul} = van.tags

const List = ({items}) => ul(items.map(it => li(it)))

van.add(document.body, List({items: ["Item 1", "Item 2", "Item 3"]}))
```

only allow rest arguments like this:
```
const {li, ul} = van.tags

const List = ({items}) => ul(...items.map(it => li(it)))

van.add(document.body, List({items: ["Item 1", "Item 2", "Item 3"]}))
```