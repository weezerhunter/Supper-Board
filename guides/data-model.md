# Data model

The board keeps everything in its artifact database: JSON documents grouped into collections. The page, the scheduled tasks, and you (through Claude) all read and write the same documents. Dates are local `YYYY-MM-DD` strings.

## Meals

### `meals`: what's in your kitchen
A queue with no dates. Cook them in any order.

| Field | Type | Notes |
|---|---|---|
| `kind` | `"cook"` \| `"leftovers"` | |
| `title`, `details` | string | "Chicken fajitas" |
| `taste` | string | One short line on how it tastes. Shown on the card |
| `main` | string[] | The 3 to 5 main ingredients |
| `protein` | string | "the chicken thighs (about 1.5 lb)" |
| `thaw` | string | What to move to the fridge the night before. `""` when nothing is frozen |
| `thawDone` | bool | Set by the thaw reminder |
| `useBy` | string | Cook-or-freeze-by date for fresh food. `""` when frozen |
| `pick` | string | The date someone chose it for, or `""` |
| `leftovers` | bool | `false` if it makes none |
| `rating` | 0–5 | |
| `addedAt` | string | ISO time |
| `recipe` | object | `{serves, time, oven?, ingredients: [], steps: [], tip}` |

Leftovers are `{kind: "leftovers", title, from, cookedOn, useBy}`. The board adds them when you tap Cooked and gives them 3 days.

The plate drawings and card colors are worked out from the title, protein and ingredients, so there are no images to store. Timers are read from the recipe steps ("simmer 15 to 20 minutes").

### `draft`: the next batch
Same shape as a queue meal, plus `fresh` (`true` = cook within 2 days, `false` = freeze on arrival) and `swapOut` (someone tapped **Swap**).

### `history`
Cooked meals, with `date`, `cookedAt` and `rating`.

### `notes`, `ideas`
`{meal: <meal id>, text, at}` and `{text, at}`.

## Groceries

- `grocery`: `{text, at}`, quick additions for the next order.
- `staples`: `{name, group, status, order}`. `status` is `"have"`, `"low"` or `"unknown"`. "Low" goes on the next order; the board asks about "unknown" ones when a new recipe needs them.
- `freezer`: `{name, forMeal, meal, at}`.
- `products`: `{item, name, itemId, size, backupName, backupItemId, lastChecked}`. The exact product to buy for each item. Only the Thursday task uses it.

### `plan/current`
`status`, `perOrder` (new meals per order: 2, 3 or 4), `guidelines` (your food rules), `pickup` (delivery day text, "Sun Jan 3, afternoon delivery"), `statusNote`, `ordersSeen`.

### `plan/draft`
`pickup`, `summary`, `prep`, `groceries: [{section, items: []}]`, `cartItems`, `cartUrl`, `orderText`, `orderDocUrl`, `included: {grocery: [ids], staples: [ids]}`.

## Home tab

- `todos`: `{text, due, by, at, done, doneAt, doneBy}`
- `home/weather` and `home/calendar`: written by the [sync task](../automation/4-home-sync-task.md)
- `calOutbox`: `{title, date, time, by, at, status: "pending"}`, events added on a device that can't reach the calendar
- `jobs/reorder`: status of the [one-tap reorder](home-screen.md)

## Status flow

```mermaid
stateDiagram-v2
  [*] --> active
  active --> drafted: 2 or fewer meals left, Tuesday task suggests more
  drafted --> approved: you tap Approve order
  approved --> drafted: you tap Make a change
  approved --> list_ready: Thursday task builds the list
  list_ready --> ordered: you tap "I placed the order"
  ordered --> active: you tap "Groceries arrived"
```
