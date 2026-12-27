# Set up your own Supper Board

This guide walks through building your own copy. I'm not a developer, and I built all of this by talking to Claude, so the steps below are mostly things to ask Claude.

## What you need

- **A Claude account** with artifacts and scheduled tasks. Everyone who uses the board needs a Claude account to sign in. Features vary by plan and change over time, so check [support.claude.com](https://support.claude.com) for what yours includes.
- **Google Drive connected to Claude.** This is optional. It's only used to hand the weekly list to a shopping agent.
- **A shopping agent or a store app.** I use Meta's Muse for Walmart delivery. You can also paste the list into any store's app by hand.
- **A tablet for the kitchen.** Optional. See [kitchen-tablet.md](kitchen-tablet.md).

## 1. Publish the board

Download [`board/supper-board.html`](../board/supper-board.html), attach it to a Claude chat, and ask:

> Publish this file as an artifact exactly as it is. Give it the `db` and `user` capabilities so it has a shared database, plus `sample`, `dictation` and `tts` for Ask Claude in cook mode. Don't change the design.

Claude will give you a private link. That link is your board. `sample`, `dictation` and `tts` are optional: without them, the **Ask Claude** button, the mic or the read-aloud switch just doesn't show.

The page is written as a Claude artifact. It uses `window.claude.use("db")` for its shared, live database, so it won't save anything if you host it somewhere else. The [demo](../docs/) works outside Claude only because it swaps in a fake database.

## 2. Load your first meals

Tell Claude what you already have to cook, or ask it to suggest something. Then ask:

> Load these meals into my Supper Board as a queue, with no dates. Use the data model in guides/data-model.md. Write a recipe for each one, mark which need thawing, and fill in my staples and freezer. Save our food rules as the guidelines.

Point Claude at [data-model.md](data-model.md) so it writes the fields the page expects.

## 3. Share it with your household

On the board, tap **Share** and invite each person by email as an **Editor**. Leave public link sharing off. A public link makes everyone view-only, and they couldn't rate meals or add groceries.

On each phone, open the link in the browser, sign in to Claude, and choose **Add to Home Screen**.

## 4. Turn on the weekly automation

Ask Claude to create two scheduled tasks using the prompts in [`automation/`](../automation/):

1. [Tuesday meal ideas](../automation/1-suggest-meals-task.md): suggests new meals when you're running low.
2. [Thursday grocery list](../automation/2-grocery-list-task.md): turns the meals you approved into an exact product list.

Fill in the `[brackets]` first: your board link, time zone, store, and Drive folder. When Claude creates the tasks, check that they're set to approve automatically. A run that waits for approval will stall with nobody there to click.

## 5. Hand the list to your store

Follow [3-grocery-agent-handoff.md](../automation/3-grocery-agent-handoff.md) to set up a shopping agent, or just use the board's **Copy list** button and paste into your store's app.

## 6. Set up the Home tab (optional)

To-dos work right away. For weather, a shared calendar and a one-tap reorder button, see [home-screen.md](home-screen.md).

## Already running the old version?

The board used to be a two-week plan with dates. It's now a queue with none, and the old data doesn't show up as meals to cook. Ask Claude to move any meals you still plan to make into the new shape using [data-model.md](data-model.md), then replace both scheduled-task prompts.

## Customizing

- **Your settings:** agent name, store, calendar and reorder button are in one `SB_CONFIG` block near the end of the page.
- **Look:** two color themes are built in, Kitchen and Butterfly Garden, chosen per device under **Next order → Board settings**. Colors are tokens at the top of `board/src/board.css`.
- **Rhythm:** choose 2, 3 or 4 new meals per order in Board settings. Portions and food rules go in your guidelines.
- **Editing the code:** change the files in `board/src/`, then run `python3 tools/build.py`.
