# Supper Board

A shared kitchen board for a two-person household. It shows what you can cook tonight, walks you through the recipe, reminds you to thaw things, and builds the next grocery order when you're running low. Claude suggests the meals from what we liked, and a shopping agent fills the Walmart delivery cart.

I'm not a developer. I built all of this by talking to Claude: the page, the automation, and the tablet setup. This repo has everything you need to build your own.

**[Try the demo →](https://weezerhunter.github.io/Supper-Board/)**: sample data, runs in your browser, nothing to install.

<img src="docs/screenshots/tablet-dinner.png" width="720" alt="Kitchen tablet showing chicken fajitas on a big plate, a thaw reminder, and a row of meals ready to cook">
<p>
  <img src="docs/screenshots/phone-dinner.png" width="230" alt="Dinner screen on a phone">
  <img src="docs/screenshots/phone-order.png" width="230" alt="Next order on a phone, with three suggested meals and an Approve button">
  <img src="docs/screenshots/phone-cook.png" width="230" alt="Cook mode on a phone, one step at a time with a running timer">
</p>

## What's new (December 2026)

- **A meal queue instead of a dated plan.** Meals have no dates. Cook them in any order, and new ones are only suggested when two or fewer are left.
- **A new design** built around one big plate, drawn from each recipe. Two color themes.
- **Cook mode:** one step at a time in large type, with timers read from the recipe's own steps.
- **Ask Claude** while you cook, by typing or talking. It can suggest a recipe change, and you decide whether to save it.
- **Exact products:** the grocery list now has a product link and a backup for every item.
- **A Home tab** with to-dos, weather, a shared calendar, and an optional one-tap reorder button.

Upgrading? See [the note in the setup guide](guides/setup.md#already-running-the-old-version).

## What it does

**Dinner**
- See every meal you have the groceries for, and tap **Tonight** or **Tomorrow**.
- Get a reminder the night before to move frozen meat to the fridge.
- Fresh food shows a cook-or-freeze-by date. Leftovers get tracked too.
- Rate the meal when you're done and leave a note for next time.

**Next order**
- Review the suggested meals, **Swap** any you don't want, and approve.
- Add extras, and tap staples that are running low.

**Home**
- A shared to-do list, the weather, and your household calendar.

**On a schedule, without anyone asking**
- **Tuesday:** if the queue is low, Claude reads your ratings, notes and requests and suggests new meals with recipes.
- **Thursday evening:** if you approved them, Claude builds a list of exact products and saves it to Google Drive. If you didn't, there's no order that week.
- **Thursday 7 PM:** our shopping agent (Meta's Muse) builds the Walmart cart and waits for our OK.
- **Sunday afternoon:** delivery. Tap **Groceries arrived** and the new meals join the queue.

## How it works

```mermaid
flowchart LR
  subgraph Board["Supper Board (Claude artifact)"]
    UI["Phone & tablet page"]
    DB[("Shared database<br/>meals · draft · history<br/>groceries · staples · home")]
    UI <--> DB
  end
  You(["Both of us"]) -->|"cook, rate, swap,<br/>approve"| UI
  T1["Tuesday task<br/>(Claude, cloud)"] -->|"suggests meals<br/>when the queue is low"| DB
  T2["Thursday task<br/>(Claude, cloud)"] -->|"exact product list"| DB
  T2 -->|"saves list"| GD["Google Drive doc"]
  GD -->|"Thursday 7 PM"| Agent["Shopping agent<br/>(Meta Muse)"]
  Agent -->|"builds cart,<br/>waits for OK"| Store["Walmart delivery"]
```

1. **The board** ([`board/supper-board.html`](board/supper-board.html)) is one HTML file published as a **Claude artifact**. Artifacts can have a small shared database that updates live for everyone who opens the page. That's the whole backend: no server and no hosting.
2. **Scheduled tasks** ([`automation/`](automation/)) are prompts that Claude runs on its own. They read and write the same database.
3. **The grocery handoff.** Walmart has no public API for placing a shopper's order, so a shopping agent does the last step. Claude never spends money, and the agent asks before ordering.

## What's in this repo

```
board/supper-board.html          The board in one file (publish this as a Claude artifact)
board/src/                       The same board as separate source files
automation/
  1-suggest-meals-task.md        Tuesday scheduled-task prompt (fill in the [brackets])
  2-grocery-list-task.md         Thursday scheduled-task prompt
  3-grocery-agent-handoff.md     Message to set up your shopping agent
  4-home-sync-task.md            Optional weather and calendar sync
guides/
  setup.md                       Build your own, step by step
  data-model.md                  Every collection and field the page uses
  home-screen.md                 To-dos, weather, calendar, one-tap reorder
  kitchen-tablet.md              Tablet picks, Fire/Silk notes, kiosk mode, mounting
docs/                            Standalone demo (GitHub Pages) + screenshots
tools/build.py                   Rebuilds the one-file board and the demo from board/src/
```

## Build your own

Start with **[guides/setup.md](guides/setup.md)**. In short:

1. Attach `board/supper-board.html` to a Claude chat and ask Claude to publish it as an artifact with a shared database.
2. Ask Claude to load your first meals using [the data model](guides/data-model.md).
3. Share the board with your household as **Editors**.
4. Ask Claude to create the scheduled tasks from [`automation/`](automation/).
5. Hook up your shopping agent, or use the **Copy list** button.

## Things I learned along the way

- **Drop the dates.** The first version was a two-week calendar with a "push everything back a day" button, because we kept needing it. A queue removes the problem: nothing is ever late.
- **Order less.** Early plans made too much food and leftovers piled up. Now meals are smaller and nothing is ordered until the queue is low.
- **Nothing happens without approval.** No approval by Thursday means no order that week.
- **Give the shopping agent exact links.** A product link and a backup for each item beats a name it has to search for.
- **Make thawing part of the plan.** The board reminds you the night before.
- **Everyone needs to sign in.** The shared database only loads for signed-in people the board is shared with, and that includes the tablet.

## Limitations

- The board only runs as a Claude artifact. Hosted anywhere else, it has nowhere to save data. The demo works because of a stand-in database in [`docs/claude-shim.js`](docs/claude-shim.js), and it leaves out Ask Claude.
- The board can't push notifications. Those come from the scheduled tasks, which notify the account owner.
- Timers need the page to stay open.
- Scheduled-task and artifact features depend on your Claude plan and may change. Ask Claude uses the plan of whoever is asking.
- Recipes are written by an AI. Check them against your own allergies and food-safety habits.

## License

MIT. See [LICENSE](LICENSE). The board embeds the Gabarito font, which is under the [SIL Open Font License](board/src/Gabarito-OFL.txt).
