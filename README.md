# Friends IPL Auction 1.4

A real-time multiplayer IPL-style franchise auction built with Node.js, Express and Socket.IO.

## Version 1.4 features
- 10 IPL franchise options and room-code joining.
- Configurable purse from ₹100 Cr to ₹2,000 Cr.
- Host chooses active franchises and human-seat limit.
- Every unoccupied active franchise is bot-controlled by default; host can enable or disable bot control for each unoccupied franchise.
- A joining human can take over any active bot-controlled or vacant franchise while a human seat remains.
- Player order is shuffled independently for each new room.
- Automatic bidding countdown (10, 15, 20 or 30 seconds; default 15). Every new bid resets the timer. When it expires, the highest bidder is sold the player; if there is no bid, the player is marked UNSOLD.
- Bid increment controls: ₹0.25 Cr, ₹0.75 Cr and ₹1 Cr. Opening bids use the player's base price.
- Bots respond to human bids and can compete against human-controlled franchises, including MI vs RCB in either direction.
- Purse validation, SOLD/UNSOLD history, room activity log and host sale controls.

## Run on Fedora/Linux
Install Node.js 20 or newer, then run:

```bash
npm install
npm start
```

Open http://localhost:3000. For same-Wi-Fi testing, open `http://YOUR_COMPUTER_LAN_IP:3000` on another device. Allow TCP port 3000 in the firewall if required.

## Multiplayer across different networks
This ZIP is still a local prototype. Friends on separate networks cannot reach your private LAN address. The next milestone is deployment to a public Node.js host that supports persistent WebSocket connections, then testing the public HTTPS URL from a separate mobile network. Room state is currently in server memory, so active rooms are lost if the server restarts or redeploys.

## Known limitations
- No database persistence, login/authentication, or reconnect recovery.
- Player pool is a starter pool and not a verified official season registration list; base prices are starter values.
- Playing XI editor and squad analysis are not included in this milestone.
- Bot strategy is simple rule-based logic using a base-price multiplier and remaining purse, not a statistical player valuation AI.
- The server's active rooms are in-memory only.

## Render deployment (cross-network test)
This folder includes `render.yaml` for a starter Render Web Service. Push the folder contents to a GitHub repository, connect that repository in Render, and create the Web Service from the Blueprint. Render supports public WebSocket connections, which Socket.IO uses for real-time auction updates. Use the generated HTTPS URL on devices using different networks.

For a first test, the Free plan is suitable, but it may spin down after 15 minutes without incoming HTTP traffic or inbound WebSocket messages; waking can take about a minute. Free services are intended for testing rather than production. Active room data remains in server memory and will be lost if the service restarts or redeploys. Add persistent storage and reconnect handling before treating this as a reliable tournament service.
