const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Secret key so only your game can use it
const SECRET = process.env.SECRET_KEY || "changeme";

app.post("/presence", async (req, res) => {
	// Check secret
	if (req.headers["x-secret"] !== SECRET) {
		return res.status(403).json({ error: "Unauthorized" });
	}

	const { userIds } = req.body;
	if (!userIds || !Array.isArray(userIds)) {
		return res.status(400).json({ error: "Missing userIds" });
	}

	try {
		const response = await fetch("https://presence.roblox.com/v1/presence/users", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ userIds })
		});

		const data = await response.json();
		res.json(data);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

app.listen(PORT, () => console.log("Proxy running on port " + PORT));
