# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each release groups changes under **Added**, **Changed**, **Deprecated**,
**Removed**, **Fixed**, and **Security** (only the relevant sections appear).
The notes published with each GitHub release mirror that version's section
here.

## [Unreleased]

### Added

- **Thirteen more services on the Integrations page.** Pi-hole, Uptime
  Kuma, Speedtest Tracker, Glances, Beszel, Scrutiny, Immich,
  Audiobookshelf, Lidarr, Readarr, Prowlarr, Transmission and Deluge
  connect as lighter integrations: each gets a card with up to four of its
  numbers (Pi-hole's blocked share and queries, the drives Scrutiny says
  are failing, the latest speed test, who's listening on Audiobookshelf),
  the test-connection button, and its problems on the status ring, on the
  deck's list and the Overview, with an alert for them if you turn it on
  in its **Alerts** settings. They have no page of their own: **Open**
  takes you to the service. The Apps page offers to connect them when it
  finds one running, and importing from Homepage brings their widgets
  across. Help → Integrations says how to ask for one that's missing.
  (#755)
- **The admin's Overview says which version is running**, at the foot of
  the page: "CtrlCenter 3.7.0", or for a nightly its build and the release
  it follows, "CtrlCenter nightly-20261208 (1a2b3c4), after 3.7.0". It's
  shown to admins only. The bug report form asks for it. (#815)
- **Recovery codes can be copied or saved.** Turning on two-factor now
  offers **Copy all** and **Download** beside the ten codes, so on a phone
  they no longer take a screenshot. (#790)
- **The Security checklist says what signed-out visitors see**: how many
  apps and bookmarks, and which boards, are for everyone. It asks for a
  look once someone has signed in from outside your network, so it shows on
  the Overview then. (#785)
- **The home page says when setup isn't finished.** An admin who left the
  guided setup half-way sees "Setup isn't finished" at the top of the home
  page, with **Continue setup**, on a phone too. (#789)
- **A DNS check can name what to look up.** Give it a name such as
  `home.lan` under **Name to look up** in the app's Monitoring section (or
  `dnsName` in `config.yaml`), and it's up only while the DNS server at the
  app's address gives that name an address, IPv4 or IPv6. Left empty, it
  asks for `example.com` and is up whenever the server answers, as before.
  Importing from Uptime Kuma fills it from the monitor, so its DNS monitors
  are checked the same way. (#780)
- **Third-party notices.** The image now carries the licence of every
  package and font it ships, those inside Next included, each with its full
  text, linked from Help → Upgrading. The image no longer includes the sharp image library and the
  native libraries it brought: an uploaded icon that isn't square is now
  squared in your browser before it's sent, as before. (#838)
- **Importing from Homepage brings its Docker hosts.** Each host in
  `docker.yaml` with a host and port becomes a Docker integration; one
  reached through a socket on Homepage's machine is listed as left behind,
  with why. (#750)
- **CtrlCenter has a documentation site**:
  [boostctrl.github.io/ctrlcenter](https://boostctrl.github.io/ctrlcenter/).
  It covers installing it, reverse proxies, alerts on your phone, single
  sign-on, moving from another dashboard and fixing what goes wrong, with a
  page for every integration, a reference for `config.yaml`, and all of the
  in-app Help to read before you install. The app's links to the README go
  there now. (#856)

### Changed

- **A kiosk's ambient view shows the whole board, and fills the screen.** It
  drew the clock, the weather, status, the calendar, countdowns and
  favorites, dropped every other widget without a word, and left a quiet
  week as an empty box. It still shows only what a signed-out visitor could
  see on the board; Help → Boards and widgets → A board as a kiosk has the
  rest. Now:
  - **The week is seven days**, each with its forecast and its events,
    across a tablet on its side and down one upright. A quiet week is a
    week of weather; with no weather either, "Nothing on this week" is a
    line under the date. An event that lasts several days is on each of
    them.
  - **The news is on it**: a feed's headlines, large, a few at a time with
    the feed they're from and their age, turning over on their own. A feed
    with nothing in it yet has no panel, and isn't called unreadable.
  - **So is the rest**: a notes card, world clocks beside the clock, and
    integration tiles, API cards and system stats as large numbers with
    their names. Apps and bookmarks are for pressing, so the favorites
    pinned on the tablet stand in for them.
  - **The layout follows what there is.** One panel fills the width, two or
    three share it, and more than fit take turns; a long list turns its own
    pages, evenly, rather than being cut off or shrunk. Text stays at a size
    to read across a room. Upright, the clock, the ring, the weather and the
    world clocks take two rows, and a busy week cuts a long name to a line
    before it leaves an event out. **Hold**, a full-size button under the
    panels, keeps what's on show. With reduced motion they swap without
    sliding.
  - **It doesn't wait for what's slow.** The clock is up at once; a
    calendar, feed or service slower than a second joins the screen when
    it answers, and nothing moves when the status ring arrives.
  - **It says when something's wrong**: "Can't read the calendar" in place
    of a quiet week, and the same for a feed.
  - **A board's settings say what Ambient shows** of that board and what it
    leaves out, each with why, with a link to see it. (#847, #883)
- **Connect a service lists services by kind**: network, storage and
  containers, media, then downloads. It opens on the first one you haven't
  connected rather than on Sonarr. Until you've put the Integrations page's
  cards in an order of your own, they go by the same kinds, so Gluetun and the
  download tools come last there too, as Downloads does among the totals at
  the top. (#876)
- **Seerr's page says what you're approving and that it's done.** A request
  shows 4K and the seasons asked for, approving one says so and moves to the
  next, and with actions off it tells you where to turn them on. An
  integration's **Dashboard** settings are now called **Page and tile**.
  (#800)
- **qBittorrent's page tells "Files missing" from "Error"**, offers
  **Recheck** on an errored torrent when actions are on, and sorting by
  status puts errored and stalled torrents first. (#798)
- **A channel's Send test sends what was waiting for it.** When alerts are
  waiting to be tried again and a test gets through (say, after you fixed its
  address), they're tried again within a minute, and the test's result says
  how many.
  (#843)
- **Setup's apps step takes a name before an address**
  ("AdGuard Home http://192.168.1.2"), so an app at a bare IP address isn't
  named after it, and says the apps are seen by everyone who signs in.
  (#788, #805)
- **The admin's search finds your own integrations and alert channels** by
  their names, and opens their editors: "sonarr" leads to where Sonarr's API
  key is changed, and "phone" to the channel called Phone. Stored credentials
  says its key is CtrlCenter's own. (#784)
- **The import preview shows what each check brings**: the responses it
  accepts, how often it runs, its retries and a certificate watch, and
  **Not brought in** is open. Uptime Kuma's certificate expiry warning comes
  across, a Kuma interval longer than an hour says it was cut to one, and
  Admin → Checks says when a certificate is watched. (#779)
- **A ping check that fails says why**: ping isn't allowed in the container
  (it needs NET_RAW), the name wasn't found, or no reply came in time. A ping
  monitor imported from Uptime Kuma says the container needs NET_RAW. (#781)
- **Importing Uptime Kuma with a Homepage file keeps Kuma's checks.** A
  monitor at an app's address puts its check on that app, a port monitor on
  an app's host and port is recognised as that app, and one that shares only
  a name says so. A monitor for an app you already have says which check it
  leaves for you to set. (#776, #777)
- **A push check can watch a daily or weekly job.** Its interval, how often
  the job runs, now goes up to a week: 1440 minutes for a nightly backup.
  A missed run still shows within minutes of being due. (#775)
- **The Quick start says what the Overview will ask about.** It says the
  `.env` password is a starting point to replace under **My account →
  Sign-in**, and to set `TRUSTED_PROXY_HOPS=0` when the app is reached
  without a reverse proxy; `.env.example` and `docker-compose.yml` list the
  setting. The Overview's password item says the same. (#791)

### Fixed

- **The documentation search button has a consistent accessible name.**
  Its keyboard shortcut stays visible on desktop without becoming part
  of the button label. (#887)
- **A news card whose feed has nothing in it yet says so**, rather than
  "Couldn't load the feed right now". (#883)
- **A page no longer carries the signed-in person's own menu in its source.**
  Every page's code held the site bar of the "Page not found" page as its
  viewer would see it, so a wall tablet's kiosk, left signed in as the admin,
  had the admin's private apps and boards in its page source, though it never
  showed them. That page's bar is now a visitor's: signed in, you see **Sign
  in** there until you move on. (#882)
- **Connecting a service no longer says what isn't so**: that its card joins
  the end of the page, which depended on your order, and that a blank field
  keeps the key you saved, when there's none yet. The variable it suggests
  for Pi-hole's password is `PI_HOLE_KEY`, not `PIHOLE_PI_HOLE_KEY`. (#876)
- **An all-day event stays on the calendar until its day is over where you
  are.** West of Greenwich it left by the evening (bin day's reminder was gone
  by 6 PM in Chicago); east of it, yesterday's stayed into the morning.
  (#849)
- **A news story is dated by your own day.** A story from 7:58 in the evening
  in Chicago no longer reads as tomorrow's. (#851)
- **Sonarr and Radarr tiles say "6 upcoming"**, not "6 upcomings". (#850)
- **A mistake in `config.yaml` no longer costs you what you wrote.** An app,
  bookmark, group, card, board, integration or account with a mistake in it
  was left out without a word, and the next save in the admin deleted it from
  the file, comments and all. It now stays in the file as you wrote it, and
  the Overview's **Needs attention** and the log say what was left out and
  why, so you can fix it.
  A setting that isn't valid, like `statusInterval: 90`, is read as its
  default instead of making every page an error. (#885, #859)
- **A mistake in `config.yaml` no longer puts the file in the log**, with the
  password hashes and keys in it. The log says what's wrong and on which line.
  If you've shared a log from a time when every page said Internal Server
  Error, check what's in it. (#858)
- **You can change your password after a while away.** Ten minutes after
  signing in, "Confirm it's you" opened behind the password form, which then
  stayed on "Changing…". (#857)
- **The sample `.env` file is right about a `$` in the password.** In single
  quotes, write it once: it said twice, and then the password didn't work.
  (#856)
- **The Help no longer mentions the floating menu**, which 3.5 took away, and
  its search box's hint fits on a phone. (#856)
- **The Help is right about your data.** Signed in, your look, favorites and
  settings are kept with your account on the server, not only in your browser
  as it said. It also says now that an integration's tile can be shown to
  everyone, and that a kiosk shows only the apps that are for everyone. (#856)
- **Backups carry their date.** An export is saved as
  `ctrlcenter-config-2026-12-06.json`, so a week's backup no longer
  overwrites the last. (#787)
- **The Overview's place names no longer look like buttons.** "Apps",
  "Integrations" and "Alerts" beside each item are plain words now. (#787)
- **The status page groups its apps at every width.** The groups a phone
  showed (Media, Infrastructure, …) now head the list on a tablet and a
  desktop too. (#782)
- **Admin → Monitors fits its table at 1280px.** An app's state and its
  detail ("Up HTTP 200 · 103 ms") ran past the table's edge; the detail now
  sits under the word. (#748)
- **An alert to a port that can't be used fails at once.** A channel whose
  address is on a port web requests aren't allowed to use (9, 25, 6000 and
  the like) was tried again for an hour, reading **Trying again**. It now
  reads **Failed**, with the reason, straight away. (#754)
- **A theme's ⋯ menu opens over the other themes.** In Admin → Themes it
  opened behind the tiles below it, where most of it couldn't be seen or
  clicked. (#845)
- **The admin's menus stay on a phone's screen.** The last rows' ⋯ menu ended
  under the bottom bar, with **Delete** out of reach, and **Add widget** ran
  off the left of the screen. (#846)

### Security

- **Two-factor secrets are encrypted in `config.yaml`.** They were in plain
  text, so anyone who could read the file, in a git repository or a backup,
  could make your sign-in codes. They're now encrypted like your stored
  passwords, the next time someone signs in or saves a change. If someone else
  may have seen your `config.yaml` or a copy of it, turn two-factor off and on
  again for a new secret. Keep `config.key` with your backups: without it, only
  a recovery code gets you past two-factor. Before going back to an older
  version, turn two-factor off, or put back the config folder it had. (#886)

## [3.6.0] - 2026-12-06

### Added

- **qBittorrent tells you about errored torrents.** A torrent in error, or
  whose files are missing, now has an alert of its own: turn on **A torrent
  errors** in the integration's **Alerts**. It's also listed under the
  Integrations page's problems. A stalled download is no longer counted as
  downloading on the tile, the card and the page: it's counted as stalled,
  and the card says when one is stalled or errored even while others
  download. (#722)
- **UniFi can let some devices be offline.** Wi-Fi cameras and other gear
  that comes and goes turned UniFi's tile red. Set **Devices allowed
  offline** in the integration's **Dashboard** settings, and until more
  than that many are offline its tile, its page, the Overview and its
  device alert say nothing. Within the allowance the tile reads "10 devices online · 2
  offline". (#723)
- **A Members level for who sees an app, a bookmark or a board.** Under
  **Visibility**, **Members** is every account that signs in, and no
  signed-out visitor. Boards offer it under **Who can open it**, and
  **Select** can set it on many apps or bookmarks at once. (#720)
- **Hide any card from your home board.** Signed in, **Customize** on the
  board your address opens now puts a **Hide** on every card, not only on
  apps and groups of apps: the clocks, the weather, a list you never read.
  It's hidden for you alone, and **Show** brings it back, there or under
  **My account → Your dashboard**. (#716)
- **One page for every stream.** The Integrations page's Streams number now
  opens a page of everything playing on Plex, Tautulli and Jellyfin together,
  where it used to open the first of them and the count could be more than
  that page showed. Each stream there, and on each service's own page, says
  whether it plays as Direct Play, Direct Stream or Transcode, and when it
  isn't playing direct, why: the video, the audio, the subtitles, the
  container or the bandwidth. (#721)
- **A notification bell for everyone who signs in.** Turn on **Members'
  notifications** on Admin → Alerts, and each person can follow the apps
  they can see under My account → Notifications. When one goes down or comes
  back, a little bell with the count shows on their menu, and Notifications
  opens a list of what happened, kept for 30 days. They can also be told of
  maintenance and of the status page's announcements and the banner. It's
  off until an admin turns it on, needs no alert channel, and warnings stay
  with the admin. Pick an email channel under **Their email goes through**
  and they can have the same by email too, once they've confirmed their
  address with a code and turned it on, with quiet hours of their own in
  their own time zone. A backup keeps what each person follows, and their
  address when it includes secrets. (#635, #724)
- **Docker hosts without Portainer.** A new **Docker** integration reads a
  host's containers through a Docker socket proxy, such as LinuxServer's
  socket-proxy with `CONTAINERS=1`, for stacks run with plain
  `docker compose`, Dockge or Komodo. Its page lists the containers, with any
  failing its health check first, and the command deck counts them in the
  Containers total beside Portainer's. Its alert can say when a container
  stops with an error or turns unhealthy. The Apps page offers the services
  the host runs, found by the same labels and Traefik and Caddy routes as
  Portainer's, at the address you give for its published ports. With actions
  on, you can start, stop and restart containers and read their logs, which
  needs `ALLOW_START`, `ALLOW_STOP` and `ALLOW_RESTARTS` on the proxy. If
  the proxy refuses an action, the page says which of these to set. It never
  needs `POST=1`. The README's "A Docker host without Portainer" shows how to
  set up the proxy. (#650)
- **An ambient view for a kiosk.** A wall tablet can show a board to read
  from across a room: a large clock and the weather, status as a ring, this
  week's calendar, what's coming up, and the favorites pinned on that tablet,
  large. Choose **Ambient** under **On a kiosk** in a board's settings on
  Admin → Boards & widgets. It's built from the widgets the board shows: a
  board without a calendar has no week, and one without a weather card has
  no weather. **As laid out** keeps the board's own layout, as before. Both
  hide the pointer, keep the screen on, reload after an upgrade, drift
  against burn-in and dim at night. (#649)
- The admin Overview says when your alerts aren't getting through: an alert
  channel whose last alert failed or is being tried again, or one that's
  switched on but missing something it needs, such as a chat ID. Each is
  listed under **Needs attention** with the reason and a link to the
  channel, and Alerts carries a count in the sidebar. A channel's **Send
  test** now shows in its **Recent deliveries**, so once you've fixed it,
  a test that gets through clears the warning. (#753)
- **A nightly image.** `ghcr.io/boostctrl/ctrlcenter:nightly` is built from
  the development branch each night it changes, to try what's coming before
  its release. It can break, and a config it moves to a newer version won't
  open in an older release: copy `config/` first, and keep `latest` where you
  depend on it. Releases now come out weekly.

### Changed

- **Search's "Add" results open the form.** In the search of the site bar
  and the admin, **Add an app**, **Add a bookmark**, **Add an account**,
  **Connect a service**, **Add a theme** and **Alert channels** used to open
  their page, and you then had to find the Add button, which on Apps is
  below the whole list. They now open the new item's form.
  **Maintenance windows** opens a new announcement set to Maintenance. The
  "No apps yet" link on the Checks page opens the new app's form too.
  (#735)
- **The sign-in page names the founding account only while it's the only
  one.** Once an install had members, "The founding account is admin"
  showed under Username to every one of them. It now shows only while
  `admin` is the install's one account. (#715)
- **Pressing a theme puts it on, and Edit opens its editor.** Under **My
  account → Look**, pressing a theme also opened its editor, which on a
  phone made the page several screens long when you only wanted to
  switch. Now a press only puts the theme on, and **Edit** at the top
  takes you into its editor as a second step. With the editor closed,
  **Dark** and **Light** sit at the top, to choose which look a theme
  goes on. A look that no theme holds has **Edit your own look**, with
  **Save as my theme**, and pressing a theme over it asks first, as **Use
  the site's theme** does, since it can't be recovered. (#717, #760, #765)
- **API tokens, the README and "Open an issue" are for admins.** They're
  for whoever runs the install, so a member's **My account** no longer has
  **API tokens**, and Help no longer ends with the project's README and
  issues for them. A member can't make a token any more; one they made
  before keeps working, and they can still see and revoke it on their
  account page. Help still names the README to someone who isn't signed
  in. (#718)
- **New apps and bookmarks start at Members, not Everyone.** So that
  nothing new is public by accident, an app or bookmark you add, find,
  paste in at setup or import is seen by the accounts that sign in, and
  not by signed-out visitors. Apps and bookmarks you already have keep
  what they were. On a wall tablet or kiosk that isn't signed in, set a
  new app to **Everyone** for it to show there. Signed out, a home page
  whose apps are all for members asks you to sign in to see them, with a
  link, rather than saying there's nothing here; a member with nothing to
  see is no longer offered to add apps. (#720, #758)
- **Setup ends on your new dashboard.** Finishing the guided setup now opens
  the dashboard it just made, rather than the admin's Overview, with a note
  that stays until you press **Got it**: it links **Apps** in the admin, to
  rename an app or change its icon, and on a phone says the layout editor
  is under **Boards**. Skip setup still goes to the Overview. (#687, #761)
- **Setup's pasted apps come out tidier.** An app pasted as only an IP
  address is named by its port when that's well known (8096 is Jellyfin,
  32400 Plex, 8989 Sonarr and so on), each app gets its icon when the icon
  set has one for its name, and the preview names any line it skipped
  because it isn't an address. A name that's an everyday word, such as
  cloud, nas or wiki, gets a letter tile rather than another brand's logo,
  here, in discovery and in the importers. (#685, #759)
- **Setup shows what a theme looks like.** Its theme step now shows each
  theme's card in its own design over its scene, dark and light, and the
  one you pick as a preview of the dashboard in both modes, rather than
  three colour swatches. (#686)
- A scheduled or running announcement or maintenance window says when it
  runs in its row on **Admin → Announcements**, so you don't have to open it
  to check. (#728)
- An alert channel with quiet hours says on its row what waits through them
  ("warnings and inbound webhooks wait 11:00 PM–7:00 AM"), rather than only
  "quiet 11:00 PM–7:00 AM", which read as if outages were held too. (#729)
- **Jump to a setting** finds more by everyday words: "outage" and
  "incident note" lead to the status page, "hide apps" and "visibility" to
  who sees an app, "homepage", "kuma" and "import" to bringing things in
  from another dashboard, and "internet", "safe to expose" and "coming up"
  to where those are. (#734)
- Turning on two-factor on the phone that has your authenticator app no
  longer means typing the key: **Open in an authenticator app** adds it from
  a link, and **Copy the key** copies it without its spaces. (#731)
- **Admin → Backup** says when an export is done and lists everything a
  backup holds, accounts, announcements and incident notes among them. It
  also reminds you that a copy of the data folder needs `config.key` beside
  `config.yaml`, and an import's confirmation says your accounts stay as
  they are. (#736)
- Each row of the **Security checklist** links to where it's set or
  explained: your sign-in, the Sign-in page, the Help's deployment notes,
  the README's environment variables, or the card on the page. (#737)
- After **Bring in from another dashboard** adds what you picked, the card
  says what came in, with links to it, and whether status checks or alerts
  are still off, rather than a message the page's reload took away. (#739)
- Setup's apps step offers to bring in another dashboard's setup: **Finish
  setup and open the importer** takes you to it, with Homepage's, Dashy's,
  Homer's, Heimdall's or Uptime Kuma's files at hand. (#740)
- On the **Overview**, an app that is down says how long it has been down,
  links to its outages on its status page, and is tagged **Apps**, where
  **Open its check** takes you. (#742)
- **A stopped app behind a proxy no longer passes as healthy.** When an
  app's check counts **Any response** as up, the proxy's own 502 Bad
  Gateway or 504 Gateway Timeout page kept it green. It still counts as
  up, as you chose, but it now shows amber with "Its proxy answered HTTP
  502: the app behind it isn't responding", and sends a warning alert.
  The Overview lists it under what needs attention, Admin → Monitors
  marks it beside its rule, and the app's check says to choose **2xx &
  3xx** to count it as down. (#667)
- **A check that gets no answer says why.** "Unreachable" used to cover a
  name CtrlCenter's server can't look up, a refused connection, a timeout
  and an untrusted certificate alike, and each has a different fix. The
  status page, the outage log, the down alert, Admin → Monitors and the
  app's check now name it: "Name not found", "DNS server didn't answer",
  "Connection refused", "Timed out after 5s", "Certificate not trusted",
  "Port not allowed for HTTP" and a few more. When the name is what failed, the app's check points to the
  README's section on split-horizon DNS. An alert channel whose test or
  delivery failed now says why, and for which address, where it said only
  "fetch failed". (#666)
- **The weather says where it's for.** The city you pick in setup or under
  Admin → General → Weather is kept with its coordinates, and the weather
  card, the weather page and the ambient view name it; before, only a place
  a visitor set themselves had a name. A place guessed from a visitor's IP
  address says so: "Near Arlington, US", and on the weather page "from your
  connection". A location set by typing its coordinates names no place, as
  before, and one kept from an earlier version has no name until you pick
  its city again. A new install's weather names its place, **Washington,
  District of Columbia, US**, until you choose another. (#741, #762)

### Fixed

- **A theme picked for the site keeps its light accent.** Picking a theme in
  setup or under Admin → Site look stored only its dark accent, so light mode
  wore that instead of the theme's own, and Look called light mode "your own
  look". A site that picked its theme before this can pick it again to get
  the light accent back. (#725)
- **Tidier on a phone for a new install.** Setup's buttons no longer leave
  the main one alone at the start of a line: it's a full-width button under
  Back and Skip. The app editor's tabs wrap onto a second line instead of
  cutting off "Wake-on-LAN" at the edge. And with no apps yet, the home
  page no longer asks you to pin one to Favorites. (#726)
- **Preferences no longer shows a time zone you didn't choose as if you
  had.** The browser's own zone was in the Time zone field as if typed,
  though it's never kept, and anything sent to you goes by the site's until
  you choose one. The field now holds only a zone you chose, says which is
  used when you haven't, and offers to keep the browser's. (#727)
- The deck's Downloads tile says how many torrents are **downloading**, and
  Gluetun's page how many are **downloading, stalled or seeding**, where
  both said "active" of different counts. (#733)
- Welcome's **Pick a look** step names its two rows of Light and Dark: one
  is **Light or dark**, what your browser shows, and the other is **Theme
  for**, which look a theme you press goes on. The theme editor's switch
  now reads **Editing**. (#730)
- An app's or bookmark's icon field says when no icon by the name you typed
  can be found, or an image address doesn't load, rather than quietly
  showing the app's first letter. (#732)
- The layout editor's toolbar stays on one row at 1280px once a change is
  saved, rather than putting **Done** on a row of its own. (#738)
- At 1024–1279px wide, such as a tablet held sideways, the layout editor's
  toolbar fits on one row: its UI scale, card gap and top gap open from
  **Size and spacing**, where **Revert**, **Reset** and **Done** used to
  drop onto a second row. (#746)
- **Times in your own time zone, named where it isn't the site's.** The
  Overview showed an announcement's times in the site's zone, Announcements
  in this browser's, and the status page in yours, none of them saying which.
  Now each is in your own zone: the one chosen in Preferences, else your
  browser's. Announcements' form takes its times in it and says which it is.
  Where your zone isn't the site's, a time carries its name: "9:00 PM
  Berlin". That covers the Overview, Announcements, the alert channels'
  deliveries, the status page and your notifications. (#747)
- While My account → Look or Welcome's look step is still loading, the
  **Theme for** switch no longer shows **Light** pressed on a dark screen,
  and the theme previews show the look on screen. (#745)
- Admin → Integrations' **Attention needed** list now names everything
  that turns a service red on its ring: an expired certificate or an
  offline proxy host, AdGuard with protection off, the internet or devices
  down on UniFi, a pool over 90% full, an unhealthy container, an *arr's
  health errors and a server where every stream is transcoding. Its verdict
  counts them too, so it no longer says all is well beside a red ring.
  (#743)
- The admin Overview lists the same problems and counts them as the
  sidebar does, "9 of 15 healthy · 6 need attention, 1 worth a look", where
  it said "14 of 14 healthy" while Integrations showed red. Those that need
  attention are the ones the sidebar and the Problems filter count; one
  worth a look is working, with something to note. (#743, #757)
- The integration pages follow your time zone too, like the rest of the
  admin: Sonarr's next airing and Radarr's next release,
  the dates beside what's coming up, the days of the week's activity, and
  the times on every page's charts. Where your zone isn't the site's, the
  times name it ("Today · 9:00 PM Berlin"). An API token's dates and the
  date a sign-in was linked under My account follow it as well. (#752)
- Help no longer says every outage offers **Add note**: only one that has
  ended does. For one still going on, post an incident announcement.
- **A username typed while the sign-in page loads is kept.** On a slow
  first load it was wiped as the page came alive. (#763)
- After your password, the **Authentication code** field has the cursor,
  ready to type in. (#764)
- The sign-in and setup pages have their own titles in the browser's tab
  and history, where both said the dashboard's. (#770)
- **A new push check waits for its first ping.** One nothing had pinged yet
  read Up at "100% · 0 ms", or Down, depending on how long the server had
  been running. It now says **Waiting for the first ping**, counts no
  uptime and sends no alert until a ping comes or its interval passes
  without one. Push checks no longer show a response time, since a ping
  has none. (#766)
- **The status page doesn't say all is well during an incident.** While an
  incident announcement is active, its headline and the status pill take
  the incident's title (or "Incidents in progress", for more than one), in
  amber, rather than "All systems operational". (#767)
- **Recent activity says which integration's key changed,** "Integration
  address or credentials changed: Sonarr", and now also records a change
  to an alert channel's address or credentials, naming the channel. (#768)
- An uptime timeline's **worst stretch** no longer starts before an app's
  first check or ends later than now. (#769)
- **An app's status page says when its outage began,** "Down since 12:26
  PM, for 3m", in the header rather than in a tooltip a phone can't show.
  On a phone, **Updated** sits under the state instead of squeezing it into
  a narrow column. "Updated 4m ago" no longer sits beside "for 3m": both
  now count whole minutes. (#771)
- **Names fit better on a phone.** Two-across app tiles give a name two
  lines, where "AdGuard Home" read "AdGuard…". On Integrations, the ring is
  smaller and sits beside the verdict, so the numbers start on the first
  screen, and the tiles, torrent names and stream rows wrap to a second
  line instead of cutting off the quality, the device or **Remote**.
  Customize's **Done** is a full-size tap target. (#772)
- A person's **API tokens**, under **Sessions & tokens** in People, say
  when they expire, "expires in 2d", where every one said "expires just
  now".
- **An imported keyword check counts only a working page as up,** a 2xx or
  3xx answer, as one you add by hand does. It passed on any answer, even an
  error page that happened to hold its word. (#710)
- **The site menu closes when you Tab out of it,** where it stayed open
  over whatever had focus. (#773)
- **The search field shows the same focus ring as every other control,**
  where it had a faint edge that was hard to see on a light theme. (#774)

## [3.5.1] - 2026-12-05

### Changed

- **My account is at `/account`.** The page moved from `/you`, and every
  link to it leads there now, as do the sign-in steps that end on it.
  Bookmarks and older links to `/you` and `/settings` still work, and
  keep the section they named. The welcome's last button reads **Open My
  account**, and messages that said "your account page" now say where on
  **My account** to go. (#698)

### Fixed

- **Turning on two-factor in the setup shows the recovery codes.** Since
  3.0.0, pressing **Activate** in the setup's **Protect the portal** step
  turned two-factor on and jumped straight to the next step, so the
  recovery codes were never shown. The setup now shows them, and stays on
  the step until you've saved them. If you turned on two-factor during
  the setup, turn it off and on again under **My account → Sign-in** to
  get recovery codes. (#699)
- **Uptime Kuma's DNS monitors come in checking the right server.** A
  Kuma DNS monitor asks a DNS server to resolve a name. The import put
  the name in the app's address, so the new app treated the name as the
  server to ask, and showed down. The app's address is now the DNS server
  Kuma asked, on its port. A note says that CtrlCenter asks it for
  `example.com`, not for the monitor's name. Help → Monitoring and the
  README now describe the DNS check as it works: it asks the DNS server
  at the app's address whether it answers. (#700)
- **On a phone, signed out, Sign in is in the Boards sheet.** It used to
  be reachable only through Settings. It's now at the end of the sheet
  the bottom bar's **Boards** opens, as on the larger screens' menu, and
  brings you back to the page you were on. (#701)
- **Sonarr's and Radarr's "this week" counts every grab and import.**
  The card counted only the 14 newest, the rows it keeps for its list, so
  a busy week read short. The service's page counted its total over the
  last seven days but its "grabbed · imported" over the last 7×24 hours,
  so the two could disagree. Every "this week" now counts every grab and
  import over the same seven days: on the card, on the page and in its
  strip, and in the Integrations deck's Library. (#702)
- **Saving the setup's alerts step again replaces its webhook.** Going
  back to **Status and alerts** in a resumed setup and saving it again
  added a second channel with the same id as the first. The Alerts page
  then mixed the two up, giving both the first one's address. It now
  replaces the webhook it added before. (#713)
- **Seerr's webhook instructions name Seerr's own menu.** Admin → Inbound
  webhooks and Help told you to paste Seerr's address into **Settings →
  Connect → Webhook** and set the method to POST, which is where Sonarr
  and Radarr take it. Seerr's is **Settings → Notifications → Webhook**,
  with no method to choose: keep its default JSON payload. (#703)
- **Four wrong or stale words in Integrations.** An integration's key or
  password hint gave `${SONARR_4K_KEY}` as its example on every service.
  It now names a variable for the one you're editing, such as
  `${SEERR_KEY}`. Sonarr 4K's page has **Open Sonarr 4K**, not **Open
  Sonarr**. Turning on actions points you to **My account → Sign-in**
  for two-factor, not "your account page". A service that turns down
  its key or password reads "refused the sign-in" on the Overview, in
  the Integrations deck's list of problems and on its page, not "can't be
  reached": it answered. Any other error reads "isn't working". (#704)
- **My account's Look line names a built-in theme.** After you picked a
  theme such as Bloom for one mode, the overview read "Look: Your own
  colors", while the Look tab said "Dark: Bloom". It now names the theme
  worn in the mode you're seeing, as the Look tab does. (#705)
- **Search no longer labels the web search "Enter".** The "Search
  DuckDuckGo for …" row always said **Enter**, even when Enter would open
  the app highlighted above it. Enter opens the highlighted row, and the
  web search no longer claims the key. (#706)
- **In Customize, the keyboard reaches each app's star.** Customize says
  to pin an app with its star, but the star was left out of the Tab order
  to keep the dashboard quick to move through. While you customize, Tab
  now stops on each star. On the dashboard, **P** still pins the focused
  app. (#707)
- **The welcome's app names no longer break mid-word on a phone.** The
  **Pin what you use** grid split names such as "Prowlar/r" and
  "Nextclo/ud" across two lines. Names now wrap only between words, a
  little more of each fits, and a name too long for its line ends in
  "…". (#709)
- **The city search works from the keyboard and with a screen reader.**
  In the setup, Admin → General's **Weather** and My account, the field
  is named by its label, the arrow keys move through the cities, Enter
  picks one and Escape closes the list. How many cities came back is
  announced, and a search that finds none says so, as does one that
  can't reach the search. Picking a city no longer opens the list again.
  (#683)
- **Picking a city offers its time zone.** In the setup, picking a city
  fills an empty **Time zone** with the city's. Where a time zone is
  already set and the city's differs, in the setup, Admin → General and
  My account, a **Use …** button beside the search sets it. (#684)
- **The README describes My account.** It said visitors have no accounts
  and set their look at `/settings`. It now describes **My account**, for
  accounts and visitors alike, at its new address. (#708)

### Security

- **Changing an outbound button asks you to confirm it's you.** A
  button's address can name an environment variable, so on the session
  alone, pointing a button somewhere new could carry a secret kept in the
  environment to another address. Adding a button, or changing a button's
  address, method or body, now asks for a recent confirmation, as an API
  widget's request does. So does turning off a button's **Ask first**.
  Renaming, reordering or removing a button doesn't. (#711)
- **The setup no longer sends a saved alert webhook's address to the
  browser.** If the setup was left unfinished after its alerts step, each
  time it opened it put the webhook's address, which holds the receiving
  service's secret, in the page. It now gets a placeholder, as the rest of
  the admin does. (#712)

## [3.5.0] - 2026-12-05

### Added

- **An alert a channel can't take is tried again.** When a channel can't
  be reached, say during the very internet outage the alert is about, the
  alert is kept and tried again at the status-check interval (Admin →
  Monitors, 5 minutes by default) for up to an hour, then dropped with a
  line in the log. It used to be tried once and lost. A channel's alerts go
  out in the order they happened, so a down alert is never overtaken by its
  recovery; when the app is back before its down alert got through, the
  channel gets one note instead: "Plex was down from 10:02 AM to 10:07 AM".
  Inbound webhook events and security notices are tried again the same
  way. A refusal that waiting won't fix, such as a wrong address or a
  rejected token, isn't, and neither is an Apprise server's answer that
  some of its services already have the message. What is waiting survives
  a restart. (#565)
- **Each alert channel shows its recent deliveries.** A channel's new
  **Recent deliveries** section (Admin → Alerts) lists what it was sent
  lately and what became of each: sent, being tried again, held for quiet
  hours, failed or dropped, with the answer it got ("HTTP 503"). It also
  lists the alerts it skipped and why: switched off, not one of the events
  it sends, or narrowed to other apps. Its row in the list says how its
  last delivery went, so a channel that stayed quiet can be explained
  without the container log. The last 20 deliveries and the last 10 skips
  are kept, across restarts; relayed webhook events and security notices
  are listed too. (#567)
- **Change who sees, or delete, several apps or bookmarks at once.**
  Select on Admin → Apps now has **Who sees them** and **Delete** beside
  moving to a group and adding a tag, and Admin → Bookmarks has the same
  Select mode: move to a group, change who sees them, delete. **Select
  all** ticks every row the filter shows. A delete asks once, naming how
  many, and one Undo puts them all back where they were. (#594)
- **Your choices follow you to every device.** Signed in, your look
  (theme, colors, design, scene, font, wallpaper, density, motion and saved
  themes), your favorites and your settings (time zone, units, weather
  place) are kept with your account, not just in one browser, and the page
  arrives already in them, with no flash of the site's look first. The
  first time you sign in on a browser that has choices of its own, you're
  asked which to keep: your account's (adding this browser's favorites, if
  you like) or this browser's, everywhere. Signing out puts the browser
  back the way it was. Visitors' choices stay in their browser, as before.
  An account keeps up to 256 KB, room for a hundred or so saved themes.
  Admin → Backup includes them, and removing an account removes them.
  The greeting now uses a signed-in account's name. (#637)
- **A site bar along the top of every page.** On a larger screen, every
  page now opens with a bar flush with its top edge, in place of the
  floating corner button and the strip of page links: a search field, and
  on the right a pill with a house, which takes you to your home board in
  one click from any page, and one menu behind your initials. The menu has
  two columns: the boards and the pages (Status, Weather, Calendar, Help)
  on one side, and on the other My account, Customize, Edit this dashboard
  (for an admin), the admin portal and Sign out (a visitor gets Settings,
  Customize and Sign in). Typing in the field lists the apps, bookmarks,
  boards and pages that match, under it, with a web search last; the
  arrows and Enter pick one, bangs work as before, and Ctrl K (⌘K) or /
  opens it from anywhere. The bar fades into the top of the page by
  default; Admin → Site look → **Site bar** offers **Toolbar** instead, a
  blurred band of the page's background, and puts the search field in the
  middle, at the left end of the bar, or on the right next to the menu.
  In the layout editor the bar shows as locked, with where the board's own
  layout begins. A board other than the first shows its name where the
  greeting goes. (#640, #672, #679)
- **A bottom bar on phones.** On a phone, the floating corner button and
  the strip of page links give way to a bar along the bottom edge:
  **Home**, **Boards** (the boards and pages, and for an admin the layout
  editor and the portal, in a sheet that rises from it), **Search** (the
  site bar's search, full screen), **Status** and **My account**
  (**Settings** for a visitor), with the one you're on marked. Every page
  ends above it, so nothing hides under it any more. Admin → General's
  switch for the corner menu is gone with it. (#641, #634)
- **The dashboard fits a phone.** On a phone, favorites come first, four
  across as icons; apps sit two across as compact tiles with their status
  dot; and each group of apps folds to its count, the first one open, so the
  sample home page is no longer four screens tall. **Customize**, beside
  Favorites, shows a star big enough to tap on every app, so favorites can
  be pinned by touch at last. The header card keeps the weather and the
  clock side by side on a phone, down to a 320px one, their figures a little
  smaller as the phone narrows, instead of stacking them with an empty half
  beside; on a narrower screen, where they must stack, they and the status
  line line up on the right. The weather's place now heads the card in full
  ("Chicago, Illinois, US"), centered over the weather and the clock with
  the line between them hanging from it, and no longer wraps the card at any
  width; only a name too long for the card is cut short. (#642, #633)
- **Hide what you don't use.** Signed in, **Customize** hides an app, or a
  whole group of apps, from your own dashboard: each app shows a small − on
  its corner, and each group a **Hide** beside its title. While you
  customize, what you hid stays in view, faded, to show again; under the
  page a line counts what is hidden, and **Back to the site's layout** shows
  it all. It goes with your account to every device and changes nobody
  else's dashboard; hiding a pinned app unpins it. Customize is in the menu
  now too, and beside the Favorites title on a larger screen; the admin's
  layout editor there is **Edit this dashboard**. **My account → Your
  dashboard** lists what you hid, each to show again, and sets a **Start
  board**: the board the site's address opens for you, the first keeping an
  address of its own in the menu. (#643)
- **My board.** Signed in, **My account → Your dashboard → Make my board**
  gives you a board only you see: your favorites first, then the widgets
  you choose from the site's boards, in your order. It is listed with the
  boards, marked **Only you**, and nobody else can open it; the site's
  widgets on it stay the admin's, so they change as the site's do. (#643)
- **A welcome at the first sign-in.** A new account's first sign-in opens
  a short flow, one step a screen: its own password, right there, when an
  admin set the first one; a look; the apps it uses, pinned; and a passkey,
  where one can work; then **You're set** and the dashboard. Every step
  after the password can be skipped, or all of them at once, and all of it
  is on the My account page afterwards. A second factor an admin requires
  is set up first, and the welcome follows. Accounts from before aren't
  asked. (#644)
- **Status and the calendar on a phone.** On a phone the status page lists
  a row a service, grouped as the dashboard is: its name, its last answer
  ("up · 401") and its uptime for the range you chose, each opening the
  service's own page, so 16 services take half the height they did. The
  calendar's month shows a dot an event in each day, and the day you press
  lists its events under the grid, today's to start. (#645)
- **Run actions from the search.** For an admin, the search in the site
  bar and on a phone lists what the integrations with actions on can do
  right now: approve or decline a Seerr request, pause, resume or delete a
  torrent, start, stop or restart a container. Type what to do and to what
  ("restart plex") and Enter runs it, through the same checks as the
  integration's own buttons; anything that can't be undone asks you to
  press it again first. (#546)
- **Outbound buttons.** Admin → Webhooks has an Outbound buttons card: a
  request you name (a method, an address and a body) and send from the
  search by typing "run" and its name, to start a Home Assistant scene or a
  script on another box. The address is kept like an API key; one marked
  **Ask first** waits to be pressed again. Like the integrations' actions,
  buttons are an admin's and need two-factor authentication on. (#546)
- **Wake-on-LAN.** An app's new Wake-on-LAN section takes its machine's
  MAC address (and a broadcast address, if not the local network's); the
  admin's search then offers "Wake" and its name, which sends a magic
  packet and says it was sent. From a container it needs host networking
  or a relay to reach the network: Help says how. (#546)
- **Request a movie or a series from the search.** With Seerr's actions on,
  typing "request" and a title lists what Seerr can still be asked for;
  Enter asks for it (a series whole), as you. (#546)
- **A board as a kiosk.** Any public board opens on a wall tablet with
  `?kiosk` on its address, or **Open as a kiosk** on Admin → Boards &
  widgets: the board as a visitor sees it, with no site bar or bottom bar
  and no editing. The pointer hides while it rests, the screen stays awake
  where the browser allows, the page keeps itself current and reloads after
  an upgrade, and against burn-in the layout drifts a little and the screen
  dims at night. Hold any corner for three seconds to leave. (#548)
- **Apps found on your servers.** With a TrueNAS or a Portainer connected,
  CtrlCenter looks every half hour for what they run that isn't an app
  yet: TrueNAS's apps at their web portals, and Docker containers labelled
  for a dashboard (`ctrlcenter.*`, or Homepage's `homepage.*` labels) or
  routed by Traefik or Caddy. Admin → Apps lists each with its name, icon,
  address and a suggested status check: **Add** it as it is, **Edit
  first**, or **Ignore** it. What's new is named on the Overview's **Needs
  attention** and counted beside **Apps** in the sidebar. Services you
  ignored are never counted there; they wait in a folded list on the Apps
  page, from which they can still be added, edited first or connected, and
  a backup keeps that list. Nothing reaches a board until you add it.
  (#542, #663)
- **Connect an integration for a service found.** A service found running
  Sonarr, Radarr, qBittorrent, AdGuard Home, Tautulli, Seerr, Portainer or
  UniFi, from any publisher's image, is offered **Connect**, even once it's
  an app: the integration opens with its address filled in, and is kept
  once its key is in and its connection check passes. A container running
  one of those images is found without labels, at the port its page is on.
  (#543)
- **Bring in another dashboard.** Admin → Backup has a **Bring in from
  another dashboard** card: choose or paste another dashboard's files, see
  what they hold, and pick what to add. Nothing you have is replaced, and
  what's already here starts unpicked. It reads Homepage (services,
  bookmarks and widgets, with its service widgets becoming integrations,
  keys and all), Dashy, Homer (its cards becoming integrations), Heimdall's
  export, a browser's exported bookmarks, and an Uptime Kuma backup, whose
  monitors become apps that are checked but on no board, and whose
  notifications become alert channels. Each file is recognised by itself,
  and its apps keep the checks they had. (#544, #662)
- **Jellyfin.** A new integration, with an API key (Jellyfin → Dashboard →
  API Keys). Its tile says who's watching and how much the server is
  transcoding, and the Streams total on the Integrations page counts
  Jellyfin's streams with Plex's. Its page lists each session (who, what,
  which app, direct play or transcode), the libraries and how much each
  holds, what was added lately with its artwork, the version and whether a
  newer one is out, and any scheduled task that failed. Read-only. A
  Jellyfin found on a server is offered it, and a Homepage Jellyfin widget
  brings it in. (#545)
- **Plex.** A new integration that talks to Plex Media Server directly,
  with the server owner's Plex token (in Plex Web, an item's Get Info →
  View XML shows it at the end of the address). Its tile says who's
  watching and how much the server is transcoding. Its page lists each
  session (who, what, which app, direct play or transcode), the libraries
  and how much each holds, what was added lately with its artwork, the
  version, and whether Plex has an update waiting. Read-only. The Streams
  total counts a server once when a Tautulli watches it too. A Plex found
  on a server is offered it, and a Homepage Plex widget or a Homer Plex
  card brings it in. (#664)
- **Nginx Proxy Manager.** A new integration, signed in as an NPM user
  (email and password, without two-factor). Its tile says how many proxy
  hosts it serves and whether a certificate is near its end or past it;
  its page lists each proxy host (its domains, where it forwards, HTTPS)
  and each certificate by when it ends. With it connected, the apps found
  on your servers are offered at the domains NPM gives them, matched by
  the host and port or container name it forwards to (checked so that an
  access list's sign-in page counts as up), and a proxy host that forwards
  to anything else is offered as an app of its own. An integration offered
  for one of them is pointed past the proxy, at the service itself. (#653)
- **Ask an assistant what's down.** A read-only MCP endpoint at `/api/mcp`
  lets an assistant such as Claude read CtrlCenter with a personal API
  token: each app's status and since when it's been down, its uptime, the
  outages of the last days with their notes, the maintenance windows and
  the banner, and, with an admin's token, a summary of each integration
  and the events their webhooks posted. It sees what the token's account
  sees and changes nothing. Off until turned on, on Admin → API tokens,
  which gives its address and how to connect. (#547)
- **"Confirm it's you" can accept the sign-in provider's remembered
  sign-in.** Confirming through a provider such as Nextcloud asks you to
  sign in there again every time, password and code included. Turn off
  **Confirming it's you asks the provider to sign in again**, in the
  provider's card, and a sign-in the provider still remembers confirms you
  instead, without typing anything. A stolen session used from another
  browser still has to sign in at the provider. Connecting an account
  always asks. (#668)
- **Put the integration cards in your own order.** On Admin →
  Integrations, drag a card by the grip at the bottom left of it, with a
  mouse or a long press on a touch screen, or use **Move earlier** and
  **Move later** in its settings' **Dashboard** section. A card can go
  anywhere, not only among services of its kind as before. Until you move
  one, the cards stay grouped by kind, and a service you connect later
  joins at the end. Moving a card never changes a name, such as which of two
  Sonarrs is "Sonarr 2". (#671)
- **An app can be a check alone, on no board.** Turn off **On boards**,
  under an app's Visibility, for something you only want watched, such as
  a router's ping or a DNS server. It's still checked, alerted on and
  listed on the status page and Admin → Monitors, but no Applications
  card, favorite or search shows it. **Select** on the Apps page takes
  several off boards at once, or puts them back. (#662)
- **Confirm it's you with a passkey.** When a change asks you to confirm
  it's you and your account has a passkey for the address you're at, the
  dialog offers **Confirm with a passkey**. It takes the place of the
  password and the authenticator code. Only your own account's passkeys
  are asked for, and an account with a passkey but no password is offered
  the passkey alone. (#676)

### Changed

- **Search is part of the site bar, not a widget.** The search field
  lives in the site bar on every page, so the Search widget leaves the
  layout editor, and its engine and custom bangs move from Boards &
  widgets to a **Search** card on Admin → General, whose switch hides the
  field. *On upgrade, a Search widget placed on a board is removed*: its
  search is in the bar at the top of that page, and everywhere else.
  Boards no longer filter their apps and bookmarks as you type; the
  results list under the field instead. (#640)
- **Your own settings are one page, My account.** Settings and Your
  account were two pages that didn't know about each other; now they're
  one, called **My account** once you've signed in and **Settings** before,
  laid out like the admin's: its sections down the side, each saying where
  it stands, and the open one beside them. Signed in, they're Profile,
  Look, Preferences, Your dashboard, Sign-in, Sessions and API tokens; as a
  visitor, Look, Preferences and Favorites. On a phone the sections are a
  list, and each opens full screen. Favorites can be put in order, unpinned
  or added there, and Look gains a quick density choice. It saves as you
  change it, with Save now for a signed-in account. A visitor no longer
  sees an Admin portal button there, and each of your sessions offers Sign
  out. It's at /you, and the old /settings and /account addresses lead to
  it. (#638, #677)
- **Your themes work like the admin's.** Under My account → Look, the
  site's themes and your own are tiles; pressing one puts it on and opens
  its editor under its row, with Dark and Light in its header and the parts
  of the theme (Colors, Design, Tune, Scene, Font) as tabs that wrap on a
  phone instead of running off it. A site theme is kept as it is: change
  one and **Save as my theme** keeps your version, and **Undo the changes**
  goes back. Your own themes carry Save, Copy as code, Rename and Delete in
  their editor, with Paste a code, Import a file and Export them all under
  them. Theme links now read `/you#theme=…`; older `/settings` ones still
  work. (#639)
- **The common answers to "counts as up" are one click, and a new app
  starts on 2xx & 3xx.** An HTTP check's **Counts as up when** gains **2xx &
  3xx + sign-in**, which counts a 401 or 403 as up as well: what an app
  behind a sign-in page or a proxy's access list answers. A new app, from
  the editor or the setup wizard, now starts on **2xx & 3xx** rather than
  Any response, so a reverse proxy's 502 for an app that has stopped shows
  it down. Apps you already have keep what they're set to. The app's
  Monitoring section and Admin → Monitors show the code each check got
  last ("Up · HTTP 401"), so it's clear which choice an app needs, and
  switching to **Custom** starts from the codes you had. (#569)
- **A long run of one kind folds on the Overview.** When one failure takes
  many apps or integrations down with it, the Overview's **Needs attention**
  lists the first three of each and folds the rest into one row, "5 more
  apps are down", that names them, links to Monitors or Integrations, and
  opens them in place. The rows still worth reading, such as a security
  item, no longer end up two screens down. The counts in the sidebar and
  over the list still count every item. (#603)
- **The admin has the site bar too.** Admin pages now open with the same
  site bar as every other page (the bottom bar on a phone), and its menu
  button with your boards, the other pages, My account and Sign out. Its
  search finds the admin's pages and settings by name, first while you're
  in the admin, so **/** then *time zone* and Enter still takes you to that
  setting; it finds them from a board too. That search takes the place of
  the sidebar's **Jump to a setting**, which stays only when the site bar's
  search field is turned off. The sidebar is now just the admin's pages, so
  it fits a laptop's screen without scrolling. (#669)
- **Admin settings pages are one card to a row.** Sign-in methods, Backup
  and Security no longer set a short card beside a long one. On a wide
  screen each card says what it is for on the left, with its settings on
  the right, so the text keeps a readable length and a switch sits near its
  label. **Site look** is now four cards (Theme, Fonts, Wallpaper, and Day
  and night, with its switch in the card's header) in place of one long
  Appearance card with folded sections. (#670)
- **Admin → Checks is now Monitors.** The page where status checks are
  switched on and every app's check is listed is called **Monitors** in
  the sidebar, on the Overview, in search and in Help, so it's no longer
  a bare "Checks". Its address is still /admin/checks. (#678)

### Fixed

- **The hourly forecast scrolls by keyboard on a phone.** Where the hours
  run past the edge of the screen, the strip is a Tab stop, so the arrow
  keys scroll it as a finger does. (#646)
- **The sign-in page no longer carries a hidden second copy of its
  form.** Now and then, on a slow load, the page held the form twice, one
  copy out of sight, where a password manager could fill the wrong one.
  It is now part of the page from the first byte. (#648)
- **A saved theme's buttons and an outage note's pencil are big enough to
  tap.** On a touch screen, a saved theme's rename and delete buttons (and,
  for an admin, add to the site's themes and set as the site theme) sit in a
  row under its tile, 44 px each, where they were crowded into its corner.
  With a mouse they stay in the corner, clear of the tick on the theme in
  use. The pencil beside an outage's note on the status page gets a 44 px
  target too, without making its row taller. (#630)
- **The status and weather pages no longer send visitors to the admin.**
  With status checks or the weather off, they told everyone to turn them on
  in "admin settings", which a visitor can't do and which no longer exists.
  They now say it's off; an admin is also pointed at Admin → Monitors or
  Admin → General. (#632)
- **The TrueNAS reply limit from 3.4.1 now holds from the first reading.**
  When a TrueNAS reading was the first thing CtrlCenter fetched after
  starting, the limit that stops a compressed reply from unpacking past
  4 MB wasn't applied until the next restart. It now always is. A host
  with many apps also reads in full over TrueNAS's newer API, as it did
  over the older one, instead of showing no apps. A dropped connection only
  mentions a reply being too large when a limit could have been the cause.
  (#661)
- **The "Signing in without the proxy" check is fairer.** In Admin →
  Security it no longer warns about a reverse proxy that can't sign anyone
  in yet (no proxy address set), and it counts an admin's passkey made at
  localhost, which still works at CtrlCenter's own address while the proxy
  is down. (#661)
- **Scaling the UI down keeps the page's full width.** Turning **Scale**
  down in the layout editor also narrowed every page, to 1152 px at 80%
  and 1008 px at 70%, leaving the sides empty on a wide screen. The page
  now keeps its width while everything on it gets smaller. Scaling up
  still widens the page. (#673)
- **Behind Cloudflare, the security alerts stop finding a "new address" in
  every Cloudflare server.** The app took the Cloudflare server that passed
  a request on for the visitor, and that changes from request to request. An
  open session kept sending **Session used from a new address**, and the
  login throttle counted Cloudflare's servers instead of the people behind
  them.
  - **New `TRUSTED_PROXIES` setting.** Set `TRUSTED_PROXIES=cloudflare` and
    the app steps past Cloudflare's servers to the visitor's own address,
    while reaching CtrlCenter on your network without Cloudflare keeps
    working with the same `TRUSTED_PROXY_HOPS`. It takes addresses and
    ranges too, for any other proxy in front on some paths.
  - **Fewer alerts before you set it.** The alerts count all of
    Cloudflare's servers as one place, and say when an address is one of
    them.
  - **Checklist.** Security's checklist points out sign-ins that come from
    Cloudflare.

  (#675)
- **Four dialogs were hard to read in light mode.** Confirm it's you, the
  two-factor setup, Change password and the icon picker showed dark text on
  a grey card. They now have the same solid card as the other dialogs, and
  no longer lift under the pointer. (#680)
- **A blocked location lookup is no longer repeated on every page.** When
  an ad blocker or a busy service stopped the first-visit weather location
  lookup, your browser asked again on every page you opened. It now waits
  until your next visit. (#691)
- **Leaving the setup partway no longer ends it.** Once you'd added your
  first apps, a reload, a closed tab or a sign-out took you to the Overview
  and the rest of the setup was gone. It now stays until you finish or skip
  it, and picks up at the step you'd reached. (#681)

## [3.4.1] - 2026-12-01

### Changed

- **A recovery alert says how long the outage lasted.** "Plex recovered"
  is now "Plex recovered after about 4 min", on every channel, so you no
  longer have to find the down alert and compare the times. It says
  "about" because an outage begins somewhere between two checks. The
  generic webhook's payload gains a `downtime` field, in seconds, on a
  recovery; its other fields are unchanged, and so is the email's
  subject. (#566)

### Fixed

- **Reorder and rename buttons big enough to tap.** The up and down arrows
  that reorder groups, feeds, clocks and disks in the admin, and the pencil
  that renames a bookmark group, were smaller than a fingertip. They are
  now a full 44 px on a touch screen and 24 px with a mouse, and the two
  arrows sit side by side everywhere. (#626)

### Security

- **A warning before a sign-in outage can lock every admin out.** With
  sign-in through a provider or the reverse proxy turned on, the security
  checklist (Admin → Security) now says whether an admin could still get in
  if that were down. For a provider, an admin needs a password or a passkey.
  For the reverse proxy only a password counts: with the proxy down you
  reach CtrlCenter at its own address, where a passkey made at the proxy's
  address doesn't work. The row is amber, with the fix, when no admin
  account has one. (#570)
- **A TrueNAS reply can no longer take more memory than its 4 MB limit.**
  CtrlCenter measured each reply from TrueNAS only once it had arrived
  whole, and a compressed reply could unpack to over a hundred megabytes
  first. Whatever answered at the TrueNAS address you saved could use that,
  once a minute, to strain a small container. The connection now stops at
  the limit while the reply is still arriving. A reply over the limit, like
  a dropped connection, shows on the card as "Connection lost, or the
  response was too large". (#624)

## [3.4.0] - 2026-12-01

### Added

- **Quiet hours for each alert channel.** A channel's new **Quiet hours**
  section (Admin → Alerts) holds some of its events back during a daily
  window, by your site's time zone: say no grab or import notices from
  11 PM to 7 AM. Warnings and inbound webhook events wait by default, while
  outages and security notices still come through; you choose which. An
  outage waits together with its recovery, and a warning with its clearing,
  so neither arrives without the other. When the window ends the channel
  gets one summary of what it held, with like events merged (a season
  imported overnight is one line), or nothing if you prefer. What is held
  survives a restart, and a test or a sample is always sent. Off by
  default. (#541)
- **The full report on Discord, Slack, Telegram, ntfy, Gotify and
  Pushover.** These channels used to get one line for an inbound webhook
  event. They now get what the email shows, each in its service's own
  formatting:
  - **Discord**: an embed, coloured by how the event went, with the facts as
    fields, the poster as its thumbnail and the headline linked back into
    the app.
  - **Slack**: blocks, with the facts two to a row and the poster beside
    the headline.
  - **Telegram**: the poster as a photo with the report as its caption, or
    a formatted message when there is no poster.
  - **Pushover**: a formatted message with the poster attached and a link
    that opens the app. Pushover takes no image by address, so CtrlCenter
    fetches the poster to send along, and only from TMDB or TheTVDB.
  - **ntfy** and **Gotify**: Markdown, with the poster and a tap that opens
    the app.

  The poster, facts table, synopsis and subject prefix switches in Admin →
  Inbound webhooks apply to all of them. Each of these channels has a **Full
  report** switch (Admin → Alerts), on by default: turn it off to get the
  one line again, which the ntfy app on iOS needs because it shows Markdown
  as typed. A generic webhook's JSON is unchanged. (#534)
- **An API widget can send alerts when its number crosses its thresholds.**
  Turn on **Send alerts** in the widget's settings: going past warn sends a
  warning, past critical a down alert, and coming back a recovery, through
  your alert channels and their Warnings, Down and Recovered switches. The
  server checks it at the widget's refresh, whether or not a page is open,
  and it takes as many readings in a row as an outage takes failed checks.
  An alert reads like "Pool used on Infra: 92 % (critical ≥ 90)". A channel
  narrowed to some apps lists these widgets beside them. Off by default.
  (#539)
- **A site address in Admin → General.** Where you open CtrlCenter,
  such as `https://home.example.com`. An alert about a widget links to its
  board there; left blank, it carries no link. (#539)
- **Gluetun, as a VPN guard for qBittorrent.** A new integration for the
  VPN container qBittorrent is often run behind. Its card and page show
  whether the tunnel is up, the address it comes out at and the port it
  forwards. Beside a qBittorrent it also catches what a healthy-looking
  qBittorrent hides: torrents moving while the tunnel is down, or from an
  address that isn't the VPN's. Either turns the card red and leads the
  Integrations page's list of problems. Two alerts go with it, both off by
  default: the tunnel goes down, and qBittorrent moves data around the VPN
  for more than five minutes (a time you can change). Comparing addresses
  needs qBittorrent 5.1 or later. Connect it in Admin → Integrations with
  the address of Gluetun's control server (port 8000) and an API key from an
  `apikey` role in Gluetun's auth config that lists `GET /v1/vpn/status`,
  `GET /v1/publicip/ip` and `GET /v1/portforward`. CtrlCenter only reads: it
  never pauses a torrent or restarts the VPN. (#205)
- **Alerts from your integrations.** An integration's **Alerts** section
  (Admin → Integrations → Configure) has a switch for each thing it can tell
  you about:
  - **TrueNAS**: a pool isn't healthy, TrueNAS raises an alert of its own (a
    failing disk, say), or an app stops or crashes.
  - **Sonarr and Radarr**: one of their health checks fails, such as an
    indexer or a download client they can't reach.
  - **Portainer**: a container that was running stops with an error, or one
    fails its health check. The alert names the container. One that
    finishes its job or is stopped cleanly says nothing.
  - **UniFi**: an access point, switch or other adopted device that was
    connected goes offline.
  - **qBittorrent**: a download gets no data for longer than a time you set,
    half an hour unless you change it.
  - **Gluetun**: the VPN tunnel goes down, or qBittorrent moves data from an
    address that isn't the VPN's (#205).

  Each sends a warning, and a cleared warning when it's over, through your
  alert channels. Several found at once arrive as one message: a switch
  that drops and takes five access points with it is one alert, not five.
  Turning a switch on says nothing about what was already stopped or
  offline; it tells you when something that was fine stops being fine. They
  are read from the once-a-minute snapshot the Integrations page shows, so
  they add next to nothing to what is asked of your services. While a
  service can't be reached they send nothing: its app's uptime check covers
  that. A channel narrowed to some apps lists these integrations beside
  them. Every switch is off by default. (#540)
- **The generic webhook says what an alert is about.** Its JSON gains
  `kind` (`app` for now) and `id`, the app's id, which stays the same when
  the app is renamed. Every field it sent before is unchanged. (#559)
- **Invite links for new accounts.** Adding an account no longer means
  making up a password and sending it over chat. **Add account** gives you a
  one-time link to pass on: the person opens it, chooses their own password,
  and lands signed in on their account page, where they can add a passkey or
  an authenticator straight away. The link works once, for 72 hours, and is
  shown once. **Send reset link** does the same for a forgotten password,
  and the old password keeps working until the link is used. Setting a first
  password to hand over is still there. A link never stands in for a second
  factor: an account that has one signs in the usual way afterwards. A link
  stops working once the admin who made it is removed, demoted or disabled,
  or once its account changes its password or is disabled. (#579, #616,
  #617)
- **An admin can remove an account's lost passkey.** The account's row lists
  its passkeys, with where each works and when it was last used, and
  **Remove** beside each, for the phone or security key that went missing.
  It asks you to confirm it's you, and is recorded with you as the one who
  did it. (#577)
- **Change your own display name** on your account page. Your sign-in name
  stays fixed. (#581)
- **The admin opens on an Overview.** What needs you across the site, worst
  first: an app that is down, an integration that can't be reached, an
  account that has to set up two-factor and hasn't, and anything red or
  amber on the security checklist, each with a link to where it is fixed.
  When there is nothing, it says **All clear**. Under that are the latest
  security activity and what is coming up: maintenance windows, and
  certificates near their end. It refreshes by itself every minute. (#591)
- **Counts in the admin's sidebar.** A page with something to look at says
  so beside its name, "1 down" on Checks or "1 error" on Integrations, the
  same things the Overview lists, so a problem shows from whichever page you
  are on. (#591)
- **Jump to a setting.** A field at the top of the admin's sidebar finds a
  page or a setting by name. Press `/`, type a few letters ("time zone",
  "passkey", "restore"), and Enter takes you there, to the card the setting
  is in. On a narrow screen `/` opens the menu with the field ready. (#591)

### Changed

- **TrueNAS is read over its WebSocket API.** TrueNAS deprecated the REST
  API CtrlCenter used in 25.04, raises an alert each time it is called from
  25.10.1, and removes it in TrueNAS 27. CtrlCenter now reads TrueNAS 25.04
  and later the way TrueNAS asks, over its WebSocket API, and asks for only
  the app fields it shows, so a TrueNAS with many apps answers much less.
  Add the TrueNAS user the API key belongs to (such as `truenas_admin`) as
  the integration's new **Key's user**: that is how TrueNAS wants a key
  signed in, and TrueNAS 28 will need it. **Test connection** names the user
  when the field is empty. A TrueNAS older than 25.04, one behind a reverse
  proxy that doesn't pass WebSockets on, and one at a plain http address
  are read over REST as before, and Test connection says so. TrueNAS
  revokes a key that reaches its WebSocket API without https, so a reverse
  proxy in front of TrueNAS has to reach it over https too. (#230)
- **Alerts arrive as reports too.** An outage, a recovery, a warning, a
  widget past its threshold or an integration's problem is laid out like a
  relayed event on every channel that shows reports, email included: what
  it is about and how it stands, what happened, and a link to the app or to
  where CtrlCenter shows it. Alerts from integrations and widgets list what
  they know as facts, such as each pool with its status, or a widget's
  number beside its thresholds; one message about several problems lists
  each. The time in an alert email is now in your site's time zone, and an
  email channel's subject template works as before. (#534)
- **"Email and Apprise report" is now "Report".** The card in Admin →
  Inbound webhooks covers every channel, and its preview shows the Markdown
  that ntfy and Gotify channels get as well as Apprise. (#534)
- **`/admin` is the Overview.** It used to send you on to Apps. Signing in,
  skipping or finishing the first-run setup, and the sidebar's first item
  all land there now; Apps is one click below it. Addresses from the old
  tabbed portal still lead to the page that replaced them. (#591)
- **The admin's sidebar keeps its last links in reach.** On a short window
  the list of pages scrolls by itself, with Jump to a setting above it and
  View dashboard and your account below it staying put. (#591)
- **Accounts & groups is a list that edits in place.** It was one long page
  of accounts, groups, an Add form that was always open and the sign-in
  provider settings, with up to seven buttons under each account.
  - **Accounts and Groups** are two views of the page. An account's row
    says how it signs in: Password only, Authenticator, how many passkeys,
    Invite not used yet, or Two-factor required, not set up.
  - **Press an account** and it opens in the editor the rest of the admin
    uses. **Profile** has its name, role and groups, which save as you
    change them. **Sign-in** has the reset link, the two-factor
    requirement, its passkeys and its sign-in provider. **Sessions &
    tokens** signs it out everywhere and revokes its API tokens.
  - **Disable and Remove** are in the editor's footer and the row's menu,
    apart from everything else.
  - **Sign-in methods** (the provider and the reverse proxy) and **API
    tokens** have been pages of their own since the sidebar arrived. (#580,
    #590)
- **Your account page is the one place for your own sign-in, admins
  included.** Password, authenticator app, passkeys and the sign-in provider
  are one **Sign-in** card that says at a glance whether you have two-factor;
  **Profile**, **Sessions** and **API tokens** are beside it. Admin →
  Security had its own Password, Two-factor and Passkeys cards, which
  drifted from this page; it now keeps what is about the site (the
  checklist, everyone's sessions, stored credentials, recent activity) and
  points here for the rest. (#578)
- **A passkey meets a two-factor requirement.** An account an admin requires
  to have two-factor that has a passkey is no longer told to "set it up": it
  is told to sign in with the passkey, and the admin's list shows it as
  covered. (#575)
- **The admin has one sidebar and a page for each subject.** It was a
  single page with four tabs under a row of site links and a row of
  buttons, and its Settings tab held a second menu of eight sections. One
  sidebar now lists everything, and each entry is a page with its own
  address, so Back, bookmarks and links work page by page:
  - **Content:** Apps, Bookmarks, Boards & widgets (Home layout and
    Widgets, together).
  - **Monitoring:** Checks, Integrations, Alerts, Announcements, Inbound
    webhooks. Monitoring's three cards are a page each.
  - **Appearance:** Themes, Site look (the default look, from General).
  - **People:** Accounts & groups, Sign-in methods, API tokens (the three
    parts of Users).
  - **System:** General, Security, Backup (Export and Import, which were
    buttons in the header).

  The sidebar also has **View dashboard** and a menu for your account,
  Help and signing out. On a narrow screen it folds into a menu button
  rather than stacking above the page. Settings still save as you change
  them, and a change keeps saving if you move to another page. The old
  addresses, in bookmarks and in alerts already sent, lead to the pages
  that replaced them. (#584)
- **Apps and bookmarks are edited in place.** The form that sat beside the
  list is gone. Click a row and it opens into an editor right there, with
  its settings in sections down the side: Details, Visibility and, for an
  app, Monitoring, each with a line saying what it holds.
  - **Changes save as you make them.** **Save now**, or Ctrl/⌘+S, saves at
    once. A change that can't be saved yet, such as a half-typed address,
    isn't sent: the editor says what is missing.
  - **Closing never loses work.** Close, Esc, clicking another row, Add and
    a link to another page all save first. If what's there can't be saved,
    you're asked whether to keep editing or discard it.
  - **A new item is added at the end,** where its editor opens, so nothing
    else moves. On Bookmarks each group ends with its own Add. A row's
    **⋯** menu has Move to top and Move to end, beside Move up and down.
  - **Rows are lighter.** A drag handle, the name, who sees it, an app's
    status, and the menu. Ticking apps for a group or tag is now a mode,
    **Select**. **Filter** narrows the list; Apps can show one group.
  - **Visibility** is one choice of three: everyone, admins only, or admins
    and the people you choose. It replaces Only show when logged in.
  - **Monitoring** shows an app's current state and its last 30 days above
    its check settings.
  - **Manage groups,** on both pages, replaces the Groups card on Boards &
    widgets. A new group starts from **New group…** in the Group field.
  - **The address follows the editor:** `/admin/apps?edit=<id>` opens that
    app, a reload reopens it, and Back closes it.
  - On a narrow screen the sections run across the top of the editor, and
    on a phone the editor takes the page, with a back button. (#585)
- **Themes is a gallery of tiles.** Every theme's whole editor used to be
  open at once, on a page some 4,600 pixels tall. Each theme is now a tile
  showing its dark and light looks, and clicking one opens its editor under
  that row.
  - **Four sections:** Look (name, design, scene, colors), Fonts, Fine-tune
    (the design's sliders and a wallpaper) and Gallery. A Dark / Light
    switch in the editor's header picks which look you're editing, and a
    preview beside the form follows every change.
  - **Changes save as you make them,** with **Save now** beside them, as
    everywhere else in the admin. Duplicate and Reset to original are in
    the editor's footer and the tile's menu.
  - **Site default is a switch on the theme,** in Gallery. A line above the
    tiles says which theme is the default, the day and night schedule and
    what visitors may change, with a link to Site look for the rest.
  - **New theme** opens a blank editor at the end of the gallery; nothing
    is added until you press Add theme.
  - **Reordering** is by a tile's handle, or Move earlier, later, to start
    and to end in its menu. (#587)
- **Boards & widgets shows one board at a time, and every widget edits in
  place.** The page listed every widget's whole settings at once under a
  card of boards, and its switches only ever showed or hid a widget on the
  home page.
  - **A board at a time.** Tabs pick the board. Under them is a small
    picture of its layout, then its widgets in page order, each with a
    **Shown** switch. The widgets it doesn't show wait below, saying which
    other boards they're on. This works for every board, not only the home
    page.
  - **Press a widget,** in the list or in the picture, and it opens in the
    editor apps and bookmarks use: **Settings** for what it shows, and
    **Placement** for whether it's on this board and how wide it is (a
    third, half, two thirds or full). The picture follows as you change it.
  - **Changes save as you make them,** with **Save now** beside them. A
    widget is saved by itself, exactly as it is from the panel beside a
    board, so an edit made in one place can no longer undo one made in the
    other.
  - **Add widget** lists every kind with what it shows, puts the new one at
    the end of the board and opens it. A row's **⋯** menu moves it up, down,
    to the top or to the end, as dragging its handle does, and **Remove
    widget** says which boards it comes off before deleting it.
  - **Board settings** holds a board's name, icon, who can open it, its
    theme, its place among the boards and Delete. **New board** starts an
    empty one. **Arrange on the board** opens the board itself, for exact
    sizes and heights.
  - **The search engine and custom bangs** are in the Search widget's
    editor. **Weather** (its location and units) and the **Floating
    navigation menu** switch moved to Admin → General.
  - **An integration's tile goes on a board from the integration:** under
    Dashboard in its editor, a switch for each board.
  - **The address follows the editor:** `/admin/boards?edit=<id>` opens that
    widget, and the board panel's links for site-wide settings lead straight
    to the right place. (#588)
- **Checks, Alerts, Announcements and Inbound webhooks are pages in their
  own right.** Each was one tall card: a switch, with everything it governed
  unfolded beneath it.
  - **Checks** lists every app's check in one table under the switch: how
    it's checked, what counts as up, how often, and how it's doing now.
    Press an app and its editor opens on Monitoring, which is still the one
    place a check is changed.
  - **Alerts** shows your channels as a list. Press one and it opens in
    place, with **Where it goes** (the service, its details and Send test)
    and **What it hears** (which events, about which apps, widgets and
    integrations). A channel's row has its on/off switch and says what it
    still needs before it can send. **Add channel** opens a blank one at
    the end; nothing is stored until you press Add channel.
  - **Announcements** is one list: the site banner first, then each
    status-page announcement and maintenance window with whether it's
    active, scheduled or expired. Each opens in place, and the banner's
    switch is on its row.
  - **Inbound webhooks** has a row per service with its switch, its address
    and its token, between how bursts are grouped and what the report
    carries.
  - **Channels and announcements save one at a time,** as you change them,
    from their own editor, with the same closing rules as apps and
    bookmarks. (#589)
- **Save now, everywhere something saves by itself.** Pages whose settings
  save as you change them (General, Site look, Checks, Alerts, Inbound
  webhooks, and a board's own changes on Boards & widgets) now have **Save
  now** beside their Saving / Saved status; Ctrl/⌘+S does the same. It sends
  a change at once instead of after the short pause, and tries again a save
  that failed. The widget panel beside a board has it too. (#589)
- **The Monitor is part of Integrations.** Admin → Integrations shows each
  service live as a card, under the status ring and totals. They were a
  Monitor page and a Settings section, two pages apart.
  - **Open** leads to the service's own page, now at
    `/admin/integrations/<id>`. **Configure** opens its settings right under
    its row, in the same editor apps and bookmarks use: Connection, with
    Test connection; Alerts, for the services that can send them; and
    Dashboard, for actions, the boards its tile is shown on, and its place
    among your services.
  - **Settings save as you change them,** with **Save now** beside them. An
    address that isn't one yet isn't sent, and closing never loses a change.
  - **A stored key or password is never shown again.** Its field is blank:
    leave it so to keep what's saved, or type to replace it.
  - **Connect a service** opens a blank one at the end of the grid, and the
    Not connected yet row starts one for that service. Nothing is stored
    until you press Connect.
  - **Problems** narrows the cards to the ones that need a look.
  - The corner menu's **Monitor** link reads **Integrations**, and old
    links, to the Monitor or to an integration's settings card, still lead
    to the right place. (#584, #586)
- **The TrueNAS page lists every active alert,** up to 50, where it stopped
  at six, and the Integrations page counts them all. (#540)
- **Help is a help center.** It was one page of 34 cards, thirteen screens
  tall on a computer and nearly forty on a phone. Now `/help` opens on a
  search box and the topics, and each topic is a page of its own, in one
  readable column, with the other topics beside it and what's on the page
  listed. Searching finds the part of a topic your words are in. Visitors
  and members see the topics about using CtrlCenter; the admin guide
  appears once you're signed in as an admin, grouped the way the admin
  portal's sidebar is, and every admin page now has a **Help** link to the
  topic about it. Links to the old page's sections still land in the right
  place.
- **The corner menu is grouped, and its button is a menu, not a gear.**
  Its links come in labelled groups, each with an icon: Boards, Pages,
  Help and settings, and what's yours (your account, signing in or out,
  and for an admin the portal, Integrations and Edit layout). The page
  you're on is marked rather than left out. On a phone the menu spans the
  screen, two groups to a row.
- **The README is current again.** Its screenshots are retaken from this
  release, with two new ones (an app's editor opened in place, and an alert
  channel's quiet hours), and its feature list now covers every check
  method, warning alerts and the admin pages as they are. (#604)

### Fixed

- **An ntfy notification keeps its title when the title isn't plain
  ASCII.** A title with an accent, an emoji or a symbol was left out, so
  every widget alert past a threshold ("Pool used: 95 % (critical ≥ 90)")
  arrived untitled while its recovery had one. A link with such characters
  in it no longer stops the notification from sending either. (#561)
- **The password card stopped talking about ADMIN_PASSWORD to everyone.**
  It said "Admin password" and explained the `ADMIN_PASSWORD` environment
  variable whoever was signed in, and even once a password was stored. It
  now says **Your password**, and mentions the variable only to the one
  account it still stands in for. (#576)
- **Alert settings save again once a channel has an address.** After a
  webhook, Gotify or Apprise channel was stored, any later change under
  Alerts (the confirmations, a channel's name or events, another channel)
  failed with "Channel URLs must start with http(s)" from the next page
  load on: the stored address is hidden from the form, and the stand-in
  the form sends back was refused. It now saves, keeping the stored
  address. (#599)
- **The site default follows edits to its theme.** Changing a theme in the
  admin's gallery didn't change the site's default look when that theme was
  the default: the site kept the copy it took when the theme was chosen,
  until you chose it again. Edits now reach the site as they save. Anything
  set separately on Site look, such as a different light-mode look, is left
  as it is. (#587)
- **Card headings no longer skip a level** on the account page and the
  admin's pages, so a screen reader's heading list reads in order. (#582)
- **Admins can find their passkeys.** Passkeys and personal API tokens are
  on your account page, and nothing took an admin there. The corner menu
  now has **Your account** for admins as well as members, and Admin →
  Security and your own row in Admin → Accounts & groups link to it.
  (#572)
- **Passkeys say why they can't be added.** Browsers offer passkeys only
  over HTTPS at a domain name. Over plain http the account page blamed the
  browser; at an IP address adding one failed without a reason; and behind
  a reverse proxy that doesn't pass on `X-Forwarded-Proto` and
  `X-Forwarded-Host`, your device made a passkey that CtrlCenter then
  turned down. The account page now says which of these is in the way and
  what to change before you try, and signing in with a passkey says the
  same. A proxy that sends the default port (`:443`) no longer breaks
  passkeys, and a passkey you don't name is called after your browser and
  device instead of "Passkey". (#573)
- **"Sign out everywhere else" on your account page signs out only you.**
  For an admin, that card listed every account's sessions as its own, and
  the button signed out every member and every other admin. It now covers
  your own sessions; Admin → Security still covers everyone's. (#574)
- **A restart no longer announces an open warning again.** An app still
  warning, such as a certificate near expiry, was announced once more every
  time CtrlCenter restarted or was upgraded, and its daily reminder started
  over. Open warnings are now kept in `alert-state.json` beside the config.
  (#559)
- **The status page's uptime figures line up.** On a wide screen, a row
  whose average response time had three digits wrapped its figures onto
  three lines while its neighbours used two; every row now fits them the
  same way. (#604)
- **A TrueNAS that a proxy turns CtrlCenter away from no longer reports
  "Invalid API key".** When a reverse proxy in front of TrueNAS refuses
  CtrlCenter, with an access list or a sign-in page, CtrlCenter now says the
  request was refused there and that the proxy is the likely cause, rather
  than blaming the key. Remember that to the proxy CtrlCenter is one more
  client, often on a Docker network rather than your LAN, so its access list
  has to let CtrlCenter's address through. (#230)
- **The TrueNAS integration says where TrueNAS keeps API keys.** It
  pointed at Settings → API Keys; TrueNAS 25.04 and later keep them under
  your user menu (top right) → My API Keys. (#230)
- **A pasted API key works even with a space or line break at either end.**
  A key copied with one used to be sent as it was and refused as a wrong
  key, for every integration that signs in with a key. (#230)
- **Settings with a three-way choice read properly on a phone.** On Site
  look, "Visitors can change" was squeezed into a column a word wide
  beside its choices; the choices now go under their label when there
  isn't room for both.
- **The calendar page no longer sends visitors to the admin.** With no
  calendar on any board it said "Enable it in admin settings", to
  everyone. Visitors now read that there's no calendar yet, and an admin
  is pointed at Boards & widgets.
- **The back arrow at the top of a page is easier to tap on a phone.**
- **The example configuration and the setup wizard's starter apps show
  an icon for every app.** The dashboard-icons set no longer has Immich's or
  Tautulli's icon, so new installs showed letters in their place: the
  starter Photos app is now PhotoPrism, and Tautulli shows its letter until
  the set has an icon for it again. Installs that already saved those icons
  keep them. (#614)
- **Status checks behind split-horizon DNS are documented.** When your
  apps' names resolve to a local proxy at home but to a public one outside,
  CtrlCenter's container has to ask your local DNS server, or every check
  goes out through the internet and a WAN outage marks every app down. The
  README, the compose file and the Status checks help topic now say how to
  set that up and check it. (#568)

### Security

- **An account that must set up two-factor stays held to its account page.**
  Until it set up its second factor, such an account could still read the
  admin portal's page data by sending a request header of its own on a page
  address with a dot in it, and an admin held this way could list and end
  every account's sessions and change the idle timeout. It now gets
  nothing beyond its own page, where it acts on its own sessions only.
  Pages at such addresses also get the Content-Security-Policy every other
  page has. (#618, #619)
- **Sending an alert channel's stored token somewhere new asks for your
  password.** Changing a saved channel's type, or its address while it
  keeps a stored token, or the Telegram chat or Pushover user it sends to,
  used to save on the session alone, keeping the stored token: a stolen
  session could have pointed a Telegram channel at its own server and
  collected the bot token with a test. Those changes now ask you to confirm
  your password first, as changing an email channel's server already did.
  (#621)
- **A webhook's poster is taken only from TMDB and TheTVDB.** The poster a
  Sonarr, Radarr or Seerr event names was handed on to Apprise, ntfy,
  Gotify, Telegram and the email as it came, and each of those fetches it:
  someone holding a leaked webhook address could have had your Apprise
  server, or a phone at home, request any address, such as your router's.
  A poster from anywhere else is now left out, everywhere. (#623)
- **Alerts show a service's own words as written in Slack and Discord.** An
  integration's alert can carry text the service got from elsewhere, such
  as a torrent's name or a health message. Sent as one line (a channel
  with its full report off), that text went to Slack and Discord as it
  was, so a torrent named with `<!channel>` paged a whole Slack channel and
  a Markdown link could pass a bad address off as a good one. It's now
  escaped there as it already was in full reports, and so are the one-line
  Discord messages from inbound webhooks. (#622)
- **A passkey alone is no longer called two-factor.** Your account page and
  Help said a passkey counts as two-factor on its own, but your password
  still signs in by itself unless the authenticator app is on too. They now
  say a passkey signs you in by itself, and an account with a passkey and no
  authenticator app reads as two-factor off, on your account page and the
  admin's Security page, with a suggestion to add the app. Where an admin
  requires two-factor, a passkey still meets it. (#620)
- **A warning for TrueNAS on plain http.** TrueNAS 25.04 and later revoke an
  API key the first time it arrives over plain http, and it stays unusable
  until it's reset in TrueNAS. The TrueNAS card now warns when its address
  is `http://`, a refused key on such an address says it may be why, and
  the security checklist has a row for it. The address still works as
  before, so a TrueNAS older than 25.04 on http keeps working. (#560)

## [3.3.1] - 2026-11-16

### Security

- **Signing in through a provider reaches only the account connected to
  it.** In 3.3.0 a "Sign in with …" provider signed in to whichever account
  here shared the provider's username, admins included. With a provider
  that lets people choose their own username (self-registration, or
  changing it), someone could have taken a name like `admin` there and
  signed in to that account here. Accounts now connect to their provider
  account once, from the account page (**Connect …**, after confirming
  it's you), and the provider sign-in and "Confirm it's you" match only on
  the provider's own stable id for the person. **After upgrading, connect
  your account once** before using the provider's button: sign in with your
  password, then choose **Connect** on your account page. An account the
  provider made for a new name in 3.3.0 has no password: an admin resets
  one for it first. New accounts made by **Make an account for a new name**
  are connected as they're made, and a name that's already an account here
  is refused rather than taken. Settings → Users shows which accounts are
  connected, and an admin can disconnect one. (#555)

- **One passkey, one account.** A passkey's id can now belong to one
  account only. Before, a member who learned another account's passkey id
  could add it under their own key and stop that account's passkey sign-ins
  from working (never sign in to it). Signing in also tries every account
  that already holds an id, so a duplicate from 3.3.0 blocks no one. (#557)
- **A warning for a sign-in provider on plain http.** The Sign in with a
  provider card and the security checklist now say when the provider's
  address is `http://`: over plain http anyone on the network between
  CtrlCenter and the provider could answer for it. (#558)
- **Forward-auth: the proxy must own the headers.** The README, the help
  page and the card now say that the reverse proxy must set or remove
  `Remote-User` and `Remote-Groups` on every request, including paths it
  lets through without signing in, or anyone could send their own through
  it. (#556)

## [3.3.0] - 2026-11-15

### Added

- **Groups as a list.** Settings → Users has a new Groups section listing
  every group, who is in it and what is shared with it. Add a group before
  anyone is in it, rename one, or merge two by renaming one onto the other;
  each change reaches every account and everything shared with the group.
  Removing a group says first what it changes, and anything shared with
  that group alone becomes visible to admins only. An account's groups are
  now picked from the list instead of typed, so a typo can no longer start
  a new group. (#505)

- **Sign in through Nextcloud or another OpenID Connect provider.**
  Settings → Users → **Sign in with a provider** puts a "Sign in with …"
  button on the sign-in page, for Nextcloud's OIDC Identity Provider app,
  Authentik, Authelia, Pocket ID and the like. It signs people in to the
  accounts you've added, matched by sign-in name, and the provider's groups
  that are on your groups list count for that sign-in. Optionally it makes
  a member account for a new name, and signing out can sign out of the
  provider too. An account with its own two-factor still enters its code
  after the provider, unless the provider reports a second factor or you
  say it requires one. "Confirm it's you" can go through the provider in a
  popup. Passwords keep working, and the client secret is stored encrypted
  or comes from `CTRLCENTER_OIDC_CLIENT_SECRET`. The README walks through
  setting it up with Nextcloud. (#504)

- **Sign in through your reverse proxy (forward-auth).** For a proxy that
  signs people in itself (Authelia, Authentik, oauth2-proxy), Settings →
  Users → **Sign in through the reverse proxy** signs each page load in to
  the account its `Remote-User` header names, with the `Remote-Groups`
  names that are on your groups list. The headers are believed only on a
  connection from the proxy addresses you list (the card shows where the
  page came from), so nobody reaching CtrlCenter another way can send
  them; this needs the Docker image. Signing out can go to the proxy's
  sign-out page, and a checklist row says whether the headers can be
  believed. (#504)

- **Personal API tokens.** Every account can make tokens on its account
  page, for a script, Home Assistant or an assistant to read CtrlCenter as
  that account (`Authorization: Bearer cct_…`): the status APIs, the
  Monitor's data and the app and bookmark lists, seeing what the account
  sees. An admin's token can also take the dashboard actions. Tokens never
  reach settings, accounts or backups, are shown once, can expire, and are
  stored only as hashes; Settings → Users lists every account's for an
  admin to revoke, and a first use from a new address is announced. (#538)

- **Passkeys.** Add a passkey on your account page and sign in with your
  fingerprint, face or device PIN instead of a password and code; the
  sign-in form has a button for it, and supporting browsers offer your
  passkey right in the username field. A passkey counts as two-factor on its
  own, so it also meets an admin's "require two-factor". Each works at the
  address it was added at, adding or removing one asks for your password
  again and is announced, and your password stays as the way back in.
  Settings → Users shows how many passkeys each account has. (#537)

### Fixed

- **The Add an account form fits a phone again.** Its fields ran off the
  right edge of the card at phone width. (#553)

### Security

- **Stored credentials are encrypted in config.yaml.** Integration
  passwords and API keys, alert channel tokens and webhook addresses,
  inbound webhook tokens, API widget header values, and the SMTP and
  calendar passwords are now written encrypted, so a copy of the file on
  its own gives none of them away. The key is `CONFIG_KEY` when
  you set one, otherwise a random key kept in `config.key` beside the
  config; back the two up together. Credentials already in the file are
  encrypted at the next save, or at once with **Encrypt now** in
  Settings → Security, where **Replace key** also saves them again under a
  new key and a checklist row reports how many are encrypted. `${NAME}`
  references stay readable. **Before going back to an older version,
  export a backup with secrets:** older versions can't read the encrypted
  values. (#370)

## [3.2.1] - 2026-11-15

### Added

- **The poster in Nextcloud Talk, by way of a link preview.** Talk can't
  take an image from Apprise, but it previews the first plain link in a
  message. Turn on an Apprise channel's new **TMDB link for a poster
  preview** switch, and each relayed Sonarr, Radarr or Seerr event ends
  with the title's TMDB page; Talk shows it as a card with the poster. The
  card also shows TMDB's overview, so the link is left out while the Poster
  or Synopsis switch is off. It's off by default because the link reaches
  every service behind the Apprise URL, and Discord and Slack preview it
  too. (#536)

### Changed

- **Apprise gets the whole report, not a one-liner.** A Sonarr, Radarr or
  Seerr event relayed to an Apprise channel now carries what the email
  shows, as Markdown:
  - the subject line as its title, then the headline;
  - the facts, the synopsis and a link back into the app;
  - the poster, attached.

  Apprise renders it for each service behind it: bold text and links on
  Discord, Slack, Telegram and Nextcloud Talk, an HTML mail, Pushover with
  the poster. Nextcloud Talk can't take the poster from Apprise; the new
  TMDB link (under Added) shows it in a link preview instead. The
  event's level sets Apprise's type, so a service that colours by it shows
  a failure red and an import green. The Email report switches (now Email and Apprise report)
  and the subject prefix apply to it as well, and the preview shows the
  Markdown once you have an Apprise channel. Uptime alerts go as Markdown
  too, with the status in bold and a link to the app. If the Apprise
  server refuses the poster, because attachments are off or the image is
  out of reach, the event goes again without it. ntfy and Gotify render
  the Markdown once `?format=markdown` is on their Apprise URL. (#532)

### Security

- **A relayed mention no longer notifies anyone through Apprise.** A
  direct Discord webhook already sent mentions as text (#401), but the
  services behind Apprise read mentions in the text they're handed. A
  Seerr user who wrote "@all" in an issue comment could notify a whole
  Nextcloud Talk conversation, and "@everyone" a whole Discord channel. So
  could "@room" on Matrix, or a service named that way. Everything
  CtrlCenter sends to Apprise now breaks, with an invisible space:
  - every `@` that starts a word;
  - `@everyone` and `@here`, wherever they appear;
  - Discord's `<@…>`, `<#…>` and `<!…>` tags.

  An email address is left alone. (#533, #535)

## [3.2.0] - 2026-11-15

### Added

- **The Monitor charts the last hour and the last day.** CtrlCenter takes
  a reading from each connected service once a minute, whether or not the
  page is open, and keeps a day of them beside the config, so a restart
  doesn't lose it. qBittorrent's speeds, Tautulli's streams and bandwidth,
  UniFi's clients and internet, Portainer's containers, TrueNAS's fullest
  pool and apps, and Seerr's requests are charted on their pages; point at
  a chart, or focus it and use the arrow keys, to read any moment. (#530)

- **Monitor pages link into the service.** Every integration's page has an
  "Open Sonarr"-style button. On the Sonarr, Radarr and Seerr pages each
  row shows the poster and opens that series, movie or request in a new
  tab; on Tautulli's, each stream and watched title opens its page in
  Tautulli. (#522)

### Changed

- **The Monitor dashboard opens on a command deck.** A status ring draws
  one arc per service, green when it's fine and red when it needs a look,
  around the count that are answering. Beside it sit the verdict and the
  totals across your services: download and upload speed, streams, DNS
  queries, network clients, free storage, containers, requests and this
  week's imports, each with its last hour as a trend line and linking to
  its page. Whatever needs attention is listed under it, each problem
  linking to the page that shows it. The tiles fill the width in one flow,
  and the services you haven't set up share one quiet row at the end
  instead of a tile each. (#509, #520)

- **Every integration's page on the Monitor is redesigned.** Each opens
  with the service's logo, name and what it is beside its live status,
  then its headline numbers in a row of tiles, charts, and titled sections
  with the same rows, status chips and progress bars throughout; cards side
  by side end on the same line. A service that can't be reached fills the
  page with what's wrong and a link to its settings, and a refresh that
  fails keeps showing the last data, marked stale, instead of emptying the
  page. (#508, #521) Each page shows more of its service than before:
  - **Sonarr and Radarr:** what's next; this week's grabs and imports, day
    by day; health checks most severe first; what's downloading, with its
    progress and time left, and any import that's stuck; the next two
    weeks by date; recent activity; what's missing; the room on each disk;
    and a donut of the library: what's on disk, what's missing and the
    rest. (#510, #523)
  - **Seerr:** the requests waiting for approval in a section of their own,
    with Approve and Deny when actions are on, apart from the other recent
    requests. (#511)
  - **Tautulli:** each stream's progress, player, and whether it's playing
    direct, transcoding or remote; plays per day over two weeks by TV,
    movies and music; a donut of plays by platform; the top viewers with
    their hours; each library's size; and what was watched lately. (#512,
    #525)
  - **qBittorrent:** speeds and totals, donuts of the torrents by state and
    of the space each category holds, then every torrent with its state,
    progress, category, tracker, seeds and peers and, past 25, a Show all.
    (#513, #524)
  - **Portainer:** container counts and a donut of them by state, every
    stack with its environment and whether it's active, and each
    environment with its images, Docker version, CPUs and memory, opening
    to its containers when actions are on. (#514, #529)
  - **TrueNAS:** alerts first; uptime, version and load; a donut of the
    space each pool uses and what's free; each pool colored by how full it
    is, with its last scrub or resilver and the errors it found; every disk
    with its model, pool and temperature, hottest first; and apps opening
    to their containers. (#515, #528)
  - **AdGuard Home:** queries and blocked share, their trend over the stats
    window, a donut of what happened to them (allowed, blocked by filters,
    stopped by Safe Browsing or parental control) with the filter lists in
    use, and the most-blocked domains, most-queried domains and busiest
    clients. (#516, #526)
  - **UniFi:** the internet connection and how busy it is, donuts of
    clients by network and devices by kind, the busiest clients with their
    network, address, signal and data moved, and every device with its
    kind, clients and uptime, offline ones first. (#517, #527)

- **The Monitor updates live.** The dashboard and every integration's page
  refresh on their own, as often as each service's numbers move: every 3
  seconds for qBittorrent, 5 for Tautulli, up to 30 for Sonarr, Radarr and
  TrueNAS. Before, the dashboard could show numbers over a minute old until
  the page was reloaded. Bars, donuts and rings glide to their new values
  (not with reduced motion), and a pulsing dot says the page is live.
  (#531)

- **The Monitor reads better with a screen reader.** Action buttons name
  what they act on ("Pause Dune.Part.Two…", "Approve Silo"), a tile names
  its service before its numbers and says when its data is stale, the
  dashboard says how serious each problem is, the containers of a TrueNAS
  app show their state in words as well as by color, and every chart says
  what it shows. (#518)

- **The help page describes the new Monitor:** the dashboard, what each
  integration's page shows, the charts and the readings behind them, how
  often it updates, and that actions need two-factor sign-in. (#518)

- **Inbound webhook notifications tie up three loose ends.** A Radarr
  upgrade arrives as one notification, as a Sonarr one does, instead of an
  "Upgraded" beside a "Deleted" for the file it replaced. A daily show's
  notification is titled by air date ("The Daily Show 2026-10-01") rather
  than Sonarr's year-and-number code (S2026E271), as its episode list
  already was. An upgraded season pack says what it replaced, as a single
  episode does. (#452)

### Fixed

- **The AdGuard Home tile reads a million queries as 1.0M.** 3.1.2 fixed
  this on AdGuard's own page, but the Monitor tile still showed 999,950 and
  more as "1000.0k". (#490)

- **The Monitor's dialogs work from the keyboard and read in light mode.**
  qBittorrent's delete confirmation and Portainer's log viewer now take
  focus when they open (Cancel first, for the delete), close with Escape,
  and give focus back to the button that opened them. Both sat as a
  see-through card over the dark backdrop, which left the delete
  confirmation's text unreadable in light mode. (#518)

## [3.1.3] - 2026-11-14

### Added

- **Require two-factor authentication for an account.** In Settings →
  Users, an admin can now require two-factor authentication when adding or
  editing an account. Until the account has set it up, signing in takes it
  to its account page, and the rest of the site stays closed to it. Once
  it's on, the account can't turn it off itself; an admin still can, for a
  lost device, and the account sets it up again at its next sign-in. (#449)

### Fixed

- **A fixed-height app or bookmark grid keeps its fade right as it
  changes.** When the tiles in a grid set to a fixed height changed, for
  example when a search narrowed them, the fade at the bottom stayed on after
  every row fit, or stayed off once rows were cut off. On the frosted designs
  the stale fade also took the blur off the tiles. It now updates as the
  tiles change. (#493)

- **Safari keyboard users can scroll a fixed-height card whose content
  grows.** A card set to a fixed height with nothing to click inside, such as
  Notes, System stats or Countdown, only became reachable with Tab if its
  content was already cut off when the page loaded. If it grew later, Safari
  keyboard users couldn't reach it to scroll it, and a card that stopped
  overflowing or gained a link kept an extra Tab stop. It now follows its
  content. (#494)

- **Two alert channels of the same kind are told apart everywhere.** With
  two unnamed webhooks, only the screen-reader names said "Webhook 2"; the
  channel's heading, its row in the webhook preview, the remove confirmation
  and the test results all said "Webhook" for both, as did the server log.
  They now all say "Webhook" and "Webhook 2". (#442)

- **Renaming a saved theme keeps it selected as the site's default.** The
  Default theme and Light mode look pickers in Settings → General matched
  saved themes by name, so renaming the theme in use left them blank (the
  site's look itself didn't change). They now keep track of the theme
  through a rename, as board themes and the day and night schedule already
  did. (#446)

- **Screen readers name the theme builder's color sets.** The Surface and
  Status colors wells on the Colors tab now announce the set they belong
  to, as the palettes already did. When visitors may only pick from the
  site's themes, the theme panel no longer points at a tab that isn't
  shown. (#435)

- **The "choose your own password" notice on the account page stands
  out.** It was meant to show in the warning color, but showed as a plain
  outlined box.

### Security

- **The file that holds pending webhook digests has a size limit.**
  `webhook-digest.json`, where grouped Sonarr, Radarr and Seerr
  notifications wait out their window, could grow to tens of MB if
  something with a valid webhook token flooded it. It now stays under
  1 MB: past that, the groups due soonest are saved and the rest are kept in
  memory, still sent on time but not across a restart, and the log says
  so. (#506)

## [3.1.2] - 2026-11-14

### Fixed

- **Alert email subjects show an app's name as written.** An app named with
  `$&` in it, such as "Price $& co", got "{service}" in its place in the
  subject, and a name containing "{status}" had that replaced with "down" or
  "up". The name now goes into the subject exactly as typed. (#480)

- **Calendar events show backslashes before an "n" correctly.** An event
  title or location with a backslash followed by "n", such as `C:\new`, showed
  as `C:\ ew`. It now shows as written. (#478)

- **Rain showers get the rain backdrop on the weather page.** During rain
  showers, the current-conditions card on /weather used the brighter snow
  wash behind it. It now uses the rain one, as its rain effect already did.
  (#485)

- **The weather page's sun arc uses the location's time.** The sun was
  placed on the sunrise-to-sunset arc by your device's clock, so when your
  time zone differed from the weather location's it sat in the wrong spot or
  at one end. It now follows the time at the location. (#486)

- **Status badges show the right uptime.** Some uptime figures on an app's
  status badge came out a hundredth of a percent low, so 0.29% showed as
  0.28% and 0.9% as 0.89%. They now show as they are, and an uptime short of
  perfect still never rounds up to 100%. (#481)

- **The AdGuard card shows a count just under a million as "1.0M".** Query
  and blocked counts from 999,950 to 999,999 showed as "1000.0k". They now
  show as "1.0M". (#490)

- **Sonarr and Radarr tiles count health problems as what they are.** With
  nothing landed recently, a tile counted every health entry as a warning,
  so a single error showed as "1 warning". Errors now show as errors and
  warnings as warnings. Sonarr's and Radarr's notices are no longer counted
  as either, and the card lists them in a muted color instead of the warning
  one. (#491)

- **Widgets with similar titles get different names in the pickers.** Three
  widgets titled "Notes", "Notes" and "Notes 2" were listed as "Notes",
  "Notes 2" and "Notes 2" in Settings and the layout editor, so two of them
  couldn't be told apart. The repeated one is now numbered past any name
  already in use: "Notes", "Notes 3", "Notes 2". (#484)

- **Board and group ids never end in a dash.** A long board or group name
  could get an id, the part of a board's address after `/b/`, that ended in
  a dash where the name was cut short. The dash is now dropped. (#483)

- **A damaged session file is cleaned up when it's read.** If a session in
  `sessions.json` had a malformed list of the addresses it was used from,
  for example after a hand edit, the bad value was kept and could trip the
  check that notices a session used from a new address. It's now dropped
  when the file is read. (#482)

- **Revealing a webhook token says why it failed.** When revealing a
  Sonarr, Radarr or Seerr webhook token failed, for example after too many
  wrong passwords, the message always said "Couldn't reveal the token". It
  now gives the reason. (#487)

- **Dragging a widget back where it was keeps Redo.** In the layout editor,
  after an Undo, dragging a widget out and back to where it started and
  letting go made Redo unavailable, though nothing had changed. Redo now
  stays as it was. (#488)

- **Advanced check settings stay open while you edit them.** Editing an app
  with a custom check interval, timeout or retry count and clearing that
  field to type a new one closed the Advanced check settings panel under the
  cursor. The panel now opens when the form does if the app has a custom
  setting, and then stays open or closed as you leave it. (#495)

- **The Traces backdrop is fully still with motion off.** With motion
  turned off, or reduced motion set on your device, the Traces scene's still
  frame still showed its glowing signal dots. It now shows only the traces
  and their pads. (#492)

- **An oversized icon download is cut off at the size limit.** When the icon
  CDN sent back something far bigger than an icon, such as a large error
  page, the server read all of it into memory before turning it down. It now
  stops reading as soon as the response passes the 512 KiB limit. (#479)

- **An outage open across a restart is kept when the history file opens
  late.** If the status history couldn't be opened at startup and an app
  that had been down went up and then down again before it could, the
  outage from before the restart was lost when the history was read in. It
  is now recorded, ending when the app was first seen up. (#474)

- **Daily status bars line up on the day clocks skip midnight.** In time
  zones where daylight saving time starts at midnight, such as Chile's, the
  status page's day bars started that day an hour early, so the day before
  showed twice in the labels and its last hour was counted in the next
  day's bar. That day now starts when the clocks do. (#475)

- **Theme schedules switch at the right moment around daylight saving
  changes, in every time zone.** A switch time inside the hour skipped when
  the clocks go forward fired an hour before the skip in some zones, such as
  New York, and just after it in others. It now always fires just after.
  Likewise, a switch time inside the hour repeated when the clocks go back
  now always fires the first time round; in some zones, such as Berlin, it
  fired the second time. (#476)

- **Status history starts saving again once its file is writable.** If
  `status-history.db` itself was read-only (for example mode 0444) in a
  folder the app could write to, new results weren't saved, and the "status
  history write failed" warning kept coming back every hour, even after the
  file was made writable. Saving now resumes at the next check after the
  file becomes writable, including where an earlier version already ran
  into this. (#439)

- **The UniFi card counts devices, not their roles.** The "devices online"
  count added up UniFi's per-role tallies, so a Dream Machine, which acts as
  a gateway and also as a switch or access point, counted twice. The card
  and its tile now count each device once, along with the devices that are
  offline or waiting to be adopted. Like UniFi Network's own count, they
  include other UniFi apps' devices, such as Protect cameras, and the UniFi
  page lists those devices too. (#467)

- **The UniFi card's WiFi client count matches UniFi Network.** The card
  took its client counts from UniFi's health summary, whose WiFi count can
  run a couple above the client list UniFi Network shows. It now counts
  clients from that list on controllers that provide it. (#502)

- **Calendar events on a daylight saving change land at the right time.**
  An event at a time the clocks skip, such as 2:30 AM on a spring-forward
  night, could show an hour early in some time zones, and one at a time
  that happens twice in autumn could show at the second one. Both now
  follow the calendar standard everywhere: a skipped time moves an hour
  later, to 3:30 AM, and a repeated time is the first one. (#503)

## [3.1.1] - 2026-11-14

### Fixed

- **Escape clears the Change password form.** Pressing Escape closed the
  Change password popover but left the current and new passwords typed in
  it, for the next person to open it to find; Cancel and a click outside
  already cleared them, and now Escape does too. (#489)

- **The UniFi page lists offline devices on a big network.** The device
  list, which puts offline gear first, only looked at the first 40 devices
  the controller listed, so on a bigger network an offline device further
  down never showed. Offline devices now come first from the whole list.
  (#468)

- **The Portainer card counts the containers in every environment.** With
  more than eight environments, the running, stopped, unhealthy and total
  counts covered only the eight the card lists. They now add up every
  environment, and the card still lists the first eight. (#469)

- **The weather page's hourly strip starts at the current hour all hour.**
  From a quarter past each hour, the 24-hour strip started at the next hour,
  and the current UV index and chance of rain were the next hour's. They now
  stay on the current hour until it ends. (#466)

- **A connection test always says how it went.** When a Test or Send test
  button got a reply that wasn't a result, such as a sign-in page from a
  proxy in front of CtrlCenter, the button went back to its label and showed
  nothing. It now shows "✗ Unexpected response". (#470)

- **A new push-check app keeps the group name you typed.** After adding an
  app with the push check under a new group, the form stays open to show
  the push URL, but its Group field showed a code like `g_abc123` instead of
  the name, and saving it again created a group with that code for a name.
  The field now keeps the name. (#473)

- **Applying colours to one mode keeps the other mode's accent.** In the
  theme builder, a pack or a colour set applied to dark mode alone also
  dropped the accent you'd picked for light mode, and the other way round.
  Each mode's accent is its own: applying colours to one mode now replaces
  only that mode's accent. (#477)

- **Retrying the setup's Apps step doesn't add apps twice.** When one of
  the addresses pasted into the first-run setup couldn't be added, pressing
  Save again added the ones before it a second time, so the dashboard showed
  them twice. A retry now adds only what's still missing. (#464)

- **The Portainer card no longer mixes up environments or logs.** Opening a
  slow environment and then another straight away could fill the second one
  with the first one's containers, and Start, Stop and Restart on those rows
  then went to the wrong environment. In the same way, a slow log could show
  up in the window opened for another container. A list or a log now only
  shows if it's for what's open at the time it arrives. (#463)

- **Adding several rows quickly keeps them all.** Pressing "+ Add" a few
  times in a row in a widget's list (world clocks, countdown dates, system
  stats disks, feed addresses, and an API widget's headers and rows) could
  keep only one new row, so a World clocks card seemed unable to show more
  than one clock. Every click now adds its row, in Settings → Widgets and
  in a widget's own settings panel alike. (#163)

- **The site default theme's fonts behave as expected.** In Settings →
  Theme, setting the light-mode default back to "same as dark" left light
  mode on the font of the light pack chosen before, instead of following the
  dark font, and so did applying a new default theme. Applying a default
  theme without fonts of its own also cleared your heading font while
  keeping your body font; now both stay. (#471)

### Security

- **A custom search bang can only lead to a web address.** A bang whose URL
  was a `javascript:` or `data:` address ran in the tab of whoever used it
  in the search bar. Only an admin can set bangs, but one that doesn't start
  with `http://` or `https://` is now ignored, and a built-in bang of the
  same name works in its place. (#465)

## [3.1.0] - 2026-11-14

### Added

- **Accounts: more than one person can sign in.** Settings → Users adds
  accounts, each with its own password, role and groups: an *admin* runs
  the portal as before, a *member* signs in to see the boards, apps and
  bookmarks shared with them. An admin hands over a first password, which
  the account replaces at its first sign-in, and can rename, regroup,
  disable, remove or sign out an account, reset its password or turn a lost
  second factor off; the steps that open a way in ask for the admin's
  password first. Every account has a page of its own at `/account` (a
  member finds it in the corner menu) for its password, second factor and
  sessions. (#423)

- **Sign in with a username.** The login form asks for a username as well
  as the password; yours is `admin`, with the password you already use, and
  the browser remembers the name. The activity log in Settings → Security
  and the Security alerts now say which account signed in, changed its
  password or its second factor, or had its sign-ins refused, and which
  admin took an action such as restarting a container, changing an
  integration or exporting the secrets. Wrong passwords are also counted per
  account, so a guessing run spread over many addresses is bounded for each
  one. For a single admin, nothing else changes. (#423)

- **A private board, app or bookmark can be shared with named accounts and
  groups.** Each gets an *audience*: the accounts and the groups that may
  see it besides the admins; one you haven't shared stays admin-only, as it
  was. A member who signs in sees the public boards and items plus the
  private ones shared with them, and nothing else; one with nothing shared
  yet is told so. The admin portal and its settings stay admin-only, and a
  member signs out from the corner menu. Tick who may see a private board
  under it in Settings → Home layout, and who may see a private app or
  bookmark in its form; or set
  `audience: { users: [sam], groups: [family] }` in `config.yaml`. (#423)

- **Sign in from the corner menu.** Anyone not signed in finds *Sign in*
  there, which opens the form at `/login` and brings them back to the board
  they were on; `/admin/login` still works and still leads to the portal.
  The username is prefilled with `admin` only while that is the one account;
  with more, the field starts empty (the browser remembers the last name
  used here) and says which account is the founding one. (#450)

- **Backups carry the accounts.** An export with secrets holds every
  account as it is, password and second factor included; one without holds
  the roster alone (name, role, groups), each account to be given a password
  by an admin after a restore. A restore adds the accounts the instance
  lacks and never changes or removes one it already has, the admin's
  credential included. (#423)

- **Webhook emails can link back into Seerr.** Each service under
  Settings → Monitoring → Inbound webhooks now has an **Application URL**
  beside its webhook URL. A Seerr event's email gets an *Open in Seerr*
  button leading there (Seerr sends no address with its events, so those
  emails had only the TMDB link), and a Sonarr or Radarr event falls back
  to it when the event carries no address, as it doesn't until the app's
  own Application URL is set. The push and chat channels get the same
  link, and the preview beside the setting shows it as you type. Empty by
  default, so existing configs and backups are unaffected. (#352)

- **Webhook bursts still waiting when CtrlCenter restarts are sent once it
  is back.** A burst held for its window — a season import, a run of
  requests — was dropped with the process; a restart or an update in the
  middle of one lost the notification. What is waiting is now kept in
  `webhook-digest.json` beside the config, read back when the server
  starts, and sent when it was due, and events arriving after the restart
  join it as before. (#351)

### Changed

- **The corner menu offers the Admin portal and the Monitor to admins
  only.** A visitor or a member no longer sees two entries that would only
  send them to the sign-in form or straight back; a visitor has *Sign in*
  there instead.

- **Two Seerr instances on one relay URL keep their bursts apart.** A Seerr
  event names no instance, so two Seerr servers posting to the same webhook
  URL were merged into one digest. Each one's Application URL under
  Settings → Monitoring → Inbound webhooks now tells them apart; with none
  saved, nothing changes. (#351)

### Fixed

- **The plain design is always one click away in the theme builder.** On a
  site whose default theme carries a tune, calmer or dimmer scene effects or
  its own status colors, "Reset to the design", the sliders back at 100%,
  "Reset to the scene", "Full" motion and "Reset to standard" all snapped
  back to the site's values, a just-applied theme showed "· modified" at once
  and Revert did nothing. Each of those now clears the part outright, a
  site theme or saved theme lands exactly as designed (what it doesn't carry
  is cleared, not left to the site's), and the page loads the same way it
  was left, with no flash under "themes only". That includes a theme's
  scene: one a visitor picks runs its scene as designed rather than under
  the site's calmer or dimmer setting. Reset theme still returns to the
  site's. (#395)

- **Renaming a site theme no longer unpins it.** Boards, the day & night
  schedule and visitors' "themes only" choices used to name the theme, so a
  rename in Settings → Themes quietly unpinned the boards, turned the
  schedule phase off and dropped visitors' picks. They now refer to the
  theme itself, so it can be renamed freely; pins, schedules and choices
  saved before this keep working as they are. (#395)

- **Turning the day & night schedule off no longer flashes the phase's
  theme on every load.** The switch is read with the first paint, so the
  site's usual theme shows from the start; the site's "Nothing" theming
  policy applies to it too, and Reset all settings clears it. A pinned or
  scheduled theme without fonts of its own now keeps the site's light-mode
  and heading fonts, as applying it yourself does. (#395)

- **Changing the accent recolours the animated scenes at once.** Starfield,
  Rain and the other particle scenes kept the old accent until the window
  was resized. Reduce motion also reaches further: the storm lightning on
  the weather page and the pulsing status dots go still under it and under a
  theme's Still level, and every scene reacts when the system's reduced
  motion setting changes while the page is open. (#395)

- **The theme builder's "Card opacity" runs from clear glass to a solid
  card.** The slider used to scale how much of the text color is mixed into
  a card's fill, so it brightened a card on a dark theme and greyed it on a
  light one, while the scene behind showed through exactly as before, and on
  the opaque designs it changed nothing you could call opacity. Now at 0% a
  card is clear: no tint, no texture and no frost, so the scene or wallpaper
  behind it shows through as it is. At 100% every design looks as it did,
  with "Blur" still setting the frost on its own, and by 300% the card is
  solid, in a card colour a shade apart from the page. (#444)

- **"Scene glow" has a visible effect on every design and scene.** The
  slider could only dim the backdrop, and on the default Glass design it
  already sat at the maximum, so raising it did nothing; on Flat, Minimal,
  Bold, Paper and Stripe it did nothing at all, and the canvas scenes
  (Starfield, Rain, …) never read it. It now dims the scene below 100% and
  leaves the design untouched at 100%. Above it the scene comes to full
  strength, brightening and saturating, every glow scene scales its own
  light with the knob, and the knob goes to 300%. (#445)

- **Duplicating a theme with a long name no longer freezes the page.** In
  Settings → Themes, duplicating a theme with a name of 40 characters, or a
  name of 36 or more twice, hung the browser tab. The copy's name now makes
  room for its number within the 40-character limit, so "Copy 2" and "Copy 3"
  work at any length. A name one character short of the limit also no longer
  gets a copy that looks just like it. (#458)

- **The header card keeps the clock beside the weather on a 13-inch
  laptop.** On a 1280-pixel-wide window, a screen at 250% scaling, the
  stock card is a few pixels under the width at which the two sat side by
  side, so the clock dropped under the weather. The card now pairs them
  from a narrower width, with slightly tighter spacing there, and never
  clips either. (#453)

- **Undo during a drag no longer splits the drag in two.** Pressing Ctrl+Z
  in the layout editor while an edge resize was in progress took back the
  part already dragged, and the rest of the resize then counted as a
  separate change, so one resize took two presses to undo and the first of
  them also reverted something older. On a touch screen, a second finger
  tapping the Undo or Redo button did the same. Undo and Redo, the hotkeys
  and the buttons alike, now wait until the drag, the held stepper or the
  card move is over. (#424, #432)

- **The sign-in form no longer hangs when CtrlCenter can't be reached.**
  If the server was restarting or the connection dropped when you pressed
  *Sign in*, the button stayed on "Signing in…" until the page was reloaded.
  The form now says it couldn't reach CtrlCenter and can be sent again. (#462)

- **One bad search bang in a hand-edited config no longer takes every page
  down.** A `bangs` entry that wasn't a key and a URL, or a `bangs` value that
  wasn't a list at all, made every page fail to load, the sign-in page
  included. The bad entry is now skipped. In the same way, a countdown, world
  clocks or system stats widget with one malformed row keeps its title and its
  other rows instead of disappearing. (#459)

- **A 2.x config with more feed cards than fit no longer locks every widget
  save.** CtrlCenter holds at most 8 RSS feed cards (and 20 API widgets), but
  a hand-edited 2.x file with more was upgraded as it was, after which every
  widget save — an edit in the layout editor or in Settings → Widgets —
  failed until enough were deleted, with nothing saying why. The upgrade
  banner and the log now name the widgets past the limit, and such a list
  saves as long as the save doesn't add another of that kind, so you can
  edit it and trim it down; adding one more is still refused with a message
  naming the limit. (#426)

- **A 2.x config with more than 64 widgets in all no longer locks every
  widget save either.** CtrlCenter holds at most 64 widgets, but a
  hand-edited 2.x file with more — fifty-odd feed cards, say — was upgraded
  as it was, after which every widget save failed with a bare "too big" and
  nothing named the limit. As with a list past the feed-card limit, the
  upgrade banner and the log now name the widgets past it, and the list
  saves as long as the save doesn't add a widget, so you can edit it and
  trim it down; adding one is refused with a message naming the limit.
  (#438)

- **One malformed character code no longer breaks a whole RSS feed.** A
  feed with a numeric character reference that names no character, such as
  `&#x110000;`, showed as "Couldn't connect" and none of its items appeared.
  That one character now shows as a replacement mark, and the rest of the feed
  reads as normal. (#460)

- **A huge Portainer log tail shows its end instead of "Response too large".**
  A container whose last 200 log lines ran past 4 MB — one writing enormous
  lines — was refused outright since 3.0.1, where it used to show the last
  256 KB. The tail is now read as it streams and only its last 256 KB are
  kept, so the end of any tail shows, however much the container writes, and
  the app never holds more than that in memory. A tail still running past
  32 MB is refused as before, so a stream that never ends can't hold the
  request. (#427)

- **The uptime history still shows from a read-only volume.** With the
  history database on a volume the app can't write to, the status pages
  started out empty after every restart: the file held the history, but the
  app only ever opened it for writing, and when that failed it ran on from
  memory. It now reads the saved history from the file anyway, keeps new
  readings in memory and keeps trying to write them, so the pages show the
  saved history along with what has been checked since, and the log says the
  history is read-only rather than unavailable. (#428)

- **A season upgrade is one notification, not two.** Sonarr posts a delete
  for the file each upgrade replaces beside the import, so an upgraded
  season arrived as "Sonarr deleted 8 episodes of The Bear" next to "Sonarr
  upgraded 8 episodes of The Bear". The delete now goes with the import,
  which already says what it replaced; a delete whose import never arrives
  still goes out on its own, and a manual delete is still its own news.
  (#351)

- **A daily series is named by its air dates, not episode codes.** Sonarr
  numbers a daily series' episodes by year and order (S2026E274), so a
  burst of them was summed up with a code range that means nothing to a
  reader, and each episode was listed by that code — `S2026E271 "Day 1"`.
  The notification and the email now range over the air dates instead —
  "Sonarr imported 7 episodes of The Daily Show (2026-10-01 - 2026-10-07)",
  or the one date when they all aired the same day — and each episode reads
  `2026-10-01 "Day 1"`, the way Sonarr names the file, in a single event's
  report and in a digest alike. An episode with no air date yet keeps its
  code and leaves the range out rather than wrong. (#351)

- **Upgrades say Upgraded.** A run of imports that each replaced an
  existing file was labelled Imported, as a burst mixing new files and
  upgrades still is; one made of nothing but upgrades now reads "Sonarr
  upgraded 6 episodes of The Bear", in the email's subject and label too. A
  single season pack that replaced its files says Upgraded as well, as a
  single upgraded episode always did. (#351)

- **Long relayed notifications reach Discord.** Discord takes at most 2,000
  characters in a message and refuses a longer one, so a relayed notification
  whose text ran past that — a digest of many titles behind a long link, say
  — never arrived at all. The text is now cut to fit, ending in an ellipsis,
  and the link stays whole. (#425)

- **A long Telegram message with a long link arrives instead of being
  refused.** The text of a relayed notification was cut to leave room for
  its link, but a link near the 2,048-character bound could still carry the
  whole message past Telegram's 4,096-character cap, and Telegram then
  dropped it whole. The text now makes room for the whole link, as it does
  on Discord, and only a link too long to leave any room is cut with it.
  The cuts made as an event is read — a name, a title, an overview — could
  also end in the middle of an emoji; they now land between characters.
  (#441)

- **A service named with an "@everyone" can't page a Discord channel from an
  uptime alert.** Down and recovery alerts to a Discord webhook now carry the
  same no-mentions setting and 2,000-character cut as relayed notifications,
  so a mention in a service's name shows as plain text and an alert too long
  for Discord is cut to fit instead of refused. The text cuts for Telegram,
  Gotify, Pushover and Apprise also land between characters now, so a long
  message never ends in half an emoji. (#433)

- **A backup exported without secrets keeps the inbound webhooks'
  Application URLs and subject prefix.** The whole inbound-webhook section
  counted as secret, so an export without secrets blanked each service's
  Application URL and the email subject prefix along with its token, and a
  backup restored on another instance lost them for nothing. Only the tokens
  are secret: a file without secrets still leaves them out (and a restore
  onto this instance still fills them back in), while the rest of the
  section now goes in as written. (#437)

- **A screen reader hears which set a theme-builder tile belongs to, and
  which channel a Send test is for.** The design, font, heading-font, palette
  and theme tiles in the theme builder are now named groups, announced with
  the heading over them ("Palettes", "Your themes"), as the scene rows and
  wallpaper patterns already were. In Settings → Monitoring → Alerts, each
  channel's Send test button is named for its channel ("Send test from
  Chat"). Two channels with no name and the same service, two webhooks say,
  are numbered by their place in the list ("Send test from Webhook 2",
  "Remove Webhook 2"), as are their Send sample buttons under Inbound
  webhooks, so no two controls sound alike. Nothing visible changes. (#350,
  #434)

### Security

- **A calendar widget without a password no longer shows another widget's
  private events.** When two calendar widgets used the same address, one with
  a username and password and one without, the one without could show the
  private calendar's events for several minutes after the other had loaded
  them. Each set of credentials now has its own copy, and a widget without
  any gets only what the calendar shows without signing in. (#461)

- **Next.js and nodemailer updated past their latest advisories.** 3.0.1
  shipped Next.js 16.4.3, and seven advisories against it were fixed in
  16.4.5. None of them reaches
  CtrlCenter: the image optimizer is switched off, and the app has no Edge
  routes, no `use cache` functions and no route that passes a fetched
  response through unchanged. The image now carries Next.js 16.4.6 all the
  same, so a dependency audit of it comes back clean. nodemailer's fix for
  alert email addresses that could be delivered to a different domain than
  the one they name comes along, with the routine minor updates. (#499)

## [3.0.1] - 2026-11-01

### Changed

- **Clearer words on what a backup holds.** The export dialog, the API widget
  editor and the Help page now say that an API widget's address and request
  body go into a backup as written, so a token belongs in a header or a
  `${NAME}` reference. The Help page's Backup card also matches the export
  dialog again: a default export leaves credentials out. (#408)
- **The first-visit location lookup is documented and can be turned off.**
  With the weather widget on, a visitor's browser asks ipwho.is for a rough
  location from their IP address the first time they open the dashboard, so
  the weather starts out local. The README, the Help page and SECURITY.md now
  say so, and Settings → Widgets → Weather has a switch to turn it off, in
  which case everyone starts at the site's default location. (#404)

### Fixed

- **The uptime history no longer piles up in memory while its database is
  unavailable.** On a read-only volume, a full disk or a file locked at
  start-up, the poller kept every unsaved reading forever and logged a warning
  every minute (43,000 readings and 1,440 lines after a day with 30 services).
  It now keeps only the 90 minutes the database would hold anyway, warns once
  an hour, and once the database can be opened it loads the saved history
  first and then writes, so a restart that found the file briefly locked no
  longer loses the history for the rest of the run or overwrites the current
  hour's counts with the few checks since boot. (#401)
- **Checks run on time.** A check could land a few milliseconds short of its
  interval and then wait a whole extra minute, so a 1-minute check sometimes
  ran every 2 minutes, and every 1-minute check skipped the first regular
  tick after start-up. (#401)
- **The 30d and 90d timelines show real calendar days.** Their bars were
  rolling 24- and 72-hour spans labelled with the date they started on, so an
  outage at 8 in the morning of the 12th showed under the 11th, and the
  screen-reader summary repeated it. The bars are now your calendar days, in
  your time zone, with today as the last bar; a bar covering several days
  (the 90d strip's) says so, as "Oct 10 – 12". (#401)
- **Relayed notifications can't page your whole chat.** Text relayed from an
  inbound webhook — including a Seerr user's issue report or comment — was
  posted to Discord and Slack as written, so an "@everyone" or "<!channel>"
  in it rang the whole channel and a masked link rendered. Discord now gets
  the text with mentions switched off, and Slack gets it escaped so it shows
  as written. (#401)
- **Long bookmark categories survive the upgrade from 2.x.** A bookmark
  category longer than 60 characters became a group the dashboard then
  dropped, so its bookmarks appeared under a bare id and the first save of
  the groups list lost the name for good. The upgrade now shortens such a
  name to fit, keeping two that then read the same apart. It also makes
  groups of at most 100 categories: any past that are named in the upgrade
  banner and the log, and their bookmarks stay listed under the category's
  id until you move them into a group. (#403)
- **Import says what it can't keep.** Restoring a backup quietly dropped a
  board, widget, group or integration whose entry it couldn't read (an
  integration id with a space in it, say), and accepted more feed cards or
  API widgets than any save allows, after which every widget save failed
  until some were deleted. Import now refuses such a file with a message
  naming the entry or the limit, and changes nothing. (#403)
- **Number fields keep what you type.** The API widget's thresholds, gauge
  size and refresh interval, the weather coordinates and the other number
  fields in Settings re-read the value on every keystroke, so `0.8` turned
  into 8, `-5` into 5, `30` into 150 in a field whose minimum is 15, and a
  longitude typed over the old one came out as a number the save then
  rejected. The fields now leave the text alone while you type, say which
  range they take when a value falls outside it, and move an out-of-range
  value to the nearest limit only once you leave the field. (#397)
- **Escape during a drag no longer closes the layout editor.** Pressing
  Escape while moving a card cancelled the move but also left edit mode and
  threw away the undo history, and during an edge resize it could leave the
  editor silently unable to save anything else until the page was reloaded.
  Escape now only cancels the drag. Undo also skips a step that changed
  nothing (End on a card already at full width, say) instead of discarding
  what Redo could restore, and undoing a widget you have just added from the
  palette puts it in the tray rather than making it vanish until a reload.
  (#400)
- **The page keeps up with the theme builder and with an OS light/dark
  switch.** "Build a palette from this accent" used to leave the page on the
  old colors under the new status colors, while the pickers showed the new
  palette, until the next change or a reload. And in the default "system"
  appearance mode, an OS switch between light and dark painted the theme the
  page had loaded with: a design changed in the builder since then, a pinned
  board's theme or the day/night phase was painted over, with the scene
  staying on the current one. Both now paint the look that's current. (#394)
- **Builds no longer depend on Google Fonts.** The twelve selectable fonts
  were downloaded from Google every time the app was built, and an odd
  response from Google could fail a build outright, the release build
  included. The faces now come bundled with the source instead, so a build
  needs no network for them. Nothing changes for visitors: their browsers
  were already served the fonts from this site. (#412)
- **Two admin tabs no longer overwrite each other's widgets, integrations and
  boards.** Settings → Widgets, Settings → Integrations, Settings → Layout
  and the layout editor's board menu saved their whole lists from the copy
  loaded with the page, so a widget added in the layout editor was deleted
  by the next unrelated edit in Settings, an in-place edit was reverted, and
  a board renamed in one tab could delete a board another tab had just
  created or set it back to public. Each form now saves only what it
  changed. (#396)
- **Merging or deleting a group no longer leaves widgets pointing at it.**
  After merging two groups, an Applications or Bookmarks widget filtered to
  the merged-away group kept the old filter in the open Settings tab, so a
  later edit emptied the card, and a merge made from the Bookmarks tab could
  recreate the old group as a ghost on the next app save. The merge now moves
  the widget filters everywhere at once, and a group that a widget is
  filtered to counts as in use, so it can't be deleted out from under the
  widget. (#398)
- **A UniFi controller on a self-signed certificate can no longer freeze its
  tile.** With *Allow self-signed certificate* on, a controller that kept
  sending its reply a few bytes at a time, or dropped the connection partway
  through, was never given up on: the tile then showed stale data for good,
  and until a first reply came in, the Monitor page and any board with that
  tile waited with it. The request now has the same six-second limit as every
  other integration, reply included, and a connection that drops mid-reply
  counts as a failed check. (#402)
- **Portainer's log tail is bounded before it is read.** A container's last
  200 log lines were read into memory in full before the size limit applied,
  so a container writing enormous lines could have the app buffer all of it.
  The tail is now read under the same 4 MB limit as every other integration
  reply, and one over it reports "Response too large". (#402)
- **A mistyped integration address no longer puts its key in the server
  log.** An address that looks right but isn't one, such as
  `http://192.168.1.300:8181`, used to fail only inside the request, whose
  error message quoted the whole address, an `apikey=` in it included. Such an
  address is now refused with "Set a valid http(s) URL" before any request is
  made, and the error for any other address that won't parse no longer repeats
  it. (#402)
- **Admin paper cuts.** When your admin session ends or idles out while
  you're editing, the next save now asks you to sign in again right there
  and then saves, instead of showing "Unauthorized" in a corner and losing
  the edits on reload. Deleting an uploaded icon asks first (and its ✕ is
  reachable by keyboard and on touch screens), regenerating an inbound
  webhook token asks first, a failed reorder of apps or bookmarks says so
  and puts the order back, an edit still pending when you leave the admin is
  no longer dropped when it is large, and the first-run setup now shows its
  messages. (#399)

### Security

- **Next.js, nodemailer and zod updated past their published advisories.**
  3.0.0 shipped Next.js 16.4.0, and three advisories against it, two rated
  critical, were published on 2026-10-22. None of them reaches CtrlCenter: the
  image optimizer is switched off, and the app has no Server Actions and no
  `use cache` functions. The image now carries Next.js 16.4.3 all the same,
  so a dependency audit of it comes back clean. nodemailer's address-parser
  fixes and zod's memory-use fix come along, with the routine minor updates.
  (#422)
- **A hostile or broken RSS feed can no longer stall the server.** The feed
  reader's tag matching backtracked badly on crafted input: a feed of eighty
  thousand unclosed `<item>` tags took seconds to give up on, and one at the
  3 MB size cap would have frozen every page, status check and alert for
  minutes. Feeds, and the web pages checked for feed links, are now scanned
  in a single pass, a parse stops after 200 entries, and a feed that fails to
  load isn't fetched again for a minute. (#393)
- **Sign-in throttling closes the gaps a patient attacker could use.** An
  IPv6 client is now counted by its /64 block, so rotating through the
  addresses of one allotment no longer earns a fresh budget each time. Wrong
  authentication codes are counted across every address, and after twenty in
  five minutes code checks pause for a while and your Security channels hear
  about it, since only someone who already has the password can get that
  far. The current-password check when changing the password is throttled and
  logged like a confirmation. Repeated notices of one kind go out at most
  every ten minutes, and a flood of failures from many addresses folds into
  one audit-log line instead of pushing older entries out. (#392)
- **Two-factor admins are no longer locked out by their own sign-ins.** A
  sign-in or confirmation with a code was charged twice against the throttle
  and refunded once, so four quick sign-ins locked the account for five
  minutes and raised a false lockout alert. Signing out over HTTPS now also
  clears the cookie from the browser, not just the session on the server.
  (#392)
- **A shared theme link asks before it applies.** Opening a
  `/settings#theme=<code>` link used to apply the theme and save it to your
  browser at once. A code can carry a wallpaper hosted anywhere, and once
  saved that image loads on every page, so whoever hosts it sees each of your
  visits. The link now says what it would apply, names any wallpaper host
  that isn't this site's, and changes nothing until you accept. (#413)
- **Config backups are made private on start.** 3.0.0 began writing
  `config.yaml` and its backups readable only by the app's own user, but a
  file made before that kept its old permissions until it was next rewritten,
  and the 2.x rollback copy never is. Every start now tightens the config,
  its backups, the session and security-log files and the upgrade notice to
  owner-only. (#408)
- **A stolen session can no longer read your stored credentials.** The admin
  page and its APIs used to carry every stored password, key and token to
  the browser, so a session cookie taken more than ten minutes after sign-in
  could read them all from the forms. The forms now show a placeholder for
  each stored credential and keep it unless you type a new one or clear the
  field; the Test buttons still work with what is stored. Reading an
  inbound-webhook token back asks for your password, like an export with
  secrets, and is logged. Silencing a Security alert channel and lengthening
  the idle timeout ask for the password too, and a session used from an
  address other than the one it signed in from is announced on your
  Security channels and in Settings → Security, once per address.
  SECURITY.md's wording is back to what 3.0.0 had promised. (#382)
- **Alert deliveries follow a redirect only on the same host.** Gotify sends
  its app token in a header, and a redirect to another host used to carry it
  along, so a Gotify address that answers with a 307 or 308 pointing elsewhere
  handed the token to that host. Alert channels now follow a redirect only
  within the host you saved, as integration requests already do, and a
  refused one shows up as the channel's result in *Send test*. A channel that
  relied on a redirect to another host needs its address updated to the final
  one. (#402)

## [3.0.0] - 2026-10-16

### Added

- **Boards: more than one dashboard.** Add boards in Settings →
  Layout (a Media board, an Infra board…), each with its own arrangement of
  widgets and its own address, `/b/<name>`. The first board is still the
  home page. Rename, reorder and delete them there, and *Arrange* opens one
  in the layout editor. A board set to *Only me* is private: signed-out
  visitors get a "not found" page and never see it in their menu. In a
  hand-edited config, a visibility other than `public` or `private` keeps
  the board private. Switch boards from the floating corner menu, or with
  the `1`–`9`, `[` and `]` keys. Widgets are shared, so one notes card can
  sit on two boards. Your current layout becomes the home board on upgrade.
  (#298, #388)
- **Groups and tags for apps and bookmarks.** Apps can belong to a
  group and carry tags, and an Applications widget can show one group or
  tag, or leave out (or show only) your private apps, so a board can have
  separate "Media" and "Infra" cards. Bookmark categories are now groups too,
  shared with apps: rename and reorder them from the Bookmarks tab or
  Settings → Layout → Groups, and a Bookmarks widget can show one group.
  Tick several apps to move them to a group or tag them at once. Search also
  matches app tags. On upgrade your categories become groups in the same
  order, and "Group private apps separately" becomes a second Applications
  widget showing only private apps. (#299)
- **Any number of each integration.** The Monitor's connections are
  now a list: add a 4K Sonarr beside an HD one, or a Portainer per host, each
  with its own name, tile and detail page. Any credential can be written as
  `${ENV_VAR}` to read it from the environment instead of the config file.
  Your existing integrations come through unchanged (same Monitor addresses),
  and the old `CTRLCENTER_SONARR_KEY`-style variables keep working for them.
  (#300)
- **Integration tiles on boards.** Any service from Settings →
  Integrations can sit on a board as a tile, the same one the Monitor page
  shows (Settings → Widgets → Integration tiles). Tiles are yours alone
  unless you set one to Everyone, and then visitors see only counts and
  states — never names, titles, hosts, users or error messages. (#301)
- **API widgets.** Show values from any JSON endpoint — a NAS, a
  router, a home-automation hub, your own script — as a single stat, a gauge,
  label/value rows or a list (Settings → Widgets → API widgets). Point each
  value at its place in the response with a JSONPath such as
  `$.pool.used_pct`; *Test* shows the raw response beside what the widget
  would show. Add headers or a POST body, keep tokens in the environment with
  `${NAME}` references, tint a stat or gauge with warning and critical
  thresholds, and pick how often it refreshes. Widgets are yours alone unless
  you set one to Everyone, and then visitors see only the values you picked
  out — never the URL, headers or the rest of the response. (#302)
- **Add and set up widgets right on the page.** The layout editor's
  *Add widget* lists every kind of widget with a line on what it shows; pick
  one and it lands after the selected card with its settings open beside the
  page (a sheet from the bottom on a phone), saved as you type, so a new
  notes card or feed is one step instead of a trip to Settings and back.
  *Configure* on a selected card, or on its chip in the tray, opens the same
  settings for a widget already there, and Settings → Widgets gains an *Edit
  in place* link for each one. *Remove widget* at the foot of those
  settings deletes a widget for good, off every board, after a confirmation
  that names the boards it's on. A *Board* menu in the editor switches between
  boards' editors, renames or reorders the current board, sets who can open
  it, deletes it, and starts a new one. (#303, #318)
- **Resize from any corner.** In edit mode every corner of a card takes a
  diagonal drag for width and height together, not just the bottom-right
  one. Pull a corner away from the card to grow it. (#343)
- **Icons for boards, icons and colors for groups.** Give a board an
  icon in Settings → Layout → Boards and it shows beside the board's name in
  the corner menu and the page links (on a phone, in place of the name).
  Give a group an icon and a color in Settings → Layout → Groups and they
  mark its bookmark card's heading and its apps' group tags. Colors come
  from a small palette that stays readable in light and dark mode. The icon
  picker also takes a pasted image address, and offers *No icon* to clear
  one. (#316)
- **First-run setup.** A new install now opens on a short guided
  setup after you first sign in: where you are (search a city or use your
  browser's location), your time zone and units; your first apps, pasted as a
  list of addresses, with optional examples; status checks and an alert
  webhook; and a theme. Skip any step, or the whole thing, and change it all
  later in Settings. It appears only while the dashboard has no apps and no
  bookmarks, and never again once finished or skipped — an upgraded install
  goes straight to the admin page. (#304)
- **Sessions you can see and end.** Settings → Security lists every browser
  the portal is signed in on — which device, from where, when it signed in
  and was last seen — with a way to end any one of them, and a *Sign out
  everywhere else* button for after using a shared device. (#365)
- **An idle timeout for admin sessions.** A session unused for a day ends on
  its own; *Sign out after* in Settings → Security sets it anywhere from an
  hour to a week. Every session still ends seven days after it signed in.
  (#365)
- **A security checklist.** Settings → Security opens with what the app can
  see of your deployment — two-factor authentication, where the password
  comes from, whether sign-ins arrive over HTTPS and through the proxy you
  configured (a direct sign-in can be told from a proxied one when the app
  runs from the Docker image), the session secret, dashboard actions, the
  idle timeout — each row green, amber or red with the fix. The red rows
  are also logged when the server starts. The first-run setup gains a step
  that offers two-factor authentication. (#367, #383)
- **A record of sign-ins and security changes.** Settings → Security lists
  recent activity — sign-ins and failed attempts, sign-outs, sessions
  ended, password and two-factor changes, confirmations, exports with
  secrets, credential edits and dashboard actions — with when, from which
  address and which browser. Kept for 90 days in `security-events.jsonl`
  beside `config.yaml`; never a password or code. (#368)
- **Security notifications through your alert channels.** A sign-in from
  an address not seen in a month, the login throttle locking an address
  out, two-factor authentication turned off, the password changed, and
  dashboard actions turned on now go out through every alert channel with
  *Security* on (on for every channel; turn it off per channel in
  Settings → Monitoring). (#368)
- **Export without secrets.** *Export* now asks what to include: by default
  the file leaves out integration passwords and keys, calendar addresses
  and credentials, email credentials and webhook tokens, and restoring it
  onto this instance keeps the ones already stored. Tick *Include secrets*
  for a full backup; that asks for your password first. (#366, #380)
- **One notification for a whole season.** Inbound webhooks that arrive in a
  burst — Sonarr importing a season, Radarr grabbing several movies, a run
  of Seerr requests — now go out as one message once the burst goes quiet,
  with the episodes listed and the title carrying a range like
  `S04E01-E08`. *Settings → Monitoring → Inbound webhooks → Group bursts
  for* sets the wait (a minute by default); Off keeps one message per
  event. Health issues, updates, failed downloads and a sender's Test are
  never held, and the relay now accepts larger bursts. (#346)
- **Group a busy minute into one notification.** Inbound webhooks grouped
  only like events: a season import was one message, but the grab before
  it, the files it replaced and a Radarr grab in the same minute each
  arrived on their own. *Group together*, beside *Group bursts for* in
  Settings → Monitoring → Inbound webhooks, now chooses what a burst holds:
  like events, as before; everything one app posts in the window — "Sonarr:
  3 updates", each on its own line with its own facts in the email; or
  everything every service posts — "Sonarr and Radarr: 4 updates". The
  preview gains *A busy minute* to show what that looks like. (#359)
- **See webhook notifications before they arrive.** *Settings → Monitoring
  → Inbound webhooks* now has an *Email report* block — switch the poster,
  the facts table and the synopsis on or off, and set a subject prefix for
  your mail rules — and a live preview that renders a sample Sonarr, Radarr
  or Seerr event as the email, in light and dark mode, and as the one-liner
  the push channels get, updating as you type. Each channel that takes
  inbound webhooks gets a *Send sample* button, like the uptime *Send
  test*. (#347)
- **A theme gallery you curate.** The admin Themes tab now holds the
  whole list visitors pick from: add themes of your own, duplicate one as a
  starting point, hide any built-in from visitors, and drag (or use the
  arrows) to reorder; each card previews the theme as visitors will see it,
  in its own design, scene, colours and fonts, for light and dark. A theme
  can give light mode its own design and scene. From the theme builder, an
  admin can add a saved theme to the gallery in one tap. Existing edits to
  built-in themes carry over unchanged. (#334)
- **A theme builder that shows its work.** A live miniature of the
  dashboard (greeting, an app card, buttons and text at every level) sits
  beside the builder's tabs, and above them on a phone, where the real page
  is off-screen while you edit. Theme and palette tiles now mark the one in
  use, and theme tiles draw their design over their scene instead of a
  colour bar. Once you tweak a theme, the builder says what it's based on
  and offers to revert. (#328)
- **Fine-tune any design.** The theme builder's new *Tune* tab puts
  six sliders over the design you chose: corner radius, border weight,
  blur, shadow depth, card opacity and the scene glow, each as a percentage
  of the design's own value, so 100% everywhere is the design as drawn and
  any design stays the recipe underneath. Tuned per light and dark theme,
  saved with your themes, carried by export and import, and promoted with
  a saved theme to the site default. Admins can also give a built-in theme
  its own tune in the Themes tab. (#326)
- **Scene intensity, motion and a None scene.** The theme builder's
  Scene tab gains an intensity slider (how strongly the backdrop shows) and a
  motion choice for each theme: full, calm (half speed, half the work) or
  still. A new *None* scene is a plain surface with no backdrop. Saved with
  your themes and promoted with them. Preferences gains a *Motion* switch:
  *Reduced* stills the scene and the surface animations in this browser
  whatever the theme says, like the system setting does. (#327)
- **Heading fonts and density.** The theme builder's Font tab gains
  a separate face for titles and section headings (or the body font), and
  a density choice: compact, comfortable or spacious, which tightens or
  loosens every padding and gap without changing text sizes. Both are per
  light and dark theme, saved with your themes, and promotable to the site
  default, which also gets a heading font and density in Settings →
  General. A built-in theme can now carry a body and heading font of its
  own (Themes tab); the ones that don't leave your choice alone. (#330)
- **Status colors are part of the theme.** The green, red, amber and
  blue of status dots, errors, warnings, badges and notices are now theme
  tokens, so a theme can carry its own up, down, warning and info colours
  per light and dark mode: pick them in the builder's Colors tab, save them
  with your themes, share them in codes, and promote them to the site
  default; built-in themes may carry their own. Nothing changes until you
  do: the standard colours stay exactly as they were. (#331)
- **A palette from one colour.** In the builder's Colors tab, *Build
  a palette from this accent* derives everything else from the accent you
  chose: surfaces tinted toward its hue, ink, a second accent stop (an
  analogous hue, or a complementary one) and the four status colours, for
  both light and dark, each fitted so text reads at 7:1, accents at 3:1 and
  status colours at 4.5:1 on their surface. Then tweak anything. (#332)
- **Wallpapers.** A photo can sit behind the scene: in the builder's
  Scene tab, give it a web address, then blur it, dim it toward the page
  colour and choose how it fits (fill, fit or tile), per light and dark
  theme. It is saved with your themes and shared in codes. Admins can
  upload a wallpaper (PNG, JPEG or WebP, up to 4 MB) there, set one as the
  site default in Settings → General, and give a built-in theme one in the
  Themes tab. (#333)
- **Manage uploaded wallpapers.** Settings → General lists every wallpaper
  uploaded to the site, says which theme uses it, and deletes the ones you
  no longer need. (#339)
- **Bundled backgrounds.** Five patterns ship with the app and sit in a
  *Bundled* row wherever a wallpaper is chosen (the builder's Scene tab,
  Settings → General and the Themes tab): Linen, Hatch, Honeycomb, Grain
  and a Vignette that darkens the corners. Pick one and it is there, with
  no address or upload needed; blur, dim and fit still apply, and it is
  saved in themes and share codes like any wallpaper. They are not uploads,
  so *Uploaded wallpapers* does not list them. (#348)
- **Seven new scenes.** Topography, a still map of nested contour lines;
  Snow, round flakes drifting down in three depths on a shared gust; Embers,
  sparks lifting off the base and fading as they climb; Bokeh, out-of-focus
  discs of light drifting by; Beams, diagonal bars of light sweeping slowly;
  Bubbles, rings rising, wobbling and popping; and Glyphs, terminal glyphs
  raining down and catching the accent as they fall. Each recolours with
  your palette and follows the intensity and motion controls, and the
  scenes that never move (Peaks, Blueprint, Topography) now say *Still* in
  the picker. (#348)
- **Four new themes.** *Hearth*, amber to ember over rising sparks on the
  Emboss surface; *Alpine*, frost and pine under falling snow, pressed into
  the page by Carve; *Atelier*, a studio's paper, graphite, ochre and
  vermilion with hand-drawn Sketch outlines over still contour lines on the
  bundled Linen background, the first built-in theme with a wallpaper; and
  *Terminal*, green-on-black phosphor, the Console panel over glyph rain in
  JetBrains Mono. Each reads in light and dark and clears the same contrast
  checks as every other built-in. (#348)
- **Share a theme as a code.** *Copy as code* in the theme builder
  puts the current look on the clipboard as a short text code; *Paste a
  code* in another browser applies it and saves it to that browser's
  themes. A link of the form `/settings#theme=<code>` does the same when
  opened. Codes carry both modes, the fine-tune and the scene effects, and
  a code from a newer version still lands. (#329)
- **Decide how much visitors can theme.** *Visitors can change* in
  Settings → General: everything (as before), the site's themes and the
  light/dark mode only, or nothing — the site theme is final, for kiosks,
  wall tablets and shared screens. A browser customized before the policy
  changed falls back at once, before the first paint. Signed-in admins are
  never limited. (#335)
- **A day theme and a night theme.** *Day & night schedule* in
  Settings → General switches the site between two gallery themes by time
  of day: at sunrise and sunset, worked out for the weather location with
  no network, or at fixed times in the site's time zone, each with its own
  appearance mode if you like. The first paint is already right, and an
  open page switches on time without a reload. Visitors' own choices still
  win, and a *Day & night theme* switch in their Settings keeps the usual
  theme instead. (#336)
- **A theme per board.** Pin one of the site's themes on a board, in
  Settings → Layout → Boards or from the editor's Board menu, so an Infra
  board can be Circuit while the home board stays as it is. It paints from
  the first byte, follows you between boards and stays on its board: the
  rest of the site keeps its own theme and day/night schedule. Visitors'
  own choices still apply over it. (#337, #385)
- **An upgrade note in the help.** The help page explains what the 3.0
  upgrade did with a 2.x config, where the backup is and how to roll back,
  and now also covers two-factor authentication, the Reduced motion
  preference and what a backup carries. (#360)
- **Screenshots in the README.** The dashboard, the theme builder, the
  layout editor, the status and weather pages and the admin portal, with
  the feature list brought up to date for 3.0. (#361)

### Changed

- **Upgrading from 2.x.** Your `config.yaml` is converted to the 3.0
  shape on first start, keeping your comments (but those on the settings
  that move, which stay in the backup): the home page layout becomes the
  first board, each widget becomes its own item in `widgets:`, bookmark
  categories become groups, connected services become a list under
  `integrations:`, and an alert webhook or email set up before 2.13's
  channel list becomes the list's first entries, sending as before. The
  2.x file is kept beside it as `config.v2.bak.yaml` and never overwritten:
  if a different copy from an earlier upgrade (a release candidate you
  rolled back from, say) already has that name, it's left alone and this
  upgrade's copy is saved as `config.v2.bak.YYYY-MM-DD.yaml`. The log says
  what was converted and which file to restore, and /admin shows a one-time
  banner with the same summary. 2.x can't read a 3.0 config — to roll back,
  restore that backup as `config.yaml` and run the `:2.13` image. The
  README's "Upgrading to 3.0" section has the details. (#306, #320, #386)
- **Every widget can appear any number of times.** Each widget on the
  home page is now its own item with its own content: two notes cards, a
  calendar per person, a feed per topic. In Settings → Widgets each kind
  lists its widgets, with *Add*, *Remove*, and an *On the home page* switch
  for each. Your configuration is upgraded automatically on first start
  and the home page looks exactly as before. (#297)
- Feed cards and calendars no longer have a separate on/off switch: whether
  one shows is the same *On the home page* switch (or the layout editor) as
  every other widget, and one you had switched off comes through hidden.
  The calendar page shows every calendar on a board you can open, merged. The
  `CTRLCENTER_CALDAV_PASS` variable keeps applying to your existing
  calendar, and only to it. (#297)
- **Drag cards to move and resize them.** Grab a card anywhere to move
  it, with a mouse or by touch (press and hold first, so swiping still
  scrolls). The page shows where everything will land before you let go,
  scrolls when you reach the top or bottom, and Esc cancels. Drag a card
  onto the tray to hide it, or a hidden widget from the tray to exactly
  where you want it. Resize from the right edge, the bottom edge or the new
  corner handle: the 24 columns show while you change a width, heights snap
  to 20px steps and back to automatic near the content's own height, and
  the size shows beside the pointer instead of over the card. A drag is one
  undo step, and saving waits until you let go. (#312)
- **A calmer layout editor.** The editor now shows the page exactly as
  visitors see it, each card outlined with its name, instead of a strip of
  controls on every card that changed their heights. Click a card to select
  it: its controls appear in one small toolbar above it (on a phone, in the
  bar at the bottom). With the keyboard, Tab to a card, press Enter, then use
  the arrow keys to move it and Shift with the arrow keys to resize it; Esc
  deselects. (#313)
- **Four designs now look like themselves in light mode.** Console, Sketch,
  Minimal and Outline were told apart on the dark surface by hairlines,
  dashes and glows that all but vanished on the pale one. In light mode,
  Minimal is now a borderless flat slab, Outline draws a heavier outline in
  the accent, Sketch gets a firmer pencil line with a second offset stroke
  on a paper-white wash, and Console shows its scanlines and a firmer frame
  around its accent rule. Sketch's corners are now a little uneven in both
  modes, like a hand-drawn rectangle. (#308)
- **A tidier Scene tab.** The theme builder's Scene tab opens on the scene
  in use — its intensity, motion and a way to turn it off, always in view —
  then lists the scenes in rows by kind (light, sky, water, land, lines)
  instead of one long grid, and the wallpaper block leads with *None* and
  the bundled patterns before the box for an image of your own, with blur,
  dim and fit below once there is one. The same wallpaper order applies in
  Settings → General and the Themes tab. Each group of tiles is named for
  assistive tech. (#358)
- **Seerr, by its new name.** Overseerr and Jellyseerr merged into Seerr, and
  the inbound-webhook settings, the help page and the example config now
  call it that. An Overseerr or Jellyseerr install from before the merge
  keeps working with the same webhook URL. (#342)
- **Webhook emails are now a report.** An event relayed from Sonarr, Radarr
  or Seerr arrives with a short subject — `[Sonarr] Imported: The Bear
  S04E03-E04` — and a body that shows the title, the poster, the facts
  (quality, size, release group, indexer, requester…), the message and a
  button back into the app, in light and dark mode. Other alert channels
  keep their one-line summary. (#345)

### Removed

- Compatibility with very old saved data that the 3.0 upgrade settles for
  good. A theme override from before 1.9 keeps working: the upgrade gives it
  the key newer ones have. A theme naming a scene retired in 1.4 goes back to
  Aurora. A visitor's design, scene or font choice saved by 1.x (before light
  and dark were chosen separately) is no longer read, so they see the site
  default until they choose again. An old link to the admin's
  "announcement" settings section opens General. (#305)

### Fixed

- **Admin tabs.** Switching between the admin tabs no longer shows an old
  copy of your apps and bookmarks: an app added, edited or removed is listed
  as it is now when you come back, and Settings sees it straight away (its
  app filters, tags and group counts). Settings and Themes also keep your
  place and any edits in progress across a switch, and Settings' theme
  pickers show a theme renamed or recoloured in Themes. Before, editing an
  app from the old list could undo a change made since. (#317)
- **Notes headings.** A note's headings now follow on from its card's
  title, so one that starts with `##` no longer skips a heading level for
  screen readers.
- **Layout editor undo.** Ctrl+Z now takes back one action at a time: a
  resize drag or a held − / + button is one step however long it takes, and
  showing a widget and then resizing it are two. **Redo** is new: the Redo
  button, Ctrl+Shift+Z or Ctrl+Y. (#314)
- **Layout editor tray.** *Show* now scrolls to the widget, outlines it
  for a moment and moves focus there, instead of seeming to do nothing when
  the widget lands far up the page. A widget that's empty can be hidden again
  from the tray (it used to have no button), says it will appear once it has
  content, and its hint about what to add is no longer cut off. (#315)
- **Resizing a widget no longer scrolls the page to the top.** In edit
  mode, selecting or resizing a card below the fold — with the steppers,
  the arrow keys or a drag of an edge — jumped the page to the top on every
  step. The page now stays where it is. (#341)
- **Card shadows in sized widgets.** A widget given an explicit height
  clipped everything to its square cell, cutting its cards' shadows flat — a
  hard line under the last row of apps, a header card with its drop shadow
  sliced off. The heading now stays put and the content scrolls inside the
  card itself; app, favorite and bookmark grids scroll in a box with room
  for their shadows and a soft fade where a row is cut off (on Glass, Aero,
  Frost and Gradient, a clean cut at the padded edge, so their tiles keep
  their blur); centered widgets clip a gap's width outside the cell.
  (#353, #356)
- **Sized header cards keep their shadow in Safari.** A greeting, header
  card, clock, weather or status widget at an explicit height clips inside a
  box that stands a gap's width off the cell, in every browser; Safari,
  which has no clip margin, had cut the card's shadow flat at the cell's
  bottom edge. (#354)
- **Scroll a sized card from the keyboard.** A Notes, System stats or
  Countdown card cut short of its content can now be reached with Tab and
  scrolled with the arrow keys in every browser, Safari included: while it
  overflows, the card is a named region in the Tab order, with a visible
  focus ring. A card whose content fits, or one with links inside, gains no
  extra stop. (#355)
- **Accent buttons stay readable with any accent.** The text on an accent
  button (Save theme, the selected option's tick, today in the calendar) is
  now black or white by measured contrast against the colour it sits on.
  Before, a bright start colour with a darker end colour got white text:
  on the Forest, Monokai and Mariana looks it fell to under 2:1. The
  greeting's accent mark also deepens on the light surface like the scenes
  do, instead of washing out. (#321)
- **Secondary text keeps its contrast on every palette.** The dimmer text
  (hints, descriptions, timestamps) was tuned to pass 4.5:1 only on the
  default colours; on Everforest, Tokyo, Nord, Catppuccin and others it fell
  under. Each look now sets its own lift so the dimmest common step reads at
  4.5:1 on that look's cards. Everforest's light-mode ink is a step deeper
  for the same reason. The smoke check in CI renders the home page under
  every built-in theme and palette, in both modes, so a new look can't ship
  under the line. (#322)
- **The corner menu is in a sensible order.** Monitor sat between Settings
  and Admin portal; it now sits with the pages (after Calendar), and the
  menu ends with Help, Settings and Admin portal. (#374)
- **Two-factor authentication in Settings stays up to date.** After you
  turn it on, Settings → Security no longer goes back to offering *Enable*
  when you switch sections, and *Allow actions from the dashboard* unlocks
  straight away instead of after a reload. Setting up two-factor
  authentication while it's already on is now refused: before, doing that
  quietly replaced your authenticator and recovery codes, so the ones you'd
  saved stopped working. To move to a new authenticator, turn it off first.
  Its setup dialog, and the one for a new password, now open over the whole
  page instead of inside their cards, where the next card could cover
  their buttons. (#384, #409)
- **Two ways a single setting could take pages down.** A dismissible
  announcement no longer sends every page to the error screen for visitors
  whose browser blocks site data; for them, dismissing it lasts until the
  next page. A countdown date that doesn't exist, like `2026-13-01` in a
  hand-edited config, no longer breaks its board: that row is left out and
  the date is cleared. (#390)
- **Alerts no longer go missing, fire for an outage that has ended, or stay
  muted.**
  - With the default of two failed checks before an alert, a restart
    between the first failure and the second, such as a container update,
    used to swallow the down alert. When the app came back, only "recovered"
    went out. Now a restart picks up the count where it was.
  - An app with a long timeout and retries could make one round of checks
    overrun the next. Its late results could then reopen an outage that had
    already ended, and alert for it. One round now finishes before the next
    begins.
  - A maintenance window whose end is before its start, like an overnight
    window entered as 11 pm to 1 am on the same date, or whose end can't be
    read, held its apps' alerts and kept their downtime out of uptime for
    good. It now counts as over, and Settings → Announcements warns about
    it. (#391)
- **A card made taller than its content now gets taller.** Dragging a
  Notes, Calendar, RSS feed, Countdown, World clocks or System stats card's
  bottom edge down only grew its outline in the layout editor, and the card
  stayed its content's height with empty space below. It now fills the
  height you set, on the board as in the editor. A card made shorter than
  its content still scrolls. (#411)

### Security

- **Sensitive changes ask for your password again.** Changing the password,
  turning two-factor authentication on or off, editing an integration's
  address or credentials or turning its actions on, changing an API
  widget's address, headers or body, a calendar's address or sign-in or an
  email channel's mail server, exporting with secrets, restoring a backup,
  and the destructive dashboard actions (delete, stop, restart, decline)
  now need the password — and the authenticator code when the second
  factor is on — to have been confirmed in the last ten minutes. Signing in
  counts; after that a *Confirm it's you* dialog asks once (in the layout
  editor too) and the change goes through. A session someone else got hold
  of can no longer lock you out, take a backup with your credentials or
  send a secret from the environment to a server of its own, and
  `${ADMIN_PASSWORD}` and `${SESSION_SECRET}` can't be referenced from a
  widget or an integration at all. (#366, #378)
- **Dashboard actions need two-factor authentication.** *Allow actions from
  the dashboard* can only be turned on once the second factor is, every
  action checks it again on the server, and turning two-factor
  authentication off turns actions off with it. (#367)
- **Signing out now ends the session.** Signing out used to only clear the
  cookie: a copy of it taken beforehand kept working for up to seven days.
  The server now keeps a record of each session, kept in `sessions.json`
  beside `config.yaml`, and a session that was signed out, ended from the
  list or left idle stops working at once. Sessions signed in before this
  release sign in again once. (#365)
- **The session cookie is bound to the host over HTTPS.** It now carries
  the `__Host-` prefix when the portal is reached over HTTPS, so a cookie
  set by another host, path or over plain HTTP can't stand in for it.
  Plain-HTTP deployments keep working with the bare name. Sessions signed
  in before this release sign in again once. (#369)
- **Opt-in HSTS.** Set `HSTS=1` to have the app send
  `Strict-Transport-Security` on HTTPS responses, for a reverse proxy that
  doesn't add it itself. (#369)
- **Longer lockouts for repeated wrong passwords.** Five wrong attempts
  from one address still lock it out for five minutes; each further
  lockout lasts twice as long, up to an hour, until a sign-in succeeds.
  Confirming your password for a sensitive change is throttled the same
  way. (#369)
- **A new password must be at least 12 characters**, and can't be the
  current one or the container's `ADMIN_PASSWORD`. Existing passwords are
  not affected. (#369)
- **Monitor actions reach only the container or torrent you picked.** A
  crafted request could steer a Portainer start, or the log viewer, to
  other parts of the Docker API — pruning volumes, or reading a container's
  settings and secrets — or make one qBittorrent pause or delete act on
  every torrent. Actions and logs now accept only a real container id or
  torrent hash. (#379)
- **Signing in can't send you to another site.** A sign-in link with a
  disguised `?next=` address (a hidden tab or line break in it) could take
  you to another website once you'd signed in. Sign-in now continues only
  to a page on your own dashboard, and to the admin portal otherwise. (#23)
- **Your config files are private to the app.** `config.yaml`,
  `config.yaml.bak` and the 2.x backup hold your password hash, two-factor
  secret and service keys. They're now readable only by the account
  CtrlCenter runs as (mode 600), where before every account on the host
  could read them and a `chmod` you set was undone by the next save. Saves
  are also flushed to disk before they replace the file, and an empty
  `config.yaml` no longer overwrites the last `config.yaml.bak`. Use `sudo`
  to read them on the host. (#386)
- **A public board sends visitors only what each widget shows.** In the
  3.0 release candidates, a public board's page carried each widget's full
  settings: a calendar's address (such as a Google "secret address" or a
  share link), feed URLs and the system stats widget's disk paths. 2.x
  never sent them, and 3.0.0 doesn't either. If you ran a release candidate
  with a private calendar address on a public board, reset that address
  (in Google Calendar, *Reset* the secret address) and paste in the new
  one. (#380)
- **A calendar event can no longer take the dashboard down.** A recurring
  event with an absurd repeat interval in a calendar you subscribe to could
  stall the whole server — pages, status checks and alerts — or make every
  page showing that calendar fail to load, and long-running series cost
  seconds of work on every page view. Anyone who can add an event to that
  calendar could do it. Repeats now stay within sensible bounds, an event
  that can't be worked out is left off instead of breaking the rest of the
  calendar, and working out a calendar's repeats takes milliseconds. (#381)
- **Integrations no longer follow a redirect to another host.** A service
  that redirected elsewhere, such as a Sonarr behind a sign-in proxy or a
  LAN address that forwards to a public name, used to receive the request
  again at the new host, with its API key, any API widget headers, and a
  qBittorrent or UniFi sign-in. Now only a redirect on the same host (or an
  upgrade to https) is followed. Anything else shows "Redirected to another
  host — check the URL"; save the address the service ends up at. (#389)

## [2.13.0] - 2026-10-09

### Added

- **Check settings per app.** Under *Advanced check settings* in an app's
  form you can give it its own check interval, a longer timeout for a slow
  service (the default is still 5 seconds), and a few quick retries so a brief
  blip doesn't paint the timeline red or set off an alert. Leave them blank to
  use the defaults. (#292)
- **Choose which apps are monitored.** A new *Monitor this app* switch in the
  app form turns status checks off for things that don't need watching — no
  status dot, no status-page row, no alerts — and back on without losing
  their history. Every app stays monitored unless you switch it off. When you
  add an app, its check method now follows the address you type: a bare
  `host:22` gets a TCP check and port 53 a DNS check, until you pick one
  yourself. (#296)
- **JSON query checks.** A new check method fetches a JSON endpoint and
  checks one field — `$.status == "ok"`, `$.queue.depth < 50`, or just
  `$.healthy` — so an app whose health endpoint answers but reports a
  problem counts as down. (#294)
- **Push (heartbeat) checks** for cron jobs, backups and anything else that
  runs on a schedule. The app gets a secret URL that the job calls each time
  it runs (`curl -fsS <url>` is enough); when a run is missed, the app counts
  as down and alerts fire like for any other outage. Set the app's interval to
  how often the job runs. The URL is shown in the app form and never on a
  public page. (#294)
- **TLS certificate checks.** A new check method reads a site's certificate
  and warns a set number of days before it expires (14 by default) — the
  app's dot turns amber and the status page says how long is left — then
  counts as down once it has expired. Any HTTPS check can watch its
  certificate the same way, from *Certificate warning* under Advanced.
  (#294)
- **Alert channels.** Alerts can now go to any number of channels, and
  besides webhooks and email there are **Telegram**, **Gotify**,
  **Pushover** and **Apprise** (an Apprise API server reaches dozens more
  services). Each channel picks which events it sends (downs, recoveries,
  inbound webhook events) and for which apps, and has its own *Send test*
  button. Your existing webhook and email alerts keep working as they are;
  *Move into the channel list* in Settings turns them into channels you can
  filter. (#291)
- **Maintenance windows.** A maintenance announcement on the status page can
  now name the apps it covers. While it runs, their alerts are held, and
  downtime shows as *Under maintenance* in blue on the dashboard and status
  pages, with the time marked in blue on the timeline and left out of the
  uptime figures. An app still down when the window ends alerts as usual.
  (#293)
- **Status badges and a status feed.** Every monitored app has a
  shields-style SVG badge at `/api/status/badge/<id>.svg` showing whether
  it's up, or with `?type=uptime` / `?type=response` its uptime or response
  time over a range. The status page also has an Atom feed of outages, with
  your incident notes, and announcements at `/status/feed.xml`. Private apps
  stay out of both for signed-out visitors. (#295)
- **Warning alerts.** When an app starts warning, for instance a certificate
  about to expire, its alert channels now hear about it, with a reminder once
  a day while it lasts and a note when it clears. Each channel can switch
  warnings off. (#310)

### Fixed

- **Export keeps your incident notes.** Notes you wrote on outages live with
  the uptime history rather than the config, so exporting and importing to
  move hosts used to lose them. Export now bundles each noted outage, and
  Import restores it. (#309)
- Clearing an app's TCP or DNS port in the admin portal now actually removes
  it, rather than keeping the old one. (#292)
- The home page's service-status link now presents its visible text to
  screen readers and voice control, so "Uptime & outages" can be spoken to
  open it. (#294)
- The kind label on status page announcements ("Maintenance", "Incident",
  "Notice") is now readable in light mode. (#293)

## [2.12.0] - 2026-10-09

### Changed

- **Safer rollbacks.** If you go back to an older version after an upgrade
  has updated your config, CtrlCenter now refuses to load the newer file and
  says why — restore the backup or upgrade again — instead of quietly dropping
  the settings it doesn't understand. Importing a backup from a newer version
  explains the same thing. (#288)
- **Quieter background tabs.** The dashboard, Status, Weather and Monitor
  pages stop checking for updates while their tab is hidden and catch up as
  soon as you come back to it, so a dashboard left open in the background no
  longer keeps polling your server and the weather API. (#286)
- **Each app is checked once per interval.** The status dots on the
  dashboard now show the same background checks as the status page and its
  history, instead of probing every app a second time on their own 30-second
  schedule. The "Uptime check interval" in Settings now sets how fresh the
  dots are too. An app you've just added or edited is checked straight away.
  (#278)
- **Uptime history is stored in a database.** The history now lives in
  `status-history.db` (SQLite, built into Node) beside your config, and each
  check adds a few rows instead of rewriting 90 days of history to disk.
  Your existing history is carried over automatically the first time the new
  version starts. The old `status-history.json` is left untouched so you can
  still go back to an earlier version, and you can delete it once you're
  happy. If the history file is ever damaged, it's set aside and a fresh one
  is started instead of the checks failing. (#278)

### Fixed

- **Saving from the admin portal keeps your config.yaml comments.** Editing
  settings, apps or bookmarks in the UI used to rewrite the whole file, which
  threw away your comments and formatting and filled it with every default
  value. Now only what you changed is written: comments, key order and
  quoting stay as you left them, and settings you never set stay out of the
  file. A file using YAML anchors or merge keys is still written out in full,
  since editing it in place could change other parts that share them. (#279)

## [2.11.0] - 2026-10-09

### Added

- **Undo for deletes in the admin portal.** Deleting an app or bookmark shows
  an Undo button for a few seconds; it brings the item back exactly where it
  was, with its uptime history and favorites intact. (#307)
- **Smoother admin setup.** Widget cards in Settings (Notes, Countdown, World
  clocks, System stats) have their own "show on the home page" switch, so you
  no longer have to visit the layout editor just to turn one on. App and
  bookmark URLs accept a bare address like `plex.local:32400` and add the
  `http://` for you. The app form says when status checks are switched off,
  and the Monitor page's "Set up" buttons open that service's settings
  directly. (#277)

### Changed

- **Pages load about five times lighter.** A first visit to the dashboard
  downloaded around 1.8 MB, mostly an icon index and every selectable font.
  It now fetches only the icon details it needs and only the font in use,
  bringing a cold load to roughly 350 KB — noticeably faster on phones and
  slow connections. (#276)
- **Better keyboard navigation.** Everything you can Tab to now shows a clear
  focus ring, a "Skip to content" link comes first on every page, and each
  app card is a single Tab stop — press **P** on a focused card to pin or
  unpin it. While you search, the match that Enter will open is outlined, and
  the search box shows its **/** shortcut. Screen readers get proper page
  landmarks and heading order in the admin portal. (#274)
- **Layout polish.** The corner menu button no longer covers the end of a page,
  and its menu is opaque instead of see-through. The Settings page groups its
  fields without gaps and keeps "Reset all settings" apart from them. A
  service's status page shows the full address being checked. Bold scenes
  like Horizon and Rays are softened in light mode so card text stays clear.
  The Help page opens with a table of contents linking to every section, and
  the menu labels the status page "Status", matching the rest of the site.
  (#277)

### Fixed

- **The home page weather shows a moon at night.** The header card used the
  daytime icon around the clock; it now matches the /weather page. White
  weather icons (clouds, fog, snow) also stay visible in light mode. (#270)
- **A clear message when no admin password is set.** A fresh install without
  `ADMIN_PASSWORD` used to show a normal sign-in form that rejected every
  password. The sign-in page now explains what to set, and the server log
  says so at startup. (#275)
- **The delete confirmation is readable in light mode** and names what you're
  deleting ("Delete “Plex”?"). For destructive actions it now starts on
  Cancel, so a reflexive Enter backs out instead of deleting. (#269)
- **Edit layout works on phones.** The editing toolbar is now a bar along the
  bottom of the screen with Done and Undo always in reach (it used to grow
  into a circle that ran off-screen), each widget shows a single row of
  controls, and the page no longer scrolls sideways while editing. On large
  screens the toolbar stays on one line. (#271)
- **The admin portal fits a phone screen.** The Applications and Bookmarks
  lists no longer scroll sideways, an "Add" button at the top jumps to the
  form, and tapping Edit brings the form into view. The selected admin tab
  stays visible, the header buttons sit in a tidy grid, and the page links
  at the top of every page fit on one line. (#272)
- **Text is easier to read in light mode.** Secondary text, error and warning
  messages, and status labels now meet the WCAG AA contrast standard across
  all designs, in both light and dark mode, and Delete buttons no longer look
  disabled. A service that's down shows a hollow ring instead of a solid dot,
  so up and down are distinguishable without relying on color. (#273)
- **Signing in successfully no longer counts toward the login limit.** Only
  wrong passwords and codes do, so signing in a few times in a row can't lock
  you out. (#277)
## [2.10.1] - 2026-10-09

### Security

- **The login limit works without a reverse proxy.** When CtrlCenter is
  reached directly (`TRUSTED_PROXY_HOPS=0`), the Docker image now limits
  sign-in attempts per visitor by their actual connection, instead of one
  shared limit — so someone guessing passwords can no longer lock you out of
  your own dashboard, and can't dodge the limit by faking their address.
  (#257)

## [2.10.0] - 2026-10-07

### Added

- **Friendlier "page not found" and error pages.** A mistyped address now gets
  a proper page in your theme with a way back to the dashboard, and an
  unexpected error — including a config file that can't be read — shows a
  clear message with a retry button instead of a bare browser-style error.
  (#264)

### Changed

- **The Docker image now runs on Node.js 24** (the current long-term-support
  release), on a base image pinned by digest so every rebuild of a version is
  identical. The image also carries its own health check, so `docker run` and
  orchestrators see it without extra config; the example compose file drops
  its copy and adds `no-new-privileges`. (#258)

### Fixed

- **An open Settings tab no longer undoes changes made elsewhere.** Settings
  now saves only what you changed in it, so a layout arranged on the home
  page, a theme from the theme builder, or a reordered bookmark category stays
  put even if Settings was open in another tab at the time. (#261)
- **Uptime history forgets deleted services.** Their history is no longer kept
  (and rewritten) indefinitely, and history that can't be saved — a full disk,
  say — is now reported in the logs instead of silently. Several open
  dashboards also no longer multiply the status checks sent to your services.
  (#262)

### Security

- **Admin pages and APIs now check your sign-in themselves.** Next.js 16.2.9
  had an advisory (GHSA-6gpp-xcg3-4w24) that could let requests skip the layer
  that checks the admin session. Some admin endpoints — including the config
  export, settings, and app/bookmark changes — and the admin pages relied on
  that layer alone. They now verify the session in every request as well, so
  they stay protected even if that layer is ever bypassed. Upgrading is
  strongly recommended. (#248)
- **Updated Next.js to 16.4.0 and refreshed dependencies.** This picks up fixes
  for the advisory above and other Next.js advisories, the image libraries'
  (libvips/libheif/librsvg) vulnerabilities, and advisories in the email
  (nodemailer) and YAML libraries. (#209, #224)
- **Turned off Next.js's built-in image optimizer.** CtrlCenter never used it,
  and it has had its own security advisories, so it's no longer served at all.
- **Local Docker builds no longer copy your config into the image.** If you
  build the image yourself from a checkout you've also run locally, your
  `config/` folder (with the password hash and integration credentials) is now
  excluded. The published images were never affected.
- **Admin changes must come from CtrlCenter's own pages.** A page on another
  site — including another service on the same domain — can no longer make
  changes, sign you in, or sign you out using your admin session. If saving
  in the admin starts failing with "Unauthorized" behind a reverse proxy
  served over plain HTTP, make the proxy pass the original `Host` header (or
  set `X-Forwarded-Host`). (#252)
- **"Test connection" no longer sends credentials kept in environment
  variables to a URL you've just typed.** An integration key or password set
  through a `CTRLCENTER_*` variable is only used for that service's saved URL;
  testing any other URL uses just what's in the form. (#253)
- **Sessions are signed with a random secret by default.** If you don't set
  `SESSION_SECRET`, CtrlCenter now generates one on first start and keeps it in
  your config folder, instead of deriving it from `ADMIN_PASSWORD`. You'll be
  signed out once after upgrading. (#254)
- **Two-factor codes work only once.** A code that's already been used can't
  be used again, and a recovery code can't be spent by two sign-ins at the
  same moment. (#255)
- **Alert emails only link web addresses.** A link in a webhook-triggered
  email is clickable only if it's an http(s) address; anything else is shown
  as plain text. (#256)

## [2.9.0] - 2026-07-25

### Added

- **Inbound webhooks — your media apps can push events to CtrlCenter.** Sonarr,
  Radarr, and Overseerr / Jellyseerr can now POST events the moment they happen —
  a grab, an import, a request awaiting approval, a health issue — and CtrlCenter
  relays them straight out through your existing alert channels (Discord, Slack,
  ntfy, a generic webhook, or email). Turn it on under **Settings → Alerts →
  Inbound webhooks**, enable a service, and paste its URL into that app's webhook
  connection. Each service has its own token in the URL, which you can regenerate
  if it ever leaks. (#204)

### Changed

- **The Portainer detail page opens on real container detail.** When container
  actions are on, it auto-expands the first environment instead of leaving you a
  wall of collapsed rows to click through. (#234)

### Fixed

- **Portainer log tails no longer show stray characters on very large logs.** The
  viewer now trims the tail on whole decoded lines rather than raw bytes, so a
  huge log can't leave Docker frame-header bytes at the start of a line. (#218)

## [2.8.7] - 2026-07-25

### Changed

- **The Monitor follows your theme again.** The fixed heads-up-display skin from
  2.8.6 is gone; the Monitor's tiles and panels now take on your chosen design
  and accent like the rest of the app. You can still get the instrument-panel
  look — pick a design such as Cyber or Console with a cyan accent — or keep it
  clean with Glass. (#236)

### Fixed

- **Monitor health alerts stack vertically.** When something needs attention,
  each alert — a failing drive, an offline service — gets its own line instead
  of being crammed into one comma-separated line that ran off the edge. (#236)
- **Removed a stray fade at the bottom of the Monitor page.** (#236)

## [2.8.6] - 2026-07-24

### Changed

- **The Monitor gets an instrument-panel look.** The Monitor and its per-service
  pages are reskinned as a cockpit of glowing, chamfered "tech-panel" tiles on a
  faint grid, with section rails, a warning-triangle alert banner, and crisp
  technical labels — the same information and layout, a sharper heads-up-display
  feel. It follows your accent colour, so it re-tints with your theme. (#235)

## [2.8.5] - 2026-07-24

### Changed

- **Every Monitor service page opens on the same tidy header and fills the
  width.** Click a tile on the Monitor and its detail page now leads with a live
  status pill — Live, Stale, or Offline, with how long ago it last refreshed.
  Its content lays out in columns that use the whole width instead of one thin
  list with each row's details flung to the far edge: Upcoming beside Recent on
  Sonarr and Radarr, what's playing beside recent history on Tautulli, protection
  stats beside the query-activity chart on AdGuard, and the UniFi devices, Seerr
  requests, and TrueNAS apps in two columns. The Monitor page itself gains the
  same "updated moments ago" read, so the whole dashboard shares one freshness
  signal. (#233)

## [2.8.4] - 2026-07-24

### Added

- **See your UniFi devices on the Monitor page.** The UniFi detail page now lists
  your access points, switches, and gateway — each with whether it's online, how
  many clients it's serving, and its uptime (offline gear first) — instead of
  only echoing the health counts. (#231)

### Changed

- **Sort qBittorrent torrents by status.** The qBittorrent detail page gains a
  sort control: group all your downloading torrents together, then stalled,
  seeding, and paused, or sort by name or progress. (#231)
- **Alerts are easier to spot.** TrueNAS alerts now lead its detail page with
  clear Critical/Warning badges instead of sitting below the whole app list, and
  when the Monitor reads "Attention needed" it names the actual alerts and any
  offline services rather than a reassuring service count. (#231, #232)
- **At-a-glance tidy-ups.** Seerr shows "processing" instead of "downloading" for
  requests still being handled (one may still be searching, not yet downloading);
  the TrueNAS tile drops its confusing per-pool bars (the ring already shows
  capacity); and a service you aren't using, like Portainer, collapses to a
  compact chip again instead of claiming a full slot. (#232)

## [2.8.3] - 2026-07-24

### Changed

- **The at-a-glance media tiles now show what you actually care about.** Seerr no
  longer leads with a "pending" count (useless when requests auto-approve) —
  it shows what's downloading and the most recent request instead. Sonarr and
  Radarr swap their "upcoming" calendar for recent activity: how much was grabbed
  this week, the latest grab, and a 7-day cadence strip. The Media section is now
  laid out as a tidy 3 + 2 (Seerr, Radarr, Sonarr, then Tautulli, qBittorrent)
  and sits below Network and Storage, so your infrastructure leads the page. (#228)
- **The TrueNAS tile is more informative, and its detail page lists every app.**
  The at-a-glance tile now shows running vs. total apps and a capacity bar for
  each pool (not just the fullest), and the detail page no longer stops at eight
  apps. Hosts with many apps that previously showed only a handful (or none at
  all, when the larger response tripped a size limit) now list their full
  roster. (#229)

## [2.8.2] - 2026-07-24

### Added

- **The TrueNAS detail page now lists every container.** Each app expands to show
  its containers with a status dot (running, exited, or transitional) and image,
  instead of only a container count — so you can see exactly what's up or down
  without opening the TrueNAS UI. The at-a-glance TrueNAS tile also shows total
  free space alongside pool count. Still strictly read-only. (#227)

### Changed

- **The Monitor at-a-glance tiles are more consistent and informative.** Every
  tile now earns its visual: services with a real proportion (qBittorrent,
  Tautulli, AdGuard, capacity, containers) keep a ring gauge, while count-based
  services get a purposeful mini-visual instead of a plain ring — Sonarr and
  Radarr show a next-7-days strip of what's coming, and Seerr shows a
  pending/processing/available breakdown. qBittorrent moves to the end of the
  Media row so downloads no longer lead the section, and status wording is
  capitalized consistently. (#226)

## [2.8.1] - 2026-07-24

### Added

- **Service detail pages now show history and trends, not just the current
  state.** Open a service from the Monitor page to see more of its story:
  AdGuard Home gets a trend chart of query volume and blocked queries across its
  stats window; Tautulli lists what was recently watched, by whom, and when (and
  whether it was a transcode); and Sonarr and Radarr show a fuller feed of recent
  grabs and imports. It all comes from each service's own data — nothing new is
  stored. (#223)

### Changed

- **The Monitor page is now a proper instrument dashboard.** Each service on the
  at-a-glance page is a compact "dial": a ring gauge with a headline reading and
  a few live stats beside it, instead of a single number. You now see, at a
  glance, qBittorrent's up/down speeds and what's downloading, the next episode
  or movie and when it lands, who's watching what on Plex, your wifi/wired client
  split and internet latency, per-pool storage capacity, running vs. stopped
  containers, and a small trend line of AdGuard's DNS query volume. The ring
  turns red only for real trouble — a nearly full pool, an unhealthy container, a
  downed internet link — so problems stand out without the page ever looking
  alarming. (#225)

## [2.8.0] - 2026-07-24

### Added

- **See your TrueNAS apps on the Monitor page.** TrueNAS now surfaces the apps
  running on its Docker engine (TrueNAS SCALE Electric Eel / Fangtooth and
  newer): the Monitor page shows an at-a-glance apps summary, and the TrueNAS
  detail page lists every app with a status dot (running, stopped, crashed, or
  deploying), its container count, and an "update" badge when a newer version is
  available. Stopped and crashed apps sort to the top so problems stand out.
  It's read-only, so you can keep an eye on your containers without also opening
  Portainer. (#220)

### Changed

- **The Monitor page is now an at-a-glance dashboard, and every service opens
  its own detail page.** The grid of separate cards has been replaced by one
  cohesive surface — a system-health summary above domain-grouped clusters
  (Media, Network, Storage & Containers), where each service is a compact tile
  showing its headline stat and a status dot. Click any service to open a
  dedicated detail page with its full information: qBittorrent lists every
  torrent with session and all-time transfer totals, Sonarr and Radarr show
  their complete upcoming and recent queues, TrueNAS its full apps list, and so
  on. Services you're using grow to fill the space while unused ones stay
  quietly dimmed, so the page looks deliberate whether one service or all nine
  are connected, and it reflows cleanly to phone width. Service controls for
  qBittorrent, Seerr, and Portainer now live on each service's detail page.
  (#222, #221, #219)

## [2.7.0] - 2026-07-24

### Changed

- **The Monitor page is now a cohesive command center.** The admin Monitor page
  has been redesigned from a plain grid of cards into a single, deliberate
  instrument panel. A system-health bar across the top summarizes everything at
  a glance — how many services are live, stale, offline, turned off, or not yet
  set up, plus activity like active downloads, streams, and storage alerts —
  above a fixed “bento” of tiles, one per service. Every service always keeps
  its place: one that’s disabled, unreachable, or not yet connected shows a
  calm, on-brand tile in that spot (clearly off, a quiet offline notice, or an
  inviting “Connect” prompt) instead of leaving a hole, so the page looks
  intentional whether you’ve connected a single integration or all nine. The
  whole layout reflows cleanly down to phone width, making it a genuine
  home-screen control center. (#208, #206)

## [2.6.0] - 2026-07-23

### Added

- **Control qBittorrent from the Monitor page.** Each torrent on the
  qBittorrent card gains Pause/Resume and Delete buttons. Deleting asks first
  and makes the choice explicit — remove the torrent but keep its files, or
  delete the data too. Actions are off by default: turn on “Allow actions from
  the dashboard” for qBittorrent in Settings → Integrations to enable them. The
  card stays read-only until you do, actions require an admin sign-in, and every
  one is logged on the server. (#201)
- **Approve or deny Seerr requests from the Monitor page.** Pending requests on
  the Seerr card gain Approve and Deny buttons; denying asks first. Like every
  action, it’s off until you turn on “Allow actions from the dashboard” for
  Seerr in Settings → Integrations, needs an admin sign-in, and is logged. (#202)
- **Start, stop, and restart Portainer containers, and read their logs.** Expand
  an environment on the Portainer card to list its containers; each can be
  started, stopped, or restarted (stop and restart ask first), and “Logs” opens
  a read-only, capped tail of its output — no shell, no console. Off until you
  turn on “Allow actions from the dashboard” for Portainer in Settings →
  Integrations; admin-only and logged. (#203)

## [2.5.1] - 2026-07-23

### Changed

- **The qBittorrent card polls more efficiently.** It now uses qBittorrent's
  incremental sync API — fetching the full torrent list once and only the
  changes on each refresh after that — so a large instance (thousands of
  torrents) no longer re-downloads and re-parses its whole list every 30
  seconds. Small setups behave exactly as before. (#210)
- **Quicker Monitor updates after back-to-back settings edits.** The Monitor
  page's snapshot cache no longer forces a redundant blocking refetch when a
  connection is edited twice in quick succession. (#211)

### Fixed

- **The Settings "test" buttons match the app's button style.** The Test
  connection, Test feed, and Send test alert buttons now use the shared button
  recipe, so their corners follow your theme (square or pill) like every other
  button instead of a fixed rounded shape. (#213)

## [2.5.0] - 2026-07-23

### Added

- **Opt-in two-factor authentication for the admin.** Turn on TOTP in
  Settings → Security: scan the QR code with any authenticator app (or enter
  the secret by hand), confirm a code, and save the one-time recovery codes.
  Sign-in then asks for a 6-digit code after your password; a recovery code
  works if you lose your device. Strictly optional — password-only setups are
  unchanged — and disabling it requires a current code. (#198)

### Security

- **Integration-layer security review (#199).** Reviewed the read-only
  integration layer before any write-capable actions ship: the admin-only
  boundary is enforced twice over (proxy prefix and in-route session check),
  snapshots carry no URLs or credentials, and secrets never reach logs or
  public surfaces. As defense in depth, the public config now fully
  neutralizes every integration — blanking URLs/credentials and forcing the
  enabled flags off — so no public page can reveal even which integrations are
  configured.

## [2.4.1] - 2026-07-22

### Fixed

- **The qBittorrent card works with qBittorrent 5.2 and later.** qBittorrent
  5.2 renamed its WebUI session cookie (from `SID` to `QBT_SID_<port>`), which
  the card didn't recognize — so it captured no session and every refresh
  failed with a 403. It now reads the new cookie name (and still the old one),
  so 5.2+ instances connect. (#217)

## [2.4.0] - 2026-07-22

### Fixed

- **The qBittorrent card works when the WebUI bypasses authentication.** With
  qBittorrent's "Bypass authentication for clients on localhost" (or for
  whitelisted subnets) enabled, a successful login returns no session cookie —
  which the card was misreading as "Login succeeded but no session cookie came
  back". It now connects without one. (#216)

### Added

- **AdGuard Home on the Monitor page.** Connect AdGuard Home
  (Settings → Integrations) and the private Monitor dashboard shows whether
  protection is on, DNS query volume and blocked share over the stats window,
  and the most blocked domains — read-only, admins only. The password can
  live in the `CTRLCENTER_ADGUARD_PASS` environment variable instead of the
  config file. (#192)
- **Tautulli on the Monitor page.** Connect Tautulli and the Monitor
  dashboard shows who's watching Plex right now: stream count, total
  bandwidth, and each session's progress and whether it's a direct play or a
  transcode. The API key can live in `CTRLCENTER_TAUTULLI_KEY`. (#195)
- **Seerr on the Monitor page.** Connect Seerr (the merged successor to
  Overseerr and Jellyseerr) and the Monitor dashboard shows the pending
  request count and the most recent requests — title, who asked, and where
  each stands (pending, approved, downloading, or available). The API key can
  live in `CTRLCENTER_SEERR_KEY`. (#196)
- **Portainer on the Monitor page.** Connect Portainer and the Monitor
  dashboard shows container states — running, stopped, and unhealthy — across
  every environment it manages, the health signal for the self-hosted apps
  that expose no API of their own. The API key can live in
  `CTRLCENTER_PORTAINER_KEY`. (#197)
- **TrueNAS on the Monitor page.** Connect TrueNAS SCALE and the Monitor
  dashboard shows each pool's health and capacity and the active alerts
  (SMART failures, replication problems, and the like). Strictly read-only.
  The API key can live in `CTRLCENTER_TRUENAS_KEY`. (#193)
- **UniFi on the Monitor page.** Connect a UniFi Network controller (UniFi OS
  gateways like the UDM/UDR, or a classic self-hosted controller — both are
  auto-detected) and the Monitor dashboard shows internet/WAN status, the
  connected-client count, and UniFi device health. The password can live in
  `CTRLCENTER_UNIFI_PASS`. Because self-hosted controllers ship a self-signed
  certificate, the card includes an opt-in **"Allow self-signed certificate"**
  toggle. (#194)

## [2.3.3] - 2026-07-22

### Fixed

- **The qBittorrent integration works with qBittorrent 5.2 and later.** Newer
  qBittorrent versions answer a successful login with an empty "204 No Content"
  response, which the card and the Test-connection button were misreading as
  "Empty response — is the URL a qBittorrent WebUI?". Login now succeeds against
  those versions while still reporting a genuinely wrong URL or bad credentials
  clearly. (#215)

## [2.3.2] - 2026-07-22

### Fixed

- **Integrations no longer fail with "Response too large" on normal-sized
  instances.** A service (or a proxy in front of it) sending a `Content-Length`
  header that didn't match its actual body could make even a few-byte response
  — including the Test-connection check — wrongly report as too large. The
  integration clients now read the real body and cap on its actual size, and a
  qBittorrent URL that isn't a WebUI reports that plainly instead. (#214)

## [2.3.1] - 2026-07-22

### Changed

- **Sonarr and Radarr cards now show what's coming and what just landed.** Instead
  of a list of raw release file names, each card shows the next couple of weeks of
  your calendar (upcoming episodes / movie releases) and the most recent grabs and
  imports, with health warnings underneath. (#191)

### Fixed

- **The qBittorrent card no longer fails with "Response too large" on a big
  instance.** The torrent list is fetched with a much larger size budget, so
  dashboards with thousands of torrents load instead of erroring. (#210)

## [2.3.0] - 2026-07-22

### Added

- **A private Monitor page for your services.** Sign in and open **Monitor**
  (from the corner menu or the admin portal) for a live, read-only view of
  the services you connect — refreshed automatically while the tab is open.
  The page and everything it shows are admin-only: visitors never see it,
  and none of its data ever appears on the public dashboard. (#207)
- **Integrations: qBittorrent, Sonarr, and Radarr.** Connect them under
  **Admin → Settings → Integrations** (each with a test-connection button)
  and the Monitor page shows current transfer speeds and the active torrent
  list for qBittorrent, and the download queue, missing counts, and health
  warnings for Sonarr and Radarr. Connections are read-only, polled gently
  through a shared server-side cache, and credentials never leave the server
  — each can also come from an environment variable
  (`CTRLCENTER_QBITTORRENT_PASS`, `CTRLCENTER_SONARR_KEY`,
  `CTRLCENTER_RADARR_KEY`) instead of the config file. (#189, #190, #191)

## [2.2.1] - 2026-07-20

### Changed

- **The admin portal reads as one tool across every tab.** The Applications,
  Bookmarks, and Themes managers now share the same card headers, form
  controls, switches, and buttons the Settings tab already used. So the "Only
  show when logged in" control is a proper switch, every dropdown carries the
  same chevron, and the list rows and their Edit/Delete actions match
  throughout. Purely a visual tidy-up — nothing about how apps, bookmarks, or
  themes work has changed. (#185)

## [2.2.0] - 2026-07-20

### Added

- **Private apps can now sit in their own section.** Turn on **Group private
  apps separately** under Settings → Layout and every app marked *Only show
  when logged in* collects into a dedicated **Private Applications** group
  beneath your public apps. Because private apps are only ever shown to a
  signed-in admin, the group appears only to you. (#188)

## [2.1.2] - 2026-07-20

### Fixed

- **A placed RSS card no longer vanishes after you save settings.** Saving
  the settings form (or the layout editor) dropped the internal id that binds
  a feed card to its place on the dashboard, so a card you'd shown would
  silently disappear on the next load — worst of all for a second feed card.
  Feed cards now keep their placement across every save. (#187)
- **The layout editor's toolbar no longer covers the widget tray.** While
  editing, the floating toolbar could sit on top of the "Not on the live
  page" tray at the bottom, hiding the **Show** buttons — so a hidden widget
  (an RSS card, say) looked like it had vanished with no way to bring it
  back. The page now reserves room below the tray so every widget stays
  reachable.

### Changed

- **The site-wide announcement banner looks cleaner in every tone.** Instead
  of a heavy tinted fill — which turned muddy brown for the warning tone on
  the dark theme — the strip is now a light wash of the tone's colour with a
  crisp coloured underline and icon carrying the meaning, so info, warning,
  success, and accent banners all read sharp on both light and dark themes.

## [2.1.1] - 2026-07-20

### Security

- **The icon cache can no longer grow without bound on disk.** Icons fetched
  from the icon CDN are cached beside your config; that cache is now capped
  (64 MB by default, set `CTRLCENTER_ICON_CACHE_MAX_BYTES` to change it) and
  evicts the least-recently-used icons past the cap, so it can't be pre-warmed
  to fill a small data volume. An evicted icon is re-fetched the next time it's
  shown. (#183)
- **The System Stats card no longer exposes a disk's mount path to
  signed-out visitors.** When an extra disk row was left without a label,
  the card showed its raw server path (e.g. `/mnt/nas/media`) to everyone,
  including anonymous visitors on a public dashboard. A blank label now
  falls back to just the folder name, and the path is never sent to the
  browser at all. (#184)

### Changed

- **Calendars no longer slow the home page when their host is slow.** The
  calendar cache now serves the last fetched events immediately and
  refreshes in the background, so a lagging ICS/CalDAV server can't hold up
  the page render — the same behaviour the RSS feeds already have. (#186)
- **The site-wide announcement banner has a cleaner background.** Its tone
  tint now sits on a solid surface instead of layering over the moving
  page background, so the full-width strip is one even color edge to edge
  rather than letting the scene show through and look muddy. The /status
  page's announcement cards are unchanged.

## [2.1.0] - 2026-07-18

### Added

- **You can now have more than one RSS card.** Add separate feed cards for
  topical sources — a News card and a Releases card, say — in Settings →
  Widgets → RSS feed, each with its own feeds, title, entry count and
  summaries setting, and place each one independently on the dashboard in
  the layout editor. Your existing single feed carries over unchanged as
  the first card. (#167)
- **The RSS card can show entry summaries.** Turn on **Show summaries** in
  Settings → Widgets → RSS feed to add a one-to-two-line snippet from each
  entry under its headline — always plain text, never raw HTML. Off (the
  default) keeps today's compact headline list. (#165)
- **Paste a site's home page and the RSS card finds its feed for you.**
  Finding a site's actual feed URL is the fiddly part of setting the card
  up; now the Test feed button, given an ordinary web page, reads the
  page's feed-autodiscovery links and offers the feed URL(s) as one-click
  fills. (#171)
- **Each feed URL in Settings now shows its fetch health.** Next to every
  URL row you'll see what the home page's own fetches last saw — "OK · 12
  entries · 3 min ago" or "HTTP 500 · 2 h ago" — so when one of several
  feeds quietly dies, you can tell which one and when. The Test feed
  button remains the on-demand fresh probe. (#168)
- **The RSS card now reads JSON Feed sources.** Sites that publish a
  `feed.json` (jsonfeed.org) instead of RSS or Atom work like any other
  feed — same merging, caching, and safety rules. The Test feed button
  recognizes them too. (#170)

### Changed

- **Feed refreshes now ask "anything new?" instead of re-downloading.**
  Cached feeds revalidate with ETag / If-Modified-Since, so hosts that
  support conditional requests answer an unchanged feed with a tiny 304
  instead of the full body — less bandwidth for you, politer to feed
  hosts that rate-limit heavy pollers. (#172)
- **A slow feed no longer stalls the home page.** When the RSS cache goes
  stale, the page now shows the cached entries immediately and refreshes
  them in the background — only the very first load after a restart waits
  on the network. Concurrent visitors share a single refresh per feed.
  (#166)
- **The RSS card no longer shows the same story twice.** When two of your
  feeds carry the same article (common with overlapping news sources), the
  duplicate is dropped and only the better-ranked copy stays — and the list
  still fills to your configured entry count. (#169)

## [2.0.5] - 2026-07-18

### Changed

- **The admin Settings tab now looks redesigned, not just reorganized.**
  2.0.4 restructured the tab but kept its old look; this release restyles
  it: real sliding toggle switches (filled with your accent color) replace
  the bare checkboxes, every dropdown gets a consistent chevron, each card
  opens with a proper title over a divider, field labels are heavier and
  easier to scan, the editable lists — feeds, search bangs, countdown
  dates, world clocks, extra disks — sit in their own bordered panels, and
  fields respond to hover. (#180)
- **The two card columns on wide screens now stay level.** Cards that share
  a row share a height, so a short card no longer leaves a hole in the page
  beside a tall neighbor — the imbalance that has dogged this tab since its
  first two-column layout. (#64, #180)

## [2.0.4] - 2026-07-17

### Changed

- **The admin Settings tab got a ground-up redesign** instead of a fifth
  round of patches. Settings are now grouped by what you're doing: **General**
  (site identity and default look), **Home layout**, **Widgets** (only what
  each home-page widget shows), a new **Monitoring** section for status
  checks and alerts, **Announcements** gathering the site-wide banner and the
  status page's notices in one place, and **Security**. Each section names
  itself with a short description, every card follows one consistent shape —
  a feature's on/off switch now always sits in its card header — and on wide
  screens cards lay out on a predictable two-column grid instead of a masonry
  flow that reshuffled as cards expanded. Old
  `?section=announcement` links keep working. (#180)

### Fixed

- Time-zone suggestions now appear for the World clocks zone fields (they
  previously only worked for the default time zone in General), and opening
  the General section no longer triggers a React hydration warning when the
  server and browser disagree on the time-zone list. (#180)

## [2.0.3] - 2026-07-17

### Security

- **The icon cache can no longer be driven to exhaust server memory.** To
  make the dashboard work offline, the app caches each service icon on the
  server the first time it's needed, and remembers which icon names the
  source didn't have so it doesn't re-request them on every page render. That
  "known-missing" list is now capped: a visitor firing off a stream of
  made-up icon names can no longer grow it without bound and push the server
  out of memory. Part of the security review of the features added in 2.0.0
  (status detail pages, the system-stats widget, and this offline icon
  cache). (#155)

## [2.0.2] - 2026-07-17

### Added

- **Incident notes on the outage log.** On a service's detail page, a
  signed-in admin can attach a short note to any recorded outage — "planned
  maintenance", "ISP fault" — right where the outage is listed, and every
  visitor who can see the service sees the note alongside the duration.
  Notes live with the recorded outage history (not the config file), so
  they survive restarts and follow the same 90-day window as the log
  itself. (#176)

### Changed

- **The README caught up with the app.** The feature list now covers the
  status detail pages with their response-time analytics and outage log,
  incident notes, status announcements, private apps and bookmarks, the
  world-clocks and system-stats widgets, the in-app help page, and the
  shared navigation strip; the configuration sample gained the status
  default range and an honest pointer to the settings sections it omits.
  (#179)

- **The help page is reorganized and brought current.** The admin material
  is grouped by task — content & search, monitoring, the home page,
  appearance & operations — instead of one long wall of cards, and a new
  "Getting around" card explains the navigation strip, the floating menu,
  and the header's status entry. The guide now covers this release's
  features too: exact outage times, incident notes, and the fully
  clickable status cards. (#178)

- **The whole service card on the status page is now clickable.** Anywhere
  on a card opens that service's detail page, not just its name — the card
  highlights under the pointer like the link it now is. The heartbeat strip
  keeps its own touch and keyboard interaction: tapping a pill still shows
  its readout instead of navigating. (#181)

- **The status page is easier to find from the home page.** The status
  glance in the header card now names its destination — a quiet
  "Uptime & outages" label at the end of the row — so it reads as the link
  it has always been instead of a bare status readout. (#177)

- **The outage log keeps exact times.** A completed outage is now recorded
  the moment the service recovers, with the exact start and end the checker
  observed, and stays that way for the full 90-day history window. Outage
  entries no longer degrade to hour-granular bounds with an "approximate"
  tag about 90 minutes after the outage ends; the tag now only appears on
  outages from before this version, which exist only as hourly tallies.
  (#175)

## [2.0.1] - 2026-07-17

### Changed

- **Security reports are now requested as GitHub issues.** The security
  policy asks reporters to file findings in the open issue tracker (with the
  `security` label) so triage and the fix stay in one visible place; GitHub's
  private reporting remains available for findings too sensitive to post
  publicly.

- **Navigation is consistent across the site.** Every page outside the home
  dashboard — weather, status and its detail pages, calendar, help, settings,
  and the admin portal — now opens with the same slim navigation strip: the
  dashboard link plus the site's pages, with the page you're on highlighted.
  Jumping between pages no longer means going home first or opening the
  corner menu, and each page's one-off back links are gone. The dashboard
  itself stays exactly as it was, and the floating corner menu still works
  everywhere. (#164)

- **Status page rows are calmer, especially during an outage.** The figures
  beside each uptime strip now show just the essentials — the uptime
  percentage with its average latency, and a short red "Down for 23m" while a
  service is out. The HTTP status codes and live check latency that used to
  crowd the row (and wrap onto extra lines mid-outage) moved to where the
  diagnosis lives: click the service's name for its detail page. (#174)

- **The weather hero's light now truly comes from the icon, and every
  condition got a realism pass.** The sun/moon glow is measured to the
  condition icon's actual position instead of a fixed corner offset, so it no
  longer pops out above the icon. Sunlight was redrawn: layered warm glow and
  soft, uneven light beams that shimmer and slowly turn — replacing the six
  rigid spokes that read as a pinwheel. Clouds are now flat-based cumulus
  shapes with brighter tops and shading that follows the light. Clear nights
  get a hazier layered moonglow and an occasional shooting star. Fog banks
  breathe vertically and pool along the bottom edge, and near snowflakes
  flutter more than the far sheet. Rain, splashes, and lightning keep their
  2.0.0 behavior. (#173)

- **The Add bookmark and Add application forms get more room on wide
  screens.** On the full-width admin page the form card no longer stays
  pinned at its narrow width; on displays 1280px and wider it grows a little
  so fields like URL have more breathing room. Smaller screens keep the
  previous size. (#161)

## [2.0.0] - 2026-07-16

### Changed

- **The admin settings page uses the full width of your screen.** Instead of a
  single narrow column stranded in the middle of a wide monitor, the settings
  cards now flow into two columns on a wide display (and the Themes tab shows
  three across), so far more is visible at once without scrolling. Narrow
  screens and phones are unchanged. (#161)

- **The weather page's hero effects got a realism pass.** Rain now falls as a
  layered field — a soft, slow sheet in the distance behind sharper, faster
  streaks up front — swaying with slowly gusting wind instead of a fixed
  slant, and drops near the front land as small splash rings at the card's
  bottom edge (storms gust harder; drizzle stays fine and splashless).
  Thunderstorms actually strike now: branched lightning with a glowing hot
  core forks down through the rain every few seconds — sometimes twice at
  once — and the whole card flickers with the flash. And
  the light now comes from where the light is: every glow radiates from
  behind the hero's condition icon at the top left, so on a clear day the sun
  icon is visibly the source of the warm glow and its slow-turning rays, a
  clear night glows moonlight from behind a moon icon — the icon itself now
  switches to a moon after dark — and cloud puffs take their highlight from
  the same corner. Visitors who prefer reduced motion keep a still frame, as
  before. (#160)

### Added

- **The server's weather can come from your own Open-Meteo.** Set
  `CTRLCENTER_WEATHER_API` to a self-hosted Open-Meteo instance and the
  server sends its weather requests there instead of the public API — handy
  for keeping traffic on your own network. (#160)

- **Every monitored service now has its own status detail page.** Click a
  service's name on the status page to open a deep-linkable view with a
  larger, three-times-finer uptime graph, a response-time chart over the same
  window, every range's uptime percentage side by side (each with its own
  "since …" note when the data doesn't reach back that far), an outage log —
  poll-exact for recent outages, hour-approximate for older ones, with the
  ongoing outage ticking live — and a read-only summary of how the check is
  configured. The service rows themselves stay lean; deeper analytics live
  here from now on. A service marked private shows its detail only to the
  admin — for anyone else the page doesn't exist. (#150)

- **Name-picked icons now work offline.** The server fetches each
  dashboard-icons icon once, keeps a copy in its data folder, and serves it
  locally from then on — so every icon your dashboard actually uses keeps
  rendering with no internet connection, and a CDN hiccup can no longer blank
  random icons. Visitors' browsers stop talking to the CDN entirely; only
  browsing the full set in the admin icon picker still needs a connection.
  Light/dark icon variants are cached the same way. (#128)

- **A System stats widget.** A new home-page card with a meter for each
  reading: CPU load, memory pressure, and how full your disks are, refreshed
  on every page load. The card says what it's measuring, because the two are
  genuinely different: in a container (the usual Docker install) it reports
  the container's own resources against its limits, while on a bare machine —
  or with the host's `/proc` mounted into the container (one read-only bind
  mount, see the README) — it reports the whole host. The app's data volume
  is always listed, and more disks can be added under Settings → Widgets →
  System stats. Like the other newer cards it ships hidden; switch it on in
  the home-page layout editor. (#153)

### Removed

- **Config settings retired during 1.9.x are removed — an older config file
  now upgrades itself.** The first start on 2.0.0 rewrites an out-of-date
  `config.yaml` to the current shape automatically: the old single-URL RSS
  setting becomes a one-entry feed list, and home-page layouts saved by much
  older versions (width presets, 12-column spans, the old below-card spacing
  value) become their modern equivalents. Before anything is rewritten, the
  untouched original is snapshotted to `config.yaml.bak` — the same safety net
  an import uses. Importing a backup exported by any earlier version keeps
  working too; it's upgraded the same way as it's restored. (#152)
- **The status history API's unused 7-day (`d7`) fields.** Deprecated in
  1.9.2, they're no longer part of the `/api/status/history` payload. The
  status page never displayed a 7-day window, so only external integrations
  reading that field are affected. (#152)

### Fixed

- **Adding several rows quickly in a settings list no longer loses some of
  them.** Clicking "+ Add" a few times in a row to line up entries — for a
  handful of world clocks, countdown dates, feed URLs, disks, bangs, or status
  announcements — could collapse those clicks into a single row, so it looked
  like the widget only accepted one. Every one of them now keeps all the rows
  you add. (#163)

- **A hand-edited countdown date can no longer break the whole dashboard.**
  Writing a countdown date in `config.yaml` without quotes
  (`date: 2026-09-01`) — the natural way to type one — made every page fail
  to load, because YAML treats the bare value as a timestamp rather than
  text. The date is now read back as the text you wrote. (#162)

- **A missing icon shows its letter fallback instead of a broken-image
  glyph.** When an icon failed to load before the page finished waking up,
  the browser's broken-image icon could stick in the tile; the fallback
  letter now takes over no matter when the failure happens. (#128)

- **Two admin changes saved at the same moment can no longer overwrite each
  other.** Edits arriving through different admin endpoints at once — say a
  settings autosave landing while an app edit saves — used to be guarded by
  separate write locks, so one save could clobber the other's change to the
  config file. All config writes now share a single queue. (#152)

## [1.9.9] - 2026-07-14

### Security

- **The calendar and uptime-alert credentials never leave the server.** The
  shared accessor behind every public page now strips the calendar's username
  and password and the alert webhook and SMTP details before the page is built,
  so they can't be exposed to a signed-out visitor — they stay server-side where
  the calendar fetch and outage notifications use them. (#157)
- **A stranger guessing your password can no longer lock you out of the admin
  login.** The global limit that guards against brute-force attempts now counts
  only failed logins, so the correct password always signs you in — even while
  someone else is hammering the form from elsewhere. (#158)
- **Uptime checks reject a malformed service address** (a host beginning with a
  dash) instead of handing it to the system `ping` command, closing a small
  hardening gap in the reachability probes. (#159)

## [1.9.8] - 2026-07-14

### Added

- **A precipitation reading on the weather page.** The full forecast's stat
  tiles now show the current precipitation amount in your selected units (mm or
  inches), next to the existing chance-of-precip figure — the reading was
  already being fetched but had never been displayed. (#156)

### Fixed

- **The hourly forecast strip fills the full width of its card.** On wide
  screens the next 24 hours now spread edge to edge instead of leaving empty
  space on the right; narrower screens still scroll the strip as before. (#156)

### Removed

- **The weather page's visibility tile,** so the stat grid keeps the same
  compact size now that the precipitation reading has taken a slot. (#156)

## [1.9.7] - 2026-07-12

### Changed

- **The app's segmented toggles are now one consistent control.** The status
  page's range picker, the appearance-mode and units switches, the uptime-check
  interval and default-range pickers, the announcement kind, and the theme
  builder's mode and accent switches all share a single implementation, so they
  look and behave the same everywhere. As a bonus, any of them now shows a
  read-only chip when a hand-edited config value matches none of the presets —
  the control never looks like nothing is selected. (#140)

- **More horizontal strips fade at a clipped edge.** The admin tab row and the
  hourly forecast strip now fade out on whichever side has more to scroll to —
  the same cue the theme builder's tabs already used — so it's clear there's
  more content just off-screen. (#143)

### Fixed

- **A confirmation dialog can't be accepted by the keypress that opened it.**
  Pressing Enter to commit an action that then asks you to confirm — for
  example renaming a bookmark category onto an existing one, which asks before
  merging — now reliably opens the dialog and waits for a deliberate response,
  instead of that same in-flight Enter occasionally approving it on its own.
  (#146)

- **Duplicate saved-theme names are pointed out.** If two saved themes share a
  name (which older versions allowed), the theme builder now nudges you to
  rename them, so saving a look under that name updates the theme you mean
  rather than silently recapturing into whichever one came first. (#144)

## [1.9.6] - 2026-07-12

### Added

- **A World Clocks widget.** A new home-page card that shows the current time
  in the time zones you follow — one row per zone with its live clock and its
  own local date, so a glance tells you it's already tomorrow in Tokyo. Add
  zones (each with an optional label; leave it blank to use the zone's city
  name) under Settings → Widgets → World clocks. Like the other newer cards it
  ships hidden, so switch it on in the home-page layout editor once it's set
  up. (#79)

### Changed

- **The RSS feed widget can follow several feeds at once.** Add more than one
  RSS or Atom URL under Settings → Widgets → RSS feed and the card shows a
  single list merged newest-first, with each entry labelled by its source so a
  combined list stays readable. A slow or unreachable feed no longer empties or
  delays the card — it shows whatever the reachable feeds returned. The entries
  count now caps the combined list, and the card title falls back to the first
  feed's own title. (#107)

- **The in-app Help page is clearer and up to date.** The layout-editor
  section is now a scannable list (and documents the UI-scale control), the
  RSS and new World Clocks cards are described, and a few stale details are
  corrected: icons are fetched from an online set (so they need internet), and
  a note reminds you that a backup file holds your calendar and SMTP
  credentials in clear text. (#131)

### Deprecated

- **The old single-feed RSS setting.** A dashboard that pointed the RSS widget
  at a single URL keeps working untouched — that URL is read as a one-entry
  feed list — but the setting is superseded by the new feed list and will be
  removed in 2.0.0, which migrates any remaining single-feed config
  automatically. (#107)

### Fixed

- **The clock/weather/status header card scales cleanly at every width.** In
  the range between a desktop and a phone — where the card widens to fill the
  screen — the weather and clock no longer fly to opposite edges across a
  sparse gap; the card's contents stay a balanced, centered cluster. The
  narrow desktop card and the phone layout are unchanged. (#154)

- **Card grids drop a column before tile names get cut off.** When an
  applications, favorites, or bookmarks card is set to show several cards per
  row (or on a wide default dashboard), the grid now steps down to fewer,
  wider tiles as the card narrows instead of holding the column count until
  names ellipsize to half a word. A multi-word name like "Network Attached
  Storage" wraps onto a second line rather than being clipped. The earlier
  1.9.5 fix moved this to measure the card's own width, but the steps still
  fired too late; each step now leaves noticeably more room. (#145)

## [1.9.5] - 2026-07-11

### Added

- **A saved theme can be promoted to the site theme.** Signed-in admins get a
  globe button on each saved theme in the theme builder: one click (behind a
  confirmation) makes that look — colors, design, scene, and font, in both
  light and dark — the default every visitor sees. The promotion is a copy,
  so editing the saved theme afterwards doesn't silently restyle the site,
  and visitors' own customizations still apply on top. The site default can
  now also carry separate light-mode accent colors, so a theme with
  different accents per mode promotes faithfully. (#142)

- **Bookmarks can be marked "Only show when logged in", just like apps.** The
  bookmark form gains the same checkbox apps got in 1.9.4, for links that
  shouldn't be advertised to every visitor — an internal wiki, a router's
  admin page, a billing portal. A private bookmark disappears from the home
  page and its search results for signed-out visitors, and a category whose
  bookmarks are all private disappears with them; filtering happens on the
  server, so nothing about the bookmark reaches a signed-out browser. (#149)

### Changed

- **The admin portal remembers where you are.** The active tab — and inside
  Settings, the active section — now lives in the page address, so a refresh
  no longer bounces you back to Applications, and a link like
  `/admin?tab=settings&section=widgets` opens exactly that view. Alongside
  that, three small admin fixes: a login lockout now says how long to wait
  ("Try again in 4 minutes") instead of just "later"; the password dialog
  opens with its first field focused and keeps Tab inside the dialog (the
  confirmation dialog traps Tab too); and removing a middle custom-bang or
  countdown row can no longer confuse the rows below it. (#132)

- **Admin Settings is a shorter, single-column layout.** The settings rail is
  down to five entries — General, Home layout, Widgets, Announcement, and
  Security — and each opens a single top-to-bottom column of cards at a
  comfortable reading width instead of a two-column shuffle. Everything that
  configures a home-page widget now lives under **Widgets**: the search engine
  and custom bangs, weather, calendar, RSS feed, notes, countdown, and the
  status row with its alerts and status-page announcements, all in one place.
  (#134)

### Fixed

- **App tile names no longer truncate to half a word.** A tile's name now
  wraps to a second line before it ellipsizes, and the card grid steps down
  to three and four columns a little later, so an app called "Password
  Manager" reads as "Password Manager" — not "Passw…" — at every width.
  (#145)

- **Editing an app or bookmark now reports the real reason a save failed.** When
  saving a change to an application, a bookmark, or a bookmark category's name
  couldn't be written for a reason other than the item being gone — a full disk,
  a permissions problem — the admin used to see a misleading "Not found" for an
  item that was plainly still in the list. These now surface a proper save
  error, and "Not found" is reserved for an item that genuinely no longer
  exists. (#148)

### Security

- **Private items are now filtered at one enforced chokepoint instead of
  per-page convention.** Public pages read their configuration through a
  single accessor that has already removed private apps and bookmarks (and
  never carries the admin credential), and a test pins the short list of
  server paths allowed to see the unfiltered data — so a future page or API
  can't accidentally leak a private item by forgetting a filter. No behavior
  changes today; this hardens the guarantee the private flag makes. (#147)

## [1.9.4] - 2026-07-10

### Added

- **Apps can be marked "Only show when logged in".** A new checkbox in the
  application form keeps private services — a router admin, a hypervisor, a
  backup UI — off the dashboard for anyone who isn't signed in. The app
  vanishes from the home page, its search results and bang, the status page,
  and the public status feeds; filtering happens on the server, so nothing
  about the app reaches a signed-out browser. Monitoring and alerts still
  cover it. (#133)

- **Bookmarks reorder by dragging, just like applications.** Grab the ⠿ grip on
  a bookmark to drag it into a new spot within its category, or grab a category
  heading's grip to reorder whole categories. The ▲ / ▼ arrows are still there
  for keyboard and touch. (#127)

- **Bookmark categories can be renamed in place.** A pencil button on each
  category heading in the admin Bookmarks tab turns it into a text box — rename
  the category and every bookmark in it moves across in one step, keeping its
  spot in the category order. Renaming a category to the name of an existing one
  merges the two after a quick confirm. (#130)

- **Importing a configuration now confirms first and keeps a safety copy.**
  Choosing a file to import opens a confirmation that spells out what the file
  holds — how many apps and bookmarks, and the dashboard title it will set —
  before anything is replaced, since an import swaps your whole configuration
  at once. And whatever was live is written to `config.yaml.bak`, beside the
  config file, right before the import, so a mistaken or unwanted import is
  recoverable. (#129)

### Fixed

- **Card grids now collapse based on the card's own width, not the window's.**
  1.9.3's extra column step still measured the browser window, so a widget
  narrower than the full page (or a dashboard with UI scale turned up) kept
  4 tiles across long after they'd become uncomfortably narrow, and each step
  arrived too late. Applications, bookmarks, and favorites grids now drop a
  column exactly when their own card would squeeze tiles below a comfortable
  width — whatever the widget's span, window size, or UI scale, and live as
  you resize a widget in the layout editor. (#145)

- **Selecting an application's URL no longer starts a drag.** In the admin
  applications list, dragging across a row's text with the mouse now selects
  it as expected; reordering happens only from the ⠿ grip. (#127)

## [1.9.3] - 2026-07-10

### Added

- **The site's default font can be set from the admin.** Settings → General →
  Appearance gains a Default font select — all 12 faces, each shown in its own
  typeface — plus a Light mode font for giving a separate light look its own
  face, mirroring how the light design and scene diverge. Previously the only
  way to change the font every visitor starts with was editing `font:` in
  `config.yaml` by hand. (#123)

- **Saved themes can now be updated, renamed, and moved between browsers.**
  Saving a look under a name you've already used offers to update that theme in
  place instead of quietly adding a second copy with the same name. Each saved
  theme has a pencil button to rename it without re-saving. And a new Export
  button downloads your saved themes as a file that an Import button on another
  browser (or after clearing this one) reads back in — duplicates are skipped,
  so re-importing the same file is safe. (#124)

### Fixed

- **Settings and theme-builder polish.** On a phone, the theme builder's tab
  row now fades out at an edge with more tabs to scroll to, so it's clear the
  row keeps going. The Appearance mode and Units toggles announce their active
  choice to screen readers instead of showing it by color alone. "Reset all
  settings" now says up front that your saved themes and favorites survive it.
  And a greeting name typed with stray spaces around it no longer keeps them.
  (#125)

- **Card grids no longer jump from 4 columns straight to 2.** Shrinking the
  window with a 4-across Applications (or bookmarks/favorites) widget now
  passes through a 3-column step on the way down, and 3-across grids reach
  their third column one breakpoint sooner. Columns collapse one at a time.
  (#138)

### Removed

- **The live "now" dot at the end of each heartbeat strip.** However it was
  drawn, a live marker inside the timeline read as part of the history it
  wasn't part of. The strip now shows history only; whether a service is down
  *right now* still shows three ways on the same row — the status dot, the
  red "Unreachable for …" detail, and the row's red tint. (#141)

## [1.9.2] - 2026-07-09

### Added

- **Announcements on the status page.** Tell your household about a maintenance
  window or an upcoming change right where they check whether things are up — a
  dedicated section at the top of `/status`, separate from the site-wide banner.
  Each notice takes a kind (maintenance, incident, or a general notice) that
  tints its card, a title, and a message in the same inline markdown. Give one
  an optional start and end and it schedules itself: it waits as "scheduled"
  until its window opens, shows while it's on, and disappears on its own once
  the end passes — all in each visitor's own time zone. The section shows even
  when status checks are turned off. Add them under Settings → Monitoring →
  Announcements. (#118)

- **The status page timeline is now reachable with a keyboard and a screen
  reader.** Each uptime heartbeat strip reads as a single control: it announces
  a spoken summary ("24h uptime timeline: 91.7% up, worst Jul 7, 5:54 – 6:42 PM
  at 0% up, currently up"), takes keyboard focus, and steps through its buckets
  with the arrow keys (Home/End jump to the ends) — the focused bucket shows a
  marker and its exact reading appears beside the strip. Tapping a bar on a
  touchscreen does the same, so the per-bucket detail is no longer a
  mouse-hover-only feature. (#116)

### Changed

- **The status page's figures column and live "now" marker are easier on the
  eyes.** 1.9.1 stacked up to four lines beside each service; the uptime %
  and its average latency now share one line ("100.0% · avg 22 ms"), so a
  healthy service reads as two. And the live marker at the end of each
  heartbeat strip is a small centered dot instead of another full-height
  pill — it no longer passes for a 31st history bar, and its outage pulse is
  a good deal calmer. A long outage's "Unreachable for 11h 23m" now wraps
  onto a second line instead of being cut off mid-number. All the underlying
  data is unchanged. (#137)

### Deprecated

- **The status history API's unused `d7` (7-day) fields.** The
  `/api/status/history` payload still carries a 7-day uptime and latency
  window that nothing in the app displays. They stay for now so existing
  integrations keep working, but they are deprecated and will be removed
  in 2.0.0. (#117)

### Fixed

- **Status indicators now respect reduced-motion and announce which range is
  selected.** The pulsing status dots — on the dashboard, the header status row,
  and every service on the status page — hold still for visitors who ask their
  system for reduced motion, keeping their solid up/down color. The status
  page's range toggle (1h/24h/30d/90d) and the admin interval and default-range
  toggles now tell a screen reader which option is active, instead of signaling
  it by color alone. (#116)
- **TCP and ping checks now work for apps with an IPv6-literal URL.** An app
  configured as `http://[::1]:8096` reported down for TCP and ICMP checks —
  the brackets URLs use to write an IPv6 address were being passed straight
  through to the connection/ping call, which doesn't understand them. Both
  check types now strip the brackets and reach the address correctly. (#136)
- **Status tooltips and timings now read honestly.** An offline app's dot now
  shows the HTTP code it saw ("Offline · HTTP 404") instead of a bare
  "Offline"; the status page's "Updated" line grows past minutes into hours
  and days ("2h ago", "3d ago") rather than "1440m ago"; and on the 24h and 1h
  views each timeline bar's tooltip labels the time range it covers ("Jul 7,
  5:54 – 6:42 PM") instead of a single instant, so a dip can be pinned to a
  real window. (#117)
- **The uptime check interval always shows the value it's set to.** A
  hand-edited interval that matched none of the 1/5/15-minute presets left the
  control looking like nothing was selected; it now surfaces the actual value
  (e.g. "30 min") as its own selected chip. (#117)
- **Failed status-history recording is now logged.** When the background poller
  can't read its config or write the history file, it leaves a warning in the
  server log instead of failing silently, so a stalled uptime history is
  traceable. (#117)

## [1.9.1] - 2026-07-08

### Added

- **Alert channels can be tested with one click.** A "Send test alert" button
  in Settings → Monitoring pushes a test notification through the real
  webhook and email delivery paths and reports each channel's outcome
  separately — so a typo'd webhook URL or a wrong SMTP port shows up now,
  not during your next outage. (#111)
- **The status page now tracks response times.** Every check's round-trip
  time is recorded into the uptime history: each service shows its average
  latency for the selected range next to the uptime %, and the timeline
  bars carry per-bucket averages in their tooltips — a service that's up
  but getting slower is visible before it breaks. Existing history files
  carry over untouched (they just have no latency until now). (#115)
- **Uptime percentages now say how much data backs them.** When a service's
  recorded history covers materially less than the selected range — a
  freshly added app showing "100.0%" over 90 days — a small "since Jul 4"
  note under the figure says how far back the data really goes. (#112)
- **Active outages are now visible at a glance.** Down services say how long
  they've been down ("Unreachable for 23m", with the exact start time on
  hover) — and it survives server restarts. Every heartbeat strip also ends
  in a live "now" pill fed by the latest check, pulsing red during an
  outage, so "down right now" shows at every time range even when a long
  range's averaging would wash a fresh outage green. (#113)

### Changed

- **The DNS check now tests the server, not just the name.** A DNS check
  sends a real query to the app's host and counts it up when it answers —
  "is my Pi-hole actually resolving?" — instead of only checking that the
  host's own name resolves somewhere. Resolvers on a nonstandard port get a
  Port field in the app form. (#114)

### Fixed

- **Servers that mishandle HEAD requests no longer read as down.** Status
  checks retry with a full GET when a server rejects the lightweight HEAD
  probe (a 400/403 answer, a dropped connection, …), so services that work
  fine in a browser stop showing false outages. (#114)

## [1.9.0] - 2026-07-08

### Added

- **The layout editor can undo mistakes and start over.** Ctrl+Z (or the new
  Undo button in the edit toolbar) takes back your last change one step at a
  time — a mis-drag no longer forces a full Revert — and a new Reset button
  restores the stock arrangement, UI scale and card spacing (after asking
  first), so a regretted layout is never permanent. (#101)
- **The space above the first row of widgets is now adjustable.** A "Top gap"
  stepper in the edit toolbar tunes the air between the top of the page and
  the first widget (0–160px) — dense dashboards no longer have to live with
  the fixed padding. The default matches the old spacing exactly, so existing
  dashboards don't shift, and small screens cap the value at the old 48px so
  a roomy desktop setting doesn't waste phone space. (#106)

### Fixed

- **A sized header card no longer clips its status row on phones.** An
  explicit card height is tuned against the desktop layout; below the
  large-screen breakpoint the header card's contents stack taller and the
  fixed height silently cropped the status row (a sized greeting could clip
  the same way). Heights now apply on large screens only for cards that
  center their content — scrolling widgets (notes, feeds, lists) keep their
  height everywhere, since they scroll instead of clipping. (#105)
- **The header card now degrades gracefully as its pieces are toggled off.**
  With weather (or the clock) disabled, the lone remaining block used to hug
  the left edge with a slab of dead space beside it; it now centers. With
  only status checks left, the card renders as the proper standalone status
  pill instead of a bare sliver. The layout editor's tray also points out
  the separate Clock, Weather and Status widgets as an alternative to the
  combined card. (#105)
- **The layout editor's controls now work for touch and keyboard, not just a
  mouse.** The −/+ steppers auto-repeat while held, so walking a width across
  the grid or a height through its range no longer takes dozens of taps. The
  resize handles are real sliders: focusable, arrow-key operable (Home/End
  jump the range, Delete returns a height to Auto) instead of carrying a
  slider role they didn't honor. On touch screens the move arrows, steppers
  and resize handles grow to comfortable target sizes — the move buttons are
  the only way to reorder by touch and were barely 16px tall. The editor's
  tiny labels and badges also got a contrast bump. (#102)

### Changed

- **The edit toolbar's steppers now carry labels.** "Scale", "Card gap" and
  "Top gap" are written right on the controls instead of hiding in hover
  tooltips that touch screens never see. (#104, #106)
- **Layout editor paper cuts smoothed over.** Dragging a card over a
  full-width card now shows the insertion bar above or below it, instead of a
  vertical bar that wrongly promised a side-by-side insert. The Fill button
  no longer pops in and out while you drag-resize, and narrow cards tuck
  their height stepper into the More menu, so the control strip stops
  reflowing mid-gesture. The move arrows now say — and on large screens
  show — "earlier/later" (◀ ▶) to match how side-by-side cards actually
  move. The width stepper explains itself in plain words ("8 of 24 columns")
  and is dimmed on screens where widths don't apply. And Escape closes an
  open More menu, then exits edit mode just like Done. (#104)

## [1.8.5] - 2026-07-08

### Added

- **Set your weather location by searching for a city.** The Preferences card
  now has a city search next to "Use my location", so you can pick any city
  by name — the only way to personalize weather on plain-HTTP installs, where
  device geolocation isn't available (the error message even said to "set it
  manually", but there was no way to). A Reset button returns to the site
  default once you've set your own. (#122)

### Fixed

- **Destructive settings actions now ask first.** "Reset all settings",
  "Reset theme", deleting a saved theme, and resetting an edited theme in the
  admin portal all fired instantly with no way back — one stray click could
  discard a look you'd just spent time building. Each now shows a
  confirmation. The delete button on saved themes is also visible all the
  time instead of only on hover, so themes can finally be deleted on phones
  and tablets. (#121)
- **The layout editor now shows the page as visitors will see it.** Hidden and
  empty widgets used to occupy full-size cells while editing, so the editor's
  rows never matched the live page (on a fresh install the edit view was more
  than twice the page's real height). They now collapse into a "Not on the
  live page" tray below the grid — hidden widgets can be shown from there to
  place them, and empty ones say what would give them content — so the grid
  you arrange is exactly the grid visitors get. (#98)
- **Dragging a card no longer smears a text selection.** In the layout editor,
  grabbing a card's body used to sweep a blue selection across its labels and
  content instead of doing anything useful. Text selection is off while
  editing, and a card can now be dragged by its whole title row — not just the
  small ⠿ grip, which also got easier to see. (#99)
- **The per-card More menu closes like every other menu.** It now closes when
  you click anywhere else or press Escape, instead of staying open until you
  clicked its own button again — so menus no longer pile up and cover the
  card next door. (#100)
- **Service names no longer get cut off on phones.** The status page reserved
  a fixed-width column for the uptime figures at every screen size, squeezing
  names on small screens down to stubs like "Home A…". On phones the figures
  now sit beside the heartbeat strip on its own line and the name gets the
  full width; desktop keeps the aligned columns. (#110)
- **The status page's 1h view no longer shows false gaps.** With the default
  5-minute check interval the hourly timeline used to render an alternating
  comb of filled and empty pills that looked like flapping. Each check now
  counts until the next one runs, so the strip reads continuously at any
  interval — while a genuinely stalled poller still shows a gap. (#108)

## [1.8.4] - 2026-07-07

### Fixed

- **Edits made just before leaving a page are no longer lost.** Autosaved
  forms (the admin settings, theme overrides, and the layout editor) wait a
  moment before writing. Making a change and immediately navigating away —
  or closing the tab — used to drop that last edit silently, sometimes while
  the status still read "Saving…". The pending change is now saved on the way
  out. (#103)
- **Applying a saved theme now switches everything at once.** Clicking a saved
  theme applied its colors immediately but kept the previous design, scene
  styling, and font until you toggled the appearance mode or reloaded the
  page. The design, scene, and font now switch the moment the theme is
  applied. (#120)
- **Saving a theme now works on plain-HTTP deployments.** On a server reached
  over plain HTTP (a NAS or home-lab IP, the common self-hosted setup), the
  theme builder's Save button silently did nothing — the id generator it used
  only exists on HTTPS/localhost. Saving now works everywhere, and if the
  browser genuinely can't persist the theme (blocked storage, private mode),
  the builder says so instead of staying silent. (#119)
- **Deleting an app or bookmark now reports failure honestly.** When a delete
  failed (server error, dropped connection, or a session signed out elsewhere),
  the admin page still removed the row and said "deleted" — and the item
  quietly reappeared on the next reload. The row now stays put and the actual
  error is shown, matching how saving and reordering already behave. (#126)
- **Keyword status checks no longer buffer huge responses.** A keyword check
  pointed at a very large response (say, a download link instead of a landing
  page) used to load the entire body into memory on every poll. Bodies are now
  capped at 2 MB, and a page whose keyword can't be verified within the cap
  counts as down. (#109)

## [1.8.3] - 2026-07-03

### Changed

- **Server-side logging.** Failures that used to be silent — a timed-out or
  unreachable weather/RSS/calendar fetch, a rejected or undelivered alert — are
  now logged to the container's output so problems are easier to trace. Set the
  verbosity with the `LOG_LEVEL` environment variable (`debug`, `info`, `warn`,
  `error`; default `info`). (#97)

### Fixed

- **The page no longer hangs when weather is slow.** Weather requests are now
  time-boxed, and the home page fetches weather, the calendar, and the RSS feed
  at the same time instead of one after another — so an unresponsive weather
  service can't stall the whole page. The weather widget just fills in once it's
  reachable. (#96)

## [1.8.2] - 2026-07-03

### Changed

- **More room on large screens.** The page now uses up to 1440px of width
  (was 1280px), so the dashboard and every other page make better use of a big
  display while staying centered. Tablet and mobile layouts are unchanged. (#94)
- **Tidier admin Settings.** The Settings sections are grouped into fewer entries
  (Appearance folds into General, the content widgets share one Widgets section,
  and Status + Alerts share Monitoring), and each section now fills the width
  instead of sitting in a narrow column with empty space beside it. (#95)

### Fixed

- **The status heartbeats now line up across every service.** Each service's
  uptime strip starts and ends in the same place regardless of how wide its
  uptime figure or status text is, and the pills have a touch more space between
  them so the strip reads less crammed. (#93)

## [1.8.1] - 2026-07-03

### Fixed

- **The layout editor now shows exactly what the live page will look like.**
  Cards pack up their columns while you arrange them — the same way they do on
  the live page — and they stay in the order you place them instead of
  reshuffling as you make small changes. No more tuning the layout and getting a
  different result after you hit Done. (#92)
- **Space a card on any side, not just below.** The per-card spacing control now
  adds room above, below, or beside a card (for cards that share a row), so you
  can separate sections in the direction you actually need. Spacing you set in an
  earlier version is kept as space below the card. (#92)

### Changed

- **Resize cards by dragging their edges.** Drag a card's right edge to set its
  width and its bottom edge to set its height, right on the dashboard — the
  steppers are still there for precise, keyboard-friendly adjustments. The
  less-used controls (per-side spacing, cards-per-row, heading on/off) now live
  behind a tidy **More** menu on each card, so the editor is far less cluttered.
  (#92)

## [1.8.0] - 2026-07-03

### Added

- **Set any card's height.** The layout editor's height control now sets how
  tall a card actually is — on every widget, not just the content cards. Make a
  card taller than its content to give it presence (the greeting and header card
  center in it), or shorter so a long list scrolls inside. (#90)
- **Control the spacing.** A spacing stepper in the edit toolbar sets the
  vertical gap between all cards, and a per-widget space-below stepper adds extra
  padding beneath a specific card — so you can space the dashboard the way you
  want. (#90)
- **Bolder status heartbeat.** The uptime timeline now draws 30 wider pills per
  range instead of 60, filling the same strip — easier to read at a glance. (#91)

### Fixed

- **The header follows its old layout again.** After the vertical-packing change
  in 1.7.0 the greeting was pinned to the top instead of centering beside the
  header card. Giving the header widgets a height now centers their content, and
  the packing respects the new height and spacing controls. (#90)

## [1.7.0] - 2026-07-03

### Added

- **Announcement banner.** A purpose-built banner across the top of every page
  for notices, maintenance windows, or a heads-up for the household — turn it on
  in admin Settings → Announcement, write the message (safe inline **bold**,
  *italic* and [links](https://…)), pick a tone (info, warning, success, or your
  accent), and optionally let visitors dismiss it (it returns when you change
  the message). No more repurposing the Notes card. (#89)
- **Fill dead space in the layout editor.** When a widget doesn't reach the end
  of its row, a **Fill** button widens it to close the gap — and any space still
  left over is now backfilled automatically by the next card that fits, so
  partial rows no longer strand empty columns. (#86)
- **Per-widget section-label toggle.** Each titled section (Applications,
  Bookmarks, Favorites, Calendar, Notes, RSS feed, Countdown) gains a
  **Label on/off** control in the layout editor to hide its heading while
  keeping the card itself. (#86)
- **Cards pack up the columns.** The dashboard now packs vertically like a
  masonry board — a short card rises into the empty space beside a taller
  neighbour instead of leaving a ragged gap — so mixed-width layouts stay tight.
  (#87)
- **Per-widget height cap.** Content cards (Applications, Bookmarks, Favorites,
  Calendar, Notes, RSS feed, Countdown) take a max-height control in the layout
  editor, so a long list becomes a compact card that scrolls inside instead of
  running the full length of its content — pair it with the width to size a
  widget into any rectangle. (#88)

### Changed

- **Consistent status timeline.** The uptime heartbeat now sits inline in each
  service's row (beside the uptime figure) and draws the same number of
  equally-sized pills for every range, so the strip keeps its size when you
  switch between 1h, 24h, 30d and 90d — only the data underneath changes,
  instead of the bar stretching or shrinking per range. (#85)

## [1.6.0] - 2026-07-02

### Added

- **A Countdown widget.** Labeled dates shown as "in N days" rows — domain
  renewals, birthdays, deadlines — managed in admin Settings → Countdown.
  Days count in each visitor's own time zone; today and tomorrow get an
  accent chip, past dates dim and sink below upcoming ones. Ships hidden.
  (#79)
- **An RSS feed widget.** Show the latest headlines from any RSS or Atom feed
  on the home page. Configure the URL and entry count in admin Settings → RSS
  feed (with a Test feed button), and show the card from the layout editor.
  Entries are fetched server-side and cached for a few minutes; only safe
  http(s) links are rendered. Ships hidden. (#79)
- **A Notes widget.** A free-form card for the home page — reminders, runbook
  snippets, a message for the household — written in admin Settings → Notes
  using a safe markdown subset (headings, bold/italic, links, lists, quotes,
  code blocks). Raw HTML is displayed as text, never rendered. Ships hidden;
  show it from the home-page layout editor. (#79)
- **Living weather hero.** The weather page's hero now plays a subtle
  animated effect matching the current conditions — falling rain or snow,
  storm flashes of lightning, rolling fog, drifting clouds, a warm sun glow
  by day or twinkling stars at night. Effects respect the reduced-motion
  preference by rendering a single still frame.

### Changed

- **Consistent status heartbeat pills.** The uptime timeline on the status
  page now draws the same slim rounded pill for every time range, anchored to
  the right edge so "now" stays put when switching ranges — instead of bars
  stretching into wide blocks on the shorter ranges.

## [1.5.0] - 2026-07-02

### Added

- **A Stone palette.** A fairly neutral warm-gray palette — greige surfaces
  with muted stone accents — joins Mono at the neutral end of the preset row
  (21 palettes in all).
- **Six new designs.** Aura (borderless, haloed in accent glow), Emboss
  (soft-raised from the page), Carve (recessed, pressed into the page), Stripe
  (crisp card with an accent top bar), Sketch (hand-drawn dashed outlines) and
  Console (terminal panel with an accent edge) — 18 designs in all.
- **Two new scenes.** Petals (cherry-blossom petals adrift on the breeze) and
  Comets (shooting stars with fading trails) — 18 scenes in all. The Bloom
  theme now drifts Petals through its rose-and-violet look instead of Nebula.
- **Six new fonts.** Outfit, Space Grotesk, Manrope, Rubik, Playfair Display
  and Quicksand — 12 typefaces in all.

### Changed

- **Light and dark accents are now independent.** The accent gradient set in
  the theme builder applies only to the mode being edited, so each mode can
  carry its own accent. An accent saved before this release keeps applying to
  both modes until changed.
- **Buttons now follow the active design's personality.** Button corner
  rounding is its own design token, separate from the card radius — square on
  Bold and Console, pills on Soft and Clay — instead of one fixed rounding
  everywhere. Existing designs also got small polish tweaks: a heavier Frost
  fill and sheen, and a richer Gradient accent wash.
- **The Admin portal is easier to reach and quieter to look at.** It's now in
  the floating navigation menu on every page, and the button on the Settings
  page uses the standard quiet button style instead of the loud accent fill,
  so it sits cohesively with the rest of the theme.
- **Backups now include your uploaded icons.** Export bundles the uploaded
  icon files into the single JSON backup and Import restores them, so a config
  moved to a new instance keeps its custom icons instead of showing broken
  images. Backups made before this release still import as before. (#72)

### Fixed

- **The admin tab row no longer overflows the page on phones.** At narrow
  widths the row scrolls within itself instead of forcing the whole page
  sideways and cutting off content. (#74)
- **The Settings page no longer throws a hydration error.** The time-zone
  suggestion list is now filled in after load — the server's and the
  browser's time-zone databases can differ, so rendering it server-side
  guaranteed a mismatch that made React re-render the page. (#84)

## [1.4.1] - 2026-07-02

### Changed

- **The theme builder was redesigned around tabs.** Themes, Colors, Design,
  Scene and Font each get their own tab instead of one long stack of grids,
  with the light/dark Editing switch always visible in the header and the
  save/reset actions in a footer. The colors tab now makes the moving parts
  clear: palette swatches show their dark and light halves (picking one
  recolors both modes), the surface pickers are labelled as editing only the
  current mode, and the accent is edited on the gradient itself — a bar with
  a color well at each end, plus a Solid toggle for single-color accents.

## [1.4.0] - 2026-07-02

### Added

- **Seven new scenes.** Horizon (a retro sun sinking to a glowing horizon),
  Orbit (orbital rings with wandering planets), Peaks (layered mountain
  ridgelines), Rain (gentle falling accent streaks), Fireflies (wandering,
  softly pulsing lights), Blueprint (drafting-paper grid with construction
  marks) and Prisms (drifting translucent geometric shards) — 16 scenes in
  all. (#80, #81)
- **Four new palettes.** Terracotta, Citrus, Everforest and Cobalt round the
  preset row out to 20. (#82)

### Changed

- **Palette presets now apply to both modes at once.** A palette is a cohesive
  light + dark pair; picking one used to restyle only the mode being edited
  (while still changing the shared accent), leaving the other mode a mismatch
  of two palettes. Swatches now show the full palette — surface, ink and
  accent — instead of just the accent gradient. (#82)
- **The Glow, Vortex and Mesh scenes were retired** (all three were soft
  gradient washes that Aurora and Nebula already cover). Saved references —
  visitor choices, admin defaults, theme-pack overrides — fall back to Aurora;
  the Daybreak, Singularity and Frostbite packs re-point to Horizon, Orbit and
  Peaks. (#80)

### Fixed

- **The Save (theme builder) and Admin portal (settings) buttons** now use the
  app's canonical button recipe instead of one-off styles, and the decorative
  arrow is gone from the Admin portal link. (#83)
- A stored admin default theme referencing a retired design/scene id now
  coerces to the default instead of failing the whole config load. (#80)

- **Cards-per-row control for the Applications, Bookmarks and Favorites
  widgets.** Each gets a second stepper in the layout editor that forces how
  many cards sit side by side (1–4) instead of the automatic span-derived
  split; an **Auto** button returns to the old behavior. Overrides still
  collapse responsively on small screens. (#75)
- **A site-wide UI scale.** A stepper in the layout editor's toolbar (70–150%,
  in 5% steps) resizes every element uniformly — text, paddings, cards — with
  live feedback while editing. Rendered server-side, so pages load at the saved
  scale with no flash. (#76)

### Changed

- **The widget grid doubles from 12 to 24 columns** for finer widget sizing.
  Saved layouts migrate automatically on their next load/save (spans double
  onto the new grid; a `columns` marker in the stored layout keeps the
  migration one-shot), and pre-1.3 `width` layouts still load too. (#77)
- **The clock/weather/status cards now adapt to their grid cell.** The
  combined header card (and the standalone clock/weather widgets) fill their
  cell, so resizing them in the editor is actually visible; the time/weather
  row sits side by side when the cell is wide and stacks vertically when it's
  narrow, instead of clipping. (#78)

## [1.3.0] - 2026-07-01

### Added

- **A drag-and-drop home-page layout editor.** Signed-in admins get an **Edit
  layout** entry in the floating corner menu (or the **Arrange the home page**
  link in admin Settings → Layout) that turns the home page itself into the
  editor: drag widgets to reorder, resize them with a 1–12 column stepper, and
  show or hide anything in place. Changes autosave, **Revert** restores the
  arrangement you entered with, and every control is a real button, so the
  editor is keyboard- and touch-friendly — mouse drag is just a shortcut.
- **A 12-column widget grid.** The dashboard grid doubles from 6 to 12 columns
  for much finer widget sizing; rows still pack automatically with
  content-driven heights.
- **The header is now widgets.** The greeting and the clock/weather/status
  card are placeable like everything else — and the combined card can be
  swapped for separate **clock**, **weather**, and **status** widgets (hidden
  by default) for a fully custom top row.

### Changed

- **The admin Settings tab was redesigned around a section nav rail** (a
  sticky list on desktop, wrapping pills on mobile) showing one focused
  section at a time, with the old "Dashboard" grab-bag split into proper
  Search and Status sections.
- **Admin Settings → Layout → Arrangement moved to the home page.** The
  settings list is replaced by a link to the on-page editor; the visibility
  checkboxes remain and now drive the same per-widget `hidden` flags the
  editor uses.
- Saved layouts from earlier versions (`width: full|twoThirds|half|third`)
  still load, render identically, and migrate to the new `span` shape on the
  next save; old config exports import cleanly. On tablet widths (below the
  large breakpoint) the greeting and header card now stack vertically — the
  grid packs side-by-side from the large breakpoint up.

## [1.2.2] - 2026-07-01

### Added

- **Two-thirds and one-third section widths.** Admin **Settings → Layout →
  Arrangement** now offers two-thirds and one-third widths alongside full and
  half, so up to three dashboard sections can share a row (for example
  Applications at two-thirds beside Bookmarks at one-third).

### Changed

- **The Help page is now full-width**, matching the other pages, with a
  three-column card layout on wide screens. Its copy was also tightened and
  reworked for easier reading.
- **Applications and Favorites reflow to match their column width.** They show
  three cards across at full width and one per row once the column is half-width
  or narrower, the same way Bookmarks already stack.
- **The navigation menu labels the status page "Service Status"** for clarity;
  it continues to list only the pages for features the admin has enabled.
- **Accent buttons restyled.** Buttons that used the accent gradient now fill
  with the primary accent color and light up a secondary-accent border on hover,
  rather than showing a static two-color gradient.

## [1.2.1] - 2026-07-01

### Changed

- **Navigate from anywhere.** The floating corner button is now a menu linking to
  every enabled page — Dashboard, Weather, Status, Calendar, Help, Settings — so
  you can move between them without returning to the dashboard first, and the Help
  page is reachable from every page (not just Settings). The admin toggle is now
  labelled "Floating navigation menu".

### Fixed

- The home calendar widget now uses the same section title as the other widgets,
  so it no longer looks out of place when set to half-width.
- At half-width, the Bookmarks section shows one category per row instead of
  squeezing two into a narrow column.
- The **/calendar** month view now fills the page width instead of being capped
  to a narrow column.

## [1.2.0] - 2026-07-01

### Added

- **Arrange the home page.** Admin **Settings → Layout → Arrangement** now lets you
  reorder the dashboard sections (search, calendar, favorites, apps, bookmarks) and
  set each to full- or half-width — two half-width sections in a row sit side by
  side. Visibility toggles are unchanged, and the default arrangement matches the
  previous fixed layout.
- **A month view for the calendar.** The **/calendar** page now opens on a month
  grid, with a Month/Agenda switch to fall back to the upcoming-events list.
  Recurring events fill each day and everything shows in each visitor's own time
  zone, with prev/next month navigation. The home calendar widget can be switched
  from the agenda to a compact month calendar (that links through to the full
  page) via **admin Settings → Calendar → Home widget view**; the agenda stays
  the default there.

### Changed

- **The Help page is now a full guide.** What was a quick overview is now a
  comprehensive reference: visitor cards for search, `!bang` shortcuts,
  favorites, per-visitor preferences, the theme builder, the extra pages,
  privacy, and installing as a PWA — plus a much deeper **For admins** section
  covering apps/bookmarks/icons, the search engine and custom bangs, uptime
  monitoring, alerts, the calendar feed, home-page components, the themes
  editor, config backup, passwords, and deployment.

## [1.1.4] - 2026-07-01

### Security

- **The admin password is no longer part of config export/import.** Exporting a
  backup from the admin portal previously included the stored password hash and
  salt; it's now stripped from the download. Importing a config no longer
  changes the password either — the on-disk credential is always preserved, so
  restoring an older or hand-made backup can't silently wipe it and drop the
  instance to passwordless. Password changes still go only through the admin
  Change Password flow.
- **Hardened the pre-paint theme script against HTML injection.** The inline
  theme script now HTML-escapes the serialized theme, so a crafted theme
  `preset`/`presetLight` value (settable through the settings API or an imported
  backup) can't break out of the `<script>` tag and inject markup into the pages
  served to every visitor.

### Changed

- **/help gained a For-admins section.** The help page is now split into "For
  everyone" and "For admins", with a new **Deployment & security** card that
  documents running behind a reverse proxy and setting `TRUSTED_PROXY_HOPS=0`
  when the app is exposed directly, so a spoofed `X-Forwarded-For` can't slip
  past the per-IP login throttle. (#36)

## [1.1.3] - 2026-06-30

### Added

- **An in-app Help page.** A new **/help** page (alongside /weather, /status and
  /calendar) documents how to use ctrlcenter — search and keyboard shortcuts,
  `!bang` shortcuts (built-ins plus app-name/subtitle/custom bangs), pinning
  favorites, the extra pages, per-visitor personalization, and a pointer to the
  admin portal and README. Linked from **/settings** (reachable via the gear on
  every page). (#71)
- **Calendar: hide the home card when nothing's coming up.** A new **Hide when
  no upcoming events** toggle in the Calendar settings drops the home-page
  "Upcoming" card entirely when the agenda is empty (default off, so the
  always-visible empty state from 1.1.2 is unchanged). The /calendar page still
  shows its own empty state. (#68)
- **Search bangs now also match app subtitles.** Alongside the auto-generated
  `!appname` shortcuts, each app's subtitle becomes an alias (e.g. an app named
  "Jellyfin" with subtitle "Media" also answers to `!media`). App names always
  win a slug collision with another app's subtitle. (#70)

### Changed

- **The search bar sits above the calendar** on the home page — it's now the
  first thing under the header. The agenda card tucks in just below it and steps
  aside during an active search so results stay next to the input. (#69)
- **Admin Settings columns balance themselves.** The two-column layout now flows
  its cards into balancing masonry columns, so enabling or disabling any section
  keeps the columns roughly even instead of stranding one short. (#64)

## [1.1.2] - 2026-06-30

### Changed

- **The agenda is now discoverable.** A dedicated **/calendar** page (like
  /weather and /status) shows the full agenda; the home "Upcoming" card links to
  it and shows "No upcoming events" instead of vanishing when the feed is empty;
  and the admin Calendar settings gained a **Test feed** button that reports
  whether the feed is reachable and how many upcoming events it has. (#65)
- **Webhook and email alerts are independent channels.** The webhook now has its
  own enable toggle, symmetric with email, under the master Alerts switch — so
  email can be used on its own without configuring a webhook. (#61)
- **Alert emails are HTML-formatted** with a configurable **subject** template
  (`{service}` / `{status}` variables; blank uses the default). (#66)

### Security

- **Capped the calendar fetch response size** (5 MB) so a huge or malicious feed
  can't exhaust server memory — the fetch is reachable from anonymous page loads.
  (#67)
- Bounded sharp's decoded input pixels and squared output size on icon upload,
  added CR/LF sanitization to the templated email subject, and warn in the admin
  when a private calendar URL is plain http (credentials sent in cleartext). (#67)

## [1.1.1] - 2026-06-30

### Added

- **Private calendars (CalDAV/WebDAV).** The agenda can now read a password-
  protected calendar — paste a Nextcloud (or ownCloud/Radicale/Baikal) DAV
  calendar URL with an optional username + app-password. A bare collection URL is
  fetched via its `?export` ICS endpoint. The password can instead come from the
  `CTRLCENTER_CALDAV_PASS` env var. (#62)

### Changed

- **Webhook and email alerts are now clearly independent channels.** The Alerts
  settings present the webhook (optional — leave the URL blank to skip) and email
  (its own toggle) as separate channels under one master switch, so you can use
  email alone without configuring a webhook. (#61)
- **The floating settings button now appears on the weather and status pages**,
  not just the home page, so visitors can reach their settings from anywhere.
  (#63)

### Fixed

- **The header time/weather card no longer stretches across the page.** A 1.1.0
  change moved its class into a template literal, which made Tailwind drop the
  `sm:w-auto` rule, so the card fell back to full width; it's content-width again.
  (#59)
- **Uploaded icons keep their aspect ratio.** A non-square image (e.g. a wide
  wordmark used as the favicon) is now centered on a square transparent canvas on
  upload, so it isn't stretched in the browser tab or PWA. (#60)
- **The admin Settings columns are balanced again** — the Layout section moved to
  the left column, so the two columns are even rather than lopsided. (#64)

## [1.1.0] - 2026-06-30

### Added

- **Uptime alerts.** With service status checks on, the background poller can now
  notify you as a service goes **down** or **recovers** — to a **webhook**
  (generic JSON, Discord, Slack, or ntfy) and/or by **email** over SMTP (works
  with SMTP2GO, Gmail, Fastmail, or any relay; the password can come from a
  `CTRLCENTER_SMTP_PASS` env var so it stays out of the config file).
  Flap-dampening **confirmations** require a few consecutive failed checks before
  declaring an app down, and a restart won't re-alert one that was already down.
  Configure it under admin → Alerts. (#50, #56)
- **Search bangs.** Start a query with `!` to jump straight out: built-ins
  (`!gh`, `!yt`, `!w`, `!npm`, `!maps`, `!so`, `!g`, …), your own custom bangs
  (admin → Search), and an auto-bang for every app, so `!plex` opens Plex. An
  unrecognized bang falls back to a web search. (#51)
- **Favorites.** Pin your most-used apps to a Favorites row at the top of the
  dashboard. Per-visitor, stored in the browser, no account needed. (#52)
- **Agenda widget.** A new **Upcoming** card shows the next few events from any
  published iCal (`.ics`) URL — a Google Calendar secret address, Fastmail,
  Nextcloud, and the like. Recurring events (daily/weekly/monthly, honoring
  EXDATE cancellations and per-instance overrides) are expanded over the coming
  weeks, and times render in each visitor's own time zone. Configure it under
  admin → Calendar. (#53, #54, #55)
- **Show or hide home-page components.** A new admin **Layout** section toggles
  individual parts of the home page on or off — greeting, date/clock, search,
  applications, bookmarks, the favorites row, and the floating settings button —
  alongside the existing weather, status, and agenda toggles. (#57)

### Fixed

- **The favicon icon picker no longer hides behind other settings cards.** Its
  overlay was trapped in the General card's stacking context (a side effect of
  the card's `backdrop-filter`); it now renders through a portal so it sits above
  everything. (#58)

## [1.0.2] - 2026-06-30

### Changed

- **Scene backdrops read richer in light mode.** The accent-driven scenes
  (Aurora, Nebula, Rays, …) now deepen and saturate their colours on light
  surfaces — from the first paint, via the no-flash script — so they land as a
  colour burst instead of washing out. Dark mode is unchanged.
- **The secondary accent colour is now actually used.** The end colour of a
  two-tone accent gradient barely showed; it now colours the section labels
  (bookmark group headers, drawn as a from→to gradient) and adds a second layer
  to the card hover glow, so both accent colours read across the dashboard. (#47)
- **One consistent "Back to dashboard" control on every page.** Settings,
  weather, status, and admin shared differently-worded back links and the admin
  login had none; they now use the same control, and the login screen finally has
  a way home. (#46)

### Fixed

- **A favicon set in the admin portal now takes effect.** The bundled default
  icon (a Next.js file-convention icon) overrode the configured one before it
  reached the browser tab; the default is now only a fallback, so your favicon
  shows. (#48)
- **Accent-gradient buttons keep legible text in any theme.** Buttons like the
  **Admin portal** one used a fixed black label that could turn unreadable on a
  dark accent; the text colour is now derived from the accent's brightness and
  works in both light and dark mode. (#45)

## [1.0.1] - 2026-06-26

### Changed

- The status page rows now show each app's **subtitle** next to its host (e.g.
  `Nextcloud · files.example.com`), matching how apps read in the admin
  ordering cards; rows with no subtitle still show just the host.
- In the theme builder, switching the light/dark **Editing** toggle now previews
  that mode live so you can see the edits you're making. The preview is
  temporary — it never changes your saved Appearance mode and reverts when you
  leave the page — and the toggle always starts on the mode currently on screen.

### Fixed

- The admin **Settings** tab's two columns no longer leave dead space between
  their cards; each column now stacks its cards flush from the top.

## [1.0.0] - 2026-06-26

### Added

- The home page header now surfaces the **status page**: a health row (e.g.
  `All systems operational`) sits beneath the time/weather row inside the same
  header card and links to `/status`, so it's reachable from the top of the page
  instead of only via a pill tucked beside the Applications heading. The header
  keeps its width, and a single poller backs both this row and the per-app dots.
- The theme builder's light/dark **Editing** toggle now switches the whole theme,
  not just the palette. Light and dark are independent looks — each with its own
  design, scene, font, and colors — so you can run, say, a Cyber/Grid dark theme
  alongside a Paper/Waves light theme. Tapping a preset fills only the mode you're
  editing, and saved themes capture both modes.
- The admin **Settings → Appearance** section gained a **Light mode look** picker,
  letting the site-wide default use a wholly different design/scene/colors in
  light mode (leave it on _Same as default_ to mirror the dark default).

### Changed

- The Reset all settings button on the visitor settings panel now matches the
  height of the Units toggle on the same row.
- The two columns in the admin **Settings** tab now render at equal height, so
  their tops and bottoms line up.

### Fixed

- The add/edit form on the admin Applications and Bookmarks tabs now lines up
  with the top of the list instead of sitting slightly lower.
- The status page uptime timeline now reads in your time zone instead of UTC —
  both the displayed times and the daily-bar boundaries align to your local
  calendar day.
- Drag-to-reorder in the admin now shows an insertion line that points to exactly
  where the row will land, instead of a whole-row highlight that read as
  off-by-one.
- Changing the admin **default theme** now applies fully. Previously its surface
  colors were ignored for any visitor who had used the light/dark toggle (only
  the design, scene, and accent changed); the default theme's colors now apply
  regardless of mode choice.
- An invalid time zone (a hand-edited config value or stale per-visitor
  preference) no longer crashes the dashboard. The date/time helpers fall back
  to UTC instead of throwing, and invalid stored zones are dropped.
- A single malformed app/bookmark/theme entry in a hand-edited `config.yaml` no
  longer takes down every page — the offending row is skipped on load while the
  rest of the config still applies. Importing a config file is still validated
  strictly.
- Native controls, scrollbars, and `<select>` dropdown lists now match the
  active light/dark theme instead of rendering light-on-light.
- The header weather widget no longer shows `NaN°` when the weather API omits a
  field.
- Admin Settings autosave no longer risks persisting a stale value when a save
  is slower than the next edit.
- Config writes are now atomic (temp file + rename), so a concurrent read can
  never see a half-written file.
- Cleared the React hydration warning (#418) logged on load from the no-flash
  theme script.

### Security

- Documented that `TRUSTED_PROXY_HOPS` must be set to `0` for directly-exposed
  deployments, otherwise a spoofed `X-Forwarded-For` can evade the per-IP login
  throttle.

## [0.9.9] - 2026-06-25

### Added

- **Custom icon upload.** The admin icon picker now has an **Upload image**
  button (PNG, JPEG, WebP, GIF, SVG, ICO). Uploaded icons are stored beside
  `config.yaml` (in `uploads/`) and served by the app, and appear under **Your
  icons** for reuse. Icon fields also accept a `data:` URI.
- **More uptime check methods.** Besides HTTP, an app can now be monitored by
  **TCP port**, a **keyword** in the response body, **DNS** resolution, or
  **ICMP ping**. ICMP needs the `NET_RAW` capability in containers (see
  `docker-compose.yml`); the others work anywhere.
- **Font picker** in the theme builder — Plus Jakarta Sans (default), Inter,
  Poppins, Nunito, Lora, and JetBrains Mono.
- Four new **themes** (Frostbite, Halftone, Singularity, Daybreak), four new
  **designs** (Frost, Outline, Paper, Gradient), and four new **scenes** (Dots,
  Glow, Vortex, Mesh).

### Changed

- **Settings:** "Reset all settings" now sits in the preferences grid in line
  with Units, instead of hanging off the bottom.
- **Admin Settings:** the Security (password) section moved to the first column
  so the two columns are more balanced.
- The dashboard greeting is slightly smaller.

### Removed

- The bundled automotive sample icons (`rockauto`, `car`, `tire`,
  `car-battery`, `steering-wheel`) — superseded by custom icon upload.

## [0.9.8] - 2026-06-24

### Added

- The **default uptime range** (1h / 24h / 30d / 90d) the status page opens on is
  now configurable in admin settings.

### Changed

- **Admin Settings and Themes now autosave** as you edit (no more Save button),
  matching Applications/Bookmarks. The password reset moved into the settings
  card grid instead of hanging off the bottom.
- **Uptime bars** use a finer colour scale: green ≥95%, amber 75–95%, a new
  darker orange 50–75%, red below 50%.
- The **Admin portal** is now a prominent button in the settings header.
- The theme builder's **Editing (dark/light)** toggle defaults to the mode the
  app is currently set to.
- The search box placeholder is just **"Search"**, and the `/` badge was removed
  (the keyboard shortcut still works).

## [0.9.7] - 2026-06-24

### Added

- **Traces** scene — a motherboard / circuit-board backdrop with signal pulses
  travelling along the traces (used by the Circuit theme).

### Changed

- The light/dark/system **mode selector moved to Preferences**; the theme builder
  now has its own "Editing: dark / light" toggle so both modes can be designed
  independently of what the app is currently showing.
- **Wider pages** — all pages grew from 1152px to 1280px.
- **Starfield** now mixes a dense star field with a few linked constellations
  (the old Constellation scene folded into it).

### Removed

- The "oldest left, now right…" caption under the uptime bars.
- The standalone Constellation scene (merged into Starfield).

## [0.9.6] - 2026-06-24

### Fixed

- Uptime bars no longer show a stray segment at the opposite end after switching
  from the 1h view to 24h / 30d / 90d (a duplicate-key rendering bug).

### Changed

- Admin **Settings → Appearance** is now a simple **Default mode + Default theme**
  picker instead of duplicating the Themes editor's design/scene/colour controls.
- The admin **Themes** editor shows an accent gradient preview, not just the
  start/end colour pickers.
- The uptime monitor drops the **7-day** range (now 1h / 24h / 30d / 90d) and
  renders periods with no data as clearly empty, with an "oldest left, now right"
  note so gaps don't look out of order.

## [0.9.5] - 2026-06-24

### Added

- **Rename the built-in themes** from the admin Themes tab (alongside recoloring
  and changing their design/scene).
- A **Visibility** tile on the weather page, which also evens out the stat grid.

### Changed

- The theme builder's **palette swatches** show the accent gradient on its own
  again (clearer than washing it over the background).
- The admin **Settings** page is reorganized into a tidy two-column layout of
  section cards, with the password reset grouped as a Security card.

## [0.9.4] - 2026-06-23

### Changed

- **Scenes are now visible in light mode** — Aurora, Nebula, Rays, Starfield and
  Constellation were washed out on light surfaces and now read clearly.
- **More distinct backdrops:** replaced Mesh with **Rays** (sweeping beams of
  accent light) and redesigned **Nebula** into a denser, textured cloudbank, so
  it no longer looks like Aurora.
- **Rebalanced the 16 palettes** to span the colour wheel instead of clustering
  on purple/blue (added Mono, Crimson, Indigo; retuned others).
- **Redesigned the Bloom theme**, light mode first.
- **Theme builder clarity:** the colour pickers are now grouped under a
  **Palette** section ("Customize (this mode)"), making clear they build the
  palette and the accent is just its gradient. Theme and scene preview swatches
  now follow the active light/dark mode.

## [0.9.3] - 2026-06-23

### Added

- **Admin theme editor.** A new **Themes** tab in the admin portal lets you edit
  the built-in themes — recolor them and change their design and scene — applied
  site-wide, with a reset-to-default on each.
- **Bigger theming catalog:** now **8 designs** (new: Clay), **8 scenes** (new:
  Mesh, Constellation), **16 palettes** (added Dracula, Solarized, Gruvbox,
  Catppuccin, Tokyo, Monokai, Grape, Aqua), and **8 themes** (added Bloom,
  Lagoon, Circuit).

## [0.9.2] - 2026-06-23

### Added

- **1h range** on the status timeline, showing each individual poll as its own
  bar (kept in a short ring of raw readings alongside the hourly buckets) plus a
  matching 1h uptime figure.

### Changed

- The status timeline now defaults to the **24h** view (was 90d).
- Timeline bars have **rounded edges** for a cleaner look at every range.

## [0.9.1] - 2026-06-23

### Fixed

- **Uptime history now accrues and shows recent activity.** The history store is
  shared correctly between the background poller and the page (it could freeze on
  the first reading before), and the status timeline now shows **hourly bars for
  the 24h range** so activity is visible right away instead of only as days pass.
- **Status summary names the affected service.** Exactly one service down reads
  "{name} is down"; more than one reads "Multiple services down" (was the
  ungrammatical "1 of N service down") — in both the status page and the
  dashboard pill.
- **Admin app form:** the "Custom" up-when option now works from every preset and
  the help text updates per option.

### Changed

- The **admin portal** matches the rest of the app's width.
- **Change password** is now a "Reset password" button that opens a modal.
- Documented escaping special characters in `ADMIN_PASSWORD` (quote the value;
  double a literal `$` for docker compose) — a complex password can otherwise be
  mangled by `.env`/compose before the app sees it.

## [0.9.0] - 2026-06-23

### Added

- **Richer, redesigned weather page.** `/weather` now shows "feels like", an
  hourly forecast, a 7-day outlook with temperature range bars, a sunrise/sunset
  arc, and tiles for wind (speed + direction), chance of precipitation, humidity,
  UV, pressure, and cloud cover — in a refreshed layout that follows the active
  theme (with a subtle condition/time-aware accent on the hero).
- **Uptime history & charting on the status page.** `/status` shows a per-service
  uptime % (24h / 7d / 30d / 90d) and a 90-day daily timeline, recorded by a
  background poller that runs independent of page views. The check interval is
  admin-configurable (1 / 5 / 15 min).
- **Per-service status by HTTP code.** Each app can define which response codes
  count as "up" (e.g. `200-299`), so a reachable host returning a `404` reads as
  **down** rather than up. Set via an "Up when" control in the admin app form.
- **MIT license.**

### Changed

- Renamed the weather page's "Next 24 hours" heading to "Hourly forecast".

## [0.8.3] - 2026-06-22

### Added

- A **"Default" theme** at the top of the theme list (badged) that restores the
  app's stock look — Glass design, Aurora scene, and the default colors.

### Changed

- The **settings page is full-width**, and the preferences section is reorganized
  into a cleaner two-column layout with a clearer "Reset all settings" control.
- **Theme builder reorganized:** the Themes presets are grouped in their own
  section, visually separated by a "Customize" divider from the design/scene/
  color controls; naming and saving a theme now sits with the Themes section;
  and a dedicated **"Reset theme to default"** resets only the theme (distinct
  from "Reset all settings").

### Fixed

- Design-preview swatches no longer lift/shadow oddly when hovering the theme
  builder.
- The admin icon preview no longer sticks on the fallback letter after a
  transient load failure or while editing the slug.
- The "Use my location" button no longer reports a false timeout while the
  browser's permission prompt is still open (timeout raised to 30s).

## [0.8.2] - 2026-06-22

### Changed

- **Renamed the project to ctrlcenter.** Existing visitor theme/preference data
  (stored under the old `homepage:*` localStorage keys) resets to defaults; the
  admin config export is now `ctrlcenter-config.json`.
- **Theme builder: Themes now come first**, before Design and Scene.
- **Background overlays moved out of designs and into scenes.** Designs are
  surface-only now; the Grid scene gained a full-page grid backdrop so it serves
  as the replacement for the grid look the Bold and Cyber designs used to bake
  in — usable under any design.

## [0.8.1] - 2026-06-22

### Fixed

- **Admin login now works on the first attempt** — it previously bounced back to
  the login form and only succeeded after a manual reload.
- **The weather widget and the `/weather` page now refresh and stay in sync.**
  They were serving independently-cached snapshots that drifted apart and never
  refreshed within a session; both now fetch live on load and every 10 minutes.
- **Particle scenes read correctly on light backgrounds.** Starfield's stars and
  Abyss's marine snow were washing out on light; their effect colors now deepen
  to contrast with a light surface (dark is unchanged).

### Changed

- The settings page sections stack in a single column (theme builder last).
- The admin Settings tab and the `/weather` and `/status` pages now match the
  width of the rest of the UI instead of being narrower.

## [0.8.0] - 2026-06-22

### Added

- **Four new scenes** in the theme builder: _Nebula_ (drifting clouds of accent
  light), _Grid_ (a perspective grid to the horizon — synthwave on dark, a clean
  blueprint on light), _Starfield_ (twinkling, drifting stars), and _Waves_
  (layered waves along the base). Each has a cohesive light and dark treatment
  and honors `prefers-reduced-motion`.
- **Four new themes** showcasing them: _Nebula_, _Outrun_, _Observatory_, and
  _Tide_.

### Changed

- **"Packs" are now "Themes," and built-in and saved themes share one list.** A
  Theme is a scene + design + palette tailored for both light and dark; saving
  the current look adds a Theme alongside the built-ins, and saved ones can be
  removed inline.
- Removed the Abyss scene's depth-gauge ornament (it crowded the dashboard);
  Abyss keeps its bioluminescent backdrop and drifting marine snow.

### Fixed

- Light-mode legibility of faint text: bookmark category labels (previously a
  fixed light violet that washed out) now follow the theme accent and stay
  readable in both modes; app subtitles, section titles, and status-page hosts
  are no longer too pale on light backgrounds; and admin toasts read clearly on
  light pages.

## [0.7.0] - 2026-06-21

### Added

- **Theme scenes**: a new backdrop-and-ornament layer chosen in the theme
  builder, independent of the palette and design. _Aurora_ (the floating accent
  glow, default) and _Abyss_ — a deep-sea scene with a bioluminescent backdrop,
  drifting marine snow, and a depth-gauge ornament. All motion respects
  `prefers-reduced-motion`.
- **Theme packs**: one-tap curated looks that set a palette, design, and scene
  together (still tweakable afterward), starting with _Mariana_.
- **Uptime status page** at `/status`: every app with its up/down state, HTTP
  code, response time, and a live "last checked" time, plus an overall health
  summary and a manual refresh. A health pill by the dashboard's "Applications"
  heading links to it. Gated by the existing status-checks setting; 30-day
  uptime history is tracked in #26.

### Changed

- **Every look now has a cohesive light _and_ dark variant**, and the
  light/dark/system toggle is always live: switching modes keeps the active look
  (palette, pack, scene) and swaps its colors instead of dropping it. Palettes
  and the Mariana pack ship hand-tuned light and dark; scenes adapt (Abyss
  becomes "sunlit shallows" in light); designs use mode-aware shadows. Admin
  custom default colors are now a light/dark pair.
- The app reachability **dot** is now backed by the full `/status` page; the
  per-card dots remain.

## [0.6.0] - 2026-06-21

### Added

- **Admin-configurable favicon** (Admin → Settings → General): set the
  browser-tab icon to a dashboard-icons slug, a bundled local icon, or an image
  URL — using the same icon picker as apps/bookmarks. (#15)
- **Sortable bookmark categories**: reorder categories from the admin Bookmarks
  tab (move buttons on each category); the dashboard honors the saved order. (#20)
- **Weather forecast page**: the weather widget now links to a `/weather` page
  with current conditions, a next-24-hours hourly strip, and a 7-day outlook for
  the visitor's location/units. (#21)

### Changed

- **Designs now have distinct backdrops** that reinforce each look: Glass/Aero
  keep the accent glow (Aero adds a top light wash), Soft a gentle ambient
  radial, Flat a faint top wash, Bold a monochrome grid, Cyber a neon-accent
  grid, Minimal stays clean — all driven by tokens so any palette still works.
  (#19)
- The light/dark/system **mode** selector moved into the theme builder, next to
  the design and color controls. (#17)
- The **admin portal** link moved into the settings panel footer instead of a
  separate card below it. (#16)

### Fixed

- **"Use my location"** now works: the `Permissions-Policy` header was disabling
  geolocation for all origins (`geolocation=()`); it's now allowed for the app's
  own origin. The button also reports a clear reason when it can't get a fix
  (insecure/non-HTTPS origin, denied permission, or timeout) instead of failing
  silently. (#18)

### Security

- **Login rate limit** no longer trusts the client-supplied (leftmost)
  `X-Forwarded-For`; it derives the client from the trusted-proxy hop count
  (`TRUSTED_PROXY_HOPS`, default 1) and adds a global attempt cap so a spoofed-IP
  flood can't bypass throttling or exhaust CPU on PBKDF2. (#4)
- **Nonce-based CSP**: `script-src` now uses a per-request nonce +
  `'strict-dynamic'` instead of `'unsafe-inline'`, tightening XSS protection.
  (#5)
- **Open redirect** after login fixed: the `?next=` target is only followed when
  it's a same-site path. (#23)
- **Revocable sessions**: changing the admin password now invalidates all
  existing session tokens (even with a dedicated `SESSION_SECRET`); the admin who
  changes it is reissued a fresh session. (#24)

## [0.5.3] - 2026-06-21

### Added

- **Bundled local icons** for logos the dashboard-icons CDN doesn't carry —
  `rockauto` plus `car`, `tire`, `car-battery`, and `steering-wheel`. They're
  selectable like any other icon; add more by dropping an SVG in `public/icons/`
  and listing its slug in `LOCAL_ICONS`.
- **Theme-aware icons**: app/bookmark icons that ship light/dark variants now
  use the one that stays legible on the current surface (so a near-white logo no
  longer disappears on a light theme, and vice-versa), including custom themes
  via background luminance. Icons without variants are unchanged. (#10)
- **Admin default theme** (Admin → Settings → Appearance): set the site-wide
  default mode (light/dark/system), design, accent gradient, and optional custom
  background/text colors. It's the baseline an un-customized visitor sees, and
  every part is still overridable per-browser from the settings page.
  "Reset to site default" now also reverts a visitor's theme to this default.

### Changed

- The theme builder's accent preset swatches were removed — the gradient preview
  bar and the Start / End color pickers now cover everything. For a solid accent,
  set both ends to the same color.
- The server `accent` setting (a fixed named preset) is replaced by the richer
  `theme` block above. **Note:** existing `accent` values in `config.yaml` are
  dropped; set the accent under `settings.theme` instead.

## [0.5.2] - 2026-06-21

### Added

- **Designs** in the theme builder: choose a look-and-feel — **Glass** (default),
  **Aero**, **Flat**, **Soft**, **Minimal**, **Bold**, or **Cyber**. A design
  restyles every surface (rounding, blur, borders, shadows, background glow)
  while your colors keep applying on top, and it's applied before first paint
  (no flash). Per-visitor. Saved themes capture the chosen design too, so
  applying one restores its look-and-feel.

### Changed

- The theme builder's color presets (Midnight, Paper, Nord, …) are now a
  separate **Palettes** row, distinct from the new design picker.
- **Accent is now controlled only in the theme builder** (per-visitor), with a
  clearer UI: a live gradient preview bar, the curated preset swatches, and
  plainly labelled **Start** / **End** custom color pickers. The admin accent
  picker was removed; the configured `accent` remains the site-wide default.

## [0.5.1] - 2026-06-21

### Added

- **Base themes** in the theme builder: a gallery of preset starting points
  (Midnight, Paper, Nord, Forest, Ember, Slate, Rosé, Sand) to apply with one
  tap and then tweak.
- **Accent picker** in the theme builder: choose a preset or custom accent on
  its own — the background and text colors are left as-is, so you can recolor
  without committing to a full custom theme.
- **Greeting name** is now a per-visitor preference, set on the **/settings**
  page so each browser personalizes its own "Good evening, …" greeting.

### Changed

- The **/settings** page lays its panels out in two columns on large screens
  (and a single column on smaller ones) instead of a narrow fixed-width column.
- The admin **Settings** form is wider, matching the other admin sections.

### Removed

- The admin **Greeting name** field — the greeting name is now per-visitor (see
  Added). Existing config values are ignored.

## [0.5.0] - 2026-06-20

### Added

- **Theme builder** (Settings → Theme builder): craft a custom theme from color
  pickers (background, text/surfaces, accent gradient) with a live preview, save
  named themes, and switch between them. Per-visitor and applied before first
  paint (no flash). (#11)
- A dedicated **/settings** page for per-visitor preferences (theme, time zone,
  weather location, units), reached from a floating settings button pinned to
  the bottom-right corner — replacing the header gear popover. (#8, #9)

### Changed

- The header now shows the live date and clock inside the weather widget; the
  greeting stands on its own. (#7)
- The default `config.yaml` ships generic example apps (Media Server, Photos,
  …) instead of personally-named services. Existing deployments are unaffected
  (they use their own bind-mounted config). (#12)

## [0.4.0] - 2026-06-20

### Security

- Resolved the transitive `postcss` advisory (GHSA-qx2v-qp2m-jg93) by pinning
  `postcss` to a patched version (`^8.5.10`) via an npm `overrides`, deduping
  the vulnerable copy bundled under `next`. `npm audit` is now clean. (postcss
  is build-time tooling, so this never affected the running app.)

### Added

- Admin: searchable time-zone picker, and a city search (Open-Meteo geocoding)
  to set the default weather location by name instead of typing coordinates.

### Changed

- Per-visitor preferences are now grouped into a **Settings** panel opened from
  a gear button in the header. It holds everything a visitor can change without
  admin rights — theme, time zone, and (with weather on) location and units —
  plus the link to the admin portal. Replaces the clock-click popover and the
  "Manage" footer link.
- Admin bookmarks are now grouped by category, each reorderable within its
  group, matching how they appear on the dashboard.
- The admin Settings tab is organized into labeled sections (General,
  Appearance, Dashboard, Weather).
- Admin delete actions use a styled confirmation dialog instead of the
  browser's native prompt.

## [0.3.1] - 2026-06-20

### Fixed

- Plain-HTTP LAN deployments were broken by the `upgrade-insecure-requests` CSP
  directive added in 0.2.1. On a non-localhost HTTP origin (e.g.
  `http://<nas-ip>:3000`) it upgraded same-origin asset and API requests to
  HTTPS — which has no listener — so styles failed to load (the page looked
  unthemed) and the admin login/portal became unreachable. The directive has
  been removed; HTTPS deployments should rely on their reverse proxy/HSTS for
  upgrades. (Localhost was exempt from the upgrade, which is why it wasn't
  caught earlier.)

## [0.3.0] - 2026-06-20

### Added

- Light/dark mode: a per-visitor theme switch (System / Light / Dark) in the
  time/location popover. Defaults to following the OS, persists per browser, and
  is applied before first paint (no flash). Implemented via a themeable color
  token so the whole UI flips cleanly.
- Icon browser: a "Browse icons" button in the app and bookmark forms opens a
  searchable grid of the dashboard-icons set, so you can pick an icon by sight
  instead of having to know its slug.
- Change the admin password from the UI (Settings → Change password). The new
  password is stored hashed (PBKDF2-SHA-256, per-password salt) in the config;
  `ADMIN_PASSWORD` becomes the bootstrap/fallback credential. Changing it
  requires the current password even with a valid session.
- Custom search engine for the search bar (Settings → Search bar engine):
  choose DuckDuckGo, Google, Bing, Brave, or a custom `%s` URL template.
  Pressing Enter opens the top match, or searches the web when nothing matches;
  the no-results state offers an explicit "Search … for …" link.
- Auto-detected, per-visitor location and time zone: the header detects each
  visitor's time zone automatically and (when the weather widget is on) their
  approximate location by IP, with a discreet editor — click the time/location
  line — to correct the time zone, switch units, or use precise device
  location. Preferences are stored per-browser and never change the shared site
  config, so any visitor can fix their own view.

### Changed

- The admin applications list now shows each app's subtitle alongside its URL.

## [0.2.1] - 2026-06-20

### Security

- App and bookmark URLs are now restricted to `http(s)`. `javascript:`, `data:`,
  and `vbscript:` schemes were previously accepted and, rendered as links on the
  public dashboard, could have been stored XSS.
- Session signing now fails closed: if neither `SESSION_SECRET` nor
  `ADMIN_PASSWORD` is set, the app refuses to sign or verify sessions rather than
  deriving a key from an empty string (a known value that could forge sessions).
- Added security response headers — Content-Security-Policy, `X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- The public `/api/status` endpoint now caches results briefly so it can't be
  hammered to amplify outbound pings.

## [0.2.0] - 2026-06-20

### Added

- Configurable accent color (Settings → Accent): pick from a set of presets
  that recolor the gradient heading, primary buttons, focus rings, and
  background glow via CSS variables, applied server-side (no flash).
- Service status indicators: an optional setting that shows an online/offline
  dot on each application card, backed by a server-side `/api/status` check
  that pings the configured app URLs.
- Config import/export in the admin header: download the whole configuration
  as JSON for backup, and restore it by importing a file (validated before it
  replaces the current config).

### Changed

- Reordering apps and bookmarks now works on touch and via the keyboard, using
  accessible up/down buttons alongside the existing mouse drag-and-drop.
- Admin feedback now uses toast notifications instead of inline text, and
  validation errors are shown as readable messages rather than raw JSON.

## [0.1.3] - 2026-06-20

### Changed

- The container now fixes ownership of the bind-mounted `/config` volume on
  startup (via an entrypoint that chowns the mount, then drops from root to the
  non-root app user with `su-exec`). Self-hosters no longer need to `chown`
  `./config` to uid `1001` by hand — read/write works regardless of the host
  directory's original owner.

## [0.1.2] - 2026-06-19

### Fixed

- Docker reachability: the standalone server now binds all interfaces via
  `HOSTNAME=0.0.0.0` instead of the Docker-assigned container-ID hostname,
  which could leave the published port unreachable and the healthcheck
  failing.
- First-run `docker compose up` no longer aborts on a missing `ADMIN_PASSWORD`:
  the `.env.example` referenced by the quick start is now included (it had been
  excluded by `.gitignore`).
- `/admin` save failures from bind-mount permissions are now documented — the
  container runs as uid/gid `1001`, so the `./config` directory must be owned
  by that user.
- The web app manifest and browser favicon now resolve to a bundled SVG app
  icon instead of a non-existent `/favicon.ico`.

## [0.1.1] - 2026-06-19

### Added

- Automated release notes: the release workflow now publishes the GitHub
  release from the matching `CHANGELOG.md` section.

### Fixed

- Admin login on plain-HTTP deployments. The session cookie is now marked
  `Secure` based on the request protocol (honoring `X-Forwarded-Proto`)
  rather than `NODE_ENV`, so browsers no longer drop it on non-HTTPS,
  non-localhost origins such as `http://<nas-ip>:3000`.

## [0.1.0] - 2026-06-19

Initial release.

### Added

- Self-hosted dashboard with an applications grid and bookmarks grouped by
  category.
- Header showing the localized date, a time-of-day greeting, and a
  live-ticking clock.
- Weather widget powered by Open-Meteo, with configurable location and
  imperial/metric units.
- Instant client-side search across applications and bookmarks (`/` to focus,
  `Esc` to clear).
- Drag-to-reorder for applications and bookmarks in the admin UI.
- Password-protected admin UI for managing applications, bookmarks, and
  settings, backed by a single `config.yaml` file.
- Signed-cookie admin sessions with an optional dedicated `SESSION_SECRET`,
  and per-IP rate limiting on the login endpoint.
- Icon resolution from the [dashboard-icons](https://github.com/homarr-labs/dashboard-icons)
  set by slug, or any direct image URL.
- Installable PWA via a generated web app manifest, plus an `/api/health`
  liveness endpoint.
- Multi-architecture (`linux/amd64`, `linux/arm64`) Docker image published to
  GHCR, with a Docker Compose setup.
- GitHub Actions pipelines: CI (lint, tests, build) and a tag-driven release
  that builds and publishes the image.
- Vitest test suite covering config read/write and merge semantics, schema
  validation, authentication, and login rate limiting.

[Unreleased]: https://github.com/boostctrl/ctrlcenter/compare/v3.6.0...HEAD
[3.6.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.5.1...v3.6.0
[3.5.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.5.0...v3.5.1
[3.5.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.4.1...v3.5.0
[3.4.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.4.0...v3.4.1
[3.4.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.3.1...v3.4.0
[3.3.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.3.0...v3.3.1
[3.3.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.2.1...v3.3.0
[3.2.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.2.0...v3.2.1
[3.2.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.1.3...v3.2.0
[3.1.3]: https://github.com/boostctrl/ctrlcenter/compare/v3.1.2...v3.1.3
[3.1.2]: https://github.com/boostctrl/ctrlcenter/compare/v3.1.1...v3.1.2
[3.1.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.1.0...v3.1.1
[3.1.0]: https://github.com/boostctrl/ctrlcenter/compare/v3.0.1...v3.1.0
[3.0.1]: https://github.com/boostctrl/ctrlcenter/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.13.0...v3.0.0
[2.13.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.12.0...v2.13.0
[2.12.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.11.0...v2.12.0
[2.11.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.10.1...v2.11.0
[2.10.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.10.0...v2.10.1
[2.10.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.9.0...v2.10.0
[2.9.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.7...v2.9.0
[2.8.7]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.6...v2.8.7
[2.8.6]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.5...v2.8.6
[2.8.5]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.4...v2.8.5
[2.8.4]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.3...v2.8.4
[2.8.3]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.2...v2.8.3
[2.8.2]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.1...v2.8.2
[2.8.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.8.0...v2.8.1
[2.8.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.5.1...v2.6.0
[2.5.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.5.0...v2.5.1
[2.5.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.4.1...v2.5.0
[2.4.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.4.0...v2.4.1
[2.4.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.3.3...v2.4.0
[2.3.3]: https://github.com/boostctrl/ctrlcenter/compare/v2.3.2...v2.3.3
[2.3.2]: https://github.com/boostctrl/ctrlcenter/compare/v2.3.1...v2.3.2
[2.3.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.1.2...v2.2.0
[2.1.2]: https://github.com/boostctrl/ctrlcenter/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.5...v2.1.0
[2.0.5]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.4...v2.0.5
[2.0.4]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.3...v2.0.4
[2.0.3]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/boostctrl/ctrlcenter/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.9...v2.0.0
[1.9.9]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.8...v1.9.9
[1.9.8]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.7...v1.9.8
[1.9.7]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.6...v1.9.7
[1.9.6]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.5...v1.9.6
[1.9.5]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.4...v1.9.5
[1.9.4]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.3...v1.9.4
[1.9.3]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.2...v1.9.3
[1.9.2]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.1...v1.9.2
[1.9.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.5...v1.9.0
[1.8.5]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.4...v1.8.5
[1.8.4]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.3...v1.8.4
[1.8.3]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.2...v1.8.3
[1.8.2]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.1...v1.8.2
[1.8.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.8.0...v1.8.1
[1.8.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.4.1...v1.5.0
[1.4.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/boostctrl/ctrlcenter/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.1.4...v1.2.0
[1.1.4]: https://github.com/boostctrl/ctrlcenter/compare/v1.1.3...v1.1.4
[1.1.3]: https://github.com/boostctrl/ctrlcenter/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/boostctrl/ctrlcenter/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/boostctrl/ctrlcenter/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/boostctrl/ctrlcenter/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/boostctrl/ctrlcenter/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.9...v1.0.0
[0.9.9]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.8...v0.9.9
[0.9.8]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.7...v0.9.8
[0.9.7]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.6...v0.9.7
[0.9.6]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.5...v0.9.6
[0.9.5]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.4...v0.9.5
[0.9.4]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.3...v0.9.4
[0.9.3]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.8.3...v0.9.0
[0.8.3]: https://github.com/boostctrl/ctrlcenter/compare/v0.8.2...v0.8.3
[0.8.2]: https://github.com/boostctrl/ctrlcenter/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.5.3...v0.6.0
[0.5.3]: https://github.com/boostctrl/ctrlcenter/compare/v0.5.2...v0.5.3
[0.5.2]: https://github.com/boostctrl/ctrlcenter/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/boostctrl/ctrlcenter/compare/v0.1.3...v0.2.0
[0.1.3]: https://github.com/boostctrl/ctrlcenter/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/boostctrl/ctrlcenter/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/boostctrl/ctrlcenter/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/boostctrl/ctrlcenter/releases/tag/v0.1.0
