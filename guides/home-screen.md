# The Home tab

The second half of the board: a shared to-do list, the weather, your household calendar, and an optional one-tap reorder button. To-dos work right away. The rest is optional, and pieces you don't set up stay out of the way.

Settings live in one block in the page, `window.SB_CONFIG`. Ask Claude to change them for you:

| Setting | What it does |
|---|---|
| `agent` | Name of your shopping agent, used in the board's messages |
| `store` | Store named in the copied grocery list |
| `calendarId` | Your shared Google Calendar's id. Blank hides the calendar unless a synced copy exists |
| `reorder` | The one-tap reorder button. `null` hides it |

**Keep your filled-in copy private.** A calendar id is usually an email address, so don't push your own settings to a public repo.

## Weather and calendar

Set up [the home sync task](../automation/4-home-sync-task.md). To read the calendar live as well, publish the board with the `mcp` capability for Google Calendar (`list_events`, `create_event`).

## One-tap reorder

I use this for dog food. Tapping the button starts a Claude scheduled task that has no schedule of its own. It opens the store's site in the Claude desktop app's browser on a home computer that stays on, fills the cart, and **stops at checkout**. A person places the order.

1. Sign in to the store in the Claude app's browser on that computer.
2. Ask Claude to create an on-demand task that requires that computer. Tell it the exact product, the delivery choice, and to stop before placing the order.
3. Have it read `jobs/reorder` first and continue only if `status` is `"requested"`. It then writes back: `status` (`working`, `ready` or `failed`), `total`, `method`, `note`, `checkoutUrl`, `updatedAt`.
4. Put the task's id in `SB_CONFIG.reorder.triggerId`, and publish the board with the `mcp` capability for Claude Code Remote (`fire_trigger`).

Each person has to allow the board to use these connections the first time.
