DropAnything - your own free signalling server
==============================================

WHAT THIS IS
------------
Two devices can only find each other through a small "matchmaker" (signalling) server.
Right now the app borrows a free PUBLIC one that is unreliable - which is why transfers
fail even on the same network. This little server is your OWN matchmaker. Running it
(free) is what makes transfers actually connect.

100% free. One trade-off on a free host: it "sleeps" when idle, so the FIRST connection
after a quiet period takes ~30-60 seconds to wake up. The app already retries for a
minute, so it rides through the wake-up. After that it is fast.

You do ONE deploy, send me the URL, and I wire it into the app. That's it.


EASIEST FREE OPTION: Render.com
-------------------------------
1. Create a free GitHub account at github.com (if you don't have one), make a new
   repository, and upload the two files from this folder: server.js and package.json.
   (No GitHub and don't want it? Tell me - I'll give you a no-GitHub host instead.)

2. Go to render.com and sign up (free, no card needed for a free web service).

3. Click  New  ->  Web Service.

4. Connect the GitHub repo you just made.

5. Fill in:
      Runtime / Language : Node
      Build command      : npm install
      Start command      : node server.js
      Instance type      : Free

6. Click  Create Web Service  and wait until the status says  Live  (a couple of minutes).

7. Open the URL it gives you (looks like  https://dropanything-signal.onrender.com ).
   If you see "DropAnything signalling server is running." it works.

8. SEND ME THAT URL. I plug it into DropAnything, give you an updated site to deploy,
   and your transfers will connect reliably.


DON'T WANT TO DEPLOY THIS YOURSELF?
-----------------------------------
Tell me and I'll walk you through it screen by screen, or point you at an even simpler
free host. Either way, the fix is: your own matchmaker server instead of the broken
public one.
