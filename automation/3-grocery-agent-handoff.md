# Handing the list to a shopping agent

Walmart has no public API for placing orders as a shopper, so something else has to fill the cart. What I've tried:

| Approach | How it went |
|---|---|
| **Shopping agent (what I use)** | Meta's Muse has its own Walmart connection. It reads the list from Google Drive, builds a delivery cart, and waits for my OK. Nothing at home needs to be on. |
| **Add-to-cart link** | The board shows **Fill my Walmart cart**, which opens a link with every product. It worked for me except for two out-of-stock items, which you replace by hand. A good fallback. |
| **Claude filling the cart in a browser on a home computer** | I tried this and shelved it. Too many moving parts. |

What made the agent reliable was giving it **exact product links with a backup for each item**, instead of names it has to search for.

## Message for the shopping agent

Paste this into your agent once and adjust the `[brackets]`:

```text
Hi [AGENT NAME]. Claude handles our meal planning. Your job is just the Walmart order.

Set up a recurring task for every Thursday at 7:00 PM [TIME ZONE]:
1. Look in my Google Drive folder "[FOLDER NAME]" for a doc titled "Walmart order – Sun [date]" that was created today. If there isn't one, do nothing. Some weeks have no order.
2. Follow the header at the top of the doc: delivery (not pickup), the delivery day and window, and replacing what's in the cart.
3. Add each item using its Main link and quantity. If the Main product is unavailable, use the Backup link and its quantity. If both are unavailable, skip the item and tell me.
4. Don't add anything that isn't on the list.
5. Don't place the order. Send me the total, the delivery window, any backups you used, and anything you skipped. Place it only after I say OK.
```

## Tips

- The agent needs access to the same Google account as the Drive folder.
- Keep the "wait for my OK" step.
- No agent? Use **Copy list** or **Fill my Walmart cart** on the board.
