// DropAnything free signalling server (PeerJS PeerServer).
// This is the "matchmaker" that introduces two devices to each other so they can connect.
// Running your own (instead of the unreliable free public one) is what makes transfers work.
// Deploy on any free Node host (Render, Railway, Glitch, etc.). It binds to the port the host gives it.

const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();

// A simple health page so you can confirm it is running by opening the URL in a browser.
app.get("/", function (req, res) {
  res.type("text").send("DropAnything signalling server is running.");
});

const port = process.env.PORT || 9000;
const server = app.listen(port, function () {
  console.log("DropAnything signalling server listening on port " + port);
});

// The PeerJS signalling endpoint lives at /peerjs
const peerServer = ExpressPeerServer(server, {
  path: "/",
  allow_discovery: false
});
app.use("/peerjs", peerServer);
