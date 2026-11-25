/******************************************************************************
 * ZEN BROWSER user.js
 *
 * HOW THIS FILE WORKS
 *  - Firefox/Zen re-applies every user_pref() here on each startup, overriding
 *    whatever is set in about:config. Delete a line = it goes back to default
 *    (after you reset it once in about:config, since values persist in prefs.js).
 *  - Comment legend:
 *      [DEFAULT-OFF]  line is commented out on purpose; uncomment to enable
 *      [TRADEOFF]     real privacy/security gain, but may break something
 *      [LINUX]        only relevant on Linux (you're on X11 / XLibre)
 *
 * IF A SITE BREAKS, SUSPECTS IN ORDER:
 *  1. Strict tracking protection  2. Referer trimming  3. HTTPS-only mode
 *  4. beacon/pings disabled        5. fingerprintingProtection
 ******************************************************************************/


/*** STARTUP ******************************************************************/

// 0 = blank page, 1 = homepage, 3 = restore previous session.
// [DEFAULT-OFF] Zen manages its own tabs/workspaces restore; forcing 0 can
// make you lose tabs on restart. Uncomment only if you want a clean start.
// user_pref("browser.startup.page", 0);

// Homepage = blank page (no Mozilla content loaded on launch).
user_pref("browser.startup.homepage", "about:blank");

// Disables the Firefox-style new tab page (no tiles, no Pocket, no sponsors);
// new tabs open blank. This also makes most "newtabpage.activity-stream.*"
// prefs unnecessary (a few are still listed below as harmless safeguards).
user_pref("browser.newtabpage.enabled", false);


/*** TRACKING PROTECTION ******************************************************/

// "strict" ETP: blocks trackers, fingerprinters, cryptominers, cross-site
// cookies and tracking content in all windows.
// [TRADEOFF] Occasionally breaks logins, embedded videos or payment widgets.
// Per-site exceptions are available in the shield icon in the URL bar.
// (This also covers privacy.trackingprotection.enabled, so no need to set it.)
user_pref("browser.contentblocking.category", "strict");

// Stops Mozilla's "UI Tour" pages from being able to control the browser UI.
user_pref("browser.uitour.enabled", false);

// Sends the "Global Privacy Control" header (a legally recognised
// "do not sell/share my data" signal in some regions).
user_pref("privacy.globalprivacycontrol.enabled", true);

// Isolates content-script resources per site so extensions can't be used to
// correlate you across sites.
user_pref("privacy.antitracking.isolateContentScriptResources", true);

// Light fingerprinting protection (replaces the heavy resistFingerprinting).
// Randomises/normalises a few high-value fingerprint surfaces without forcing
// light mode, UTC timezone or window-size quirks.
// [TRADEOFF] Rare site breakage (canvas/WebGL-heavy pages). Needs Firefox 114+.
user_pref("privacy.fingerprintingProtection", true);

// [DEFAULT-OFF] Full "resistFingerprinting" (RFP): strongest protection, but it
// forces light mode on websites, reports UTC time, caps timers/animations and
// breaks your dark-mode settings below. Enable only if you accept that.
user_pref("privacy.resistFingerprinting", true);
// If you enable RFP, don't also set "privacy.resistFingerprinting.block_mozAddonManager":
// it stops addons.mozilla.org from installing extensions via its install buttons.


/*** CERTIFICATES / OCSP ******************************************************/

// Turns off OCSP (the browser asking the CA "is this cert revoked?" for every
// site, which leaks which sites you visit). Firefox now uses CRLite, a local
// revocation list, which covers most cases.
// [TRADEOFF] No OCSP fallback if CRLite doesn't know a cert.
user_pref("security.OCSP.enabled", 0);

// Stops Content-Security-Policy violation reports from being sent to sites.
user_pref("security.csp.reporting.enabled", false);

// [DEFAULT-OFF] Don't offer to save passwords at all (use a dedicated manager).
// user_pref("signon.rememberSignons", false);


/*** SSL / TLS ****************************************************************/

// Treat servers with unsafe (legacy) TLS renegotiation as broken.
// (Mostly redundant while require_safe_negotiation below is true, since such
// servers are refused outright; kept as a second layer.)
user_pref("security.ssl.treat_unsafe_negotiation_as_broken", true);

// Refuse connections to servers lacking safe TLS renegotiation.
// [TRADEOFF] Very old servers/routers/intranet pages will fail to load.
user_pref("security.ssl.require_safe_negotiation", true);

// Certificate pinning: 0 = off, 1 = allow user-installed CAs to bypass
// (default), 2 = strict, no bypass.
// [TRADEOFF] Breaks antivirus HTTPS scanning and corporate MITM proxies.
user_pref("security.cert_pinning.enforcement_level", 2);

// Shows the full "Advanced" bad-certificate error page with details by default.
user_pref("browser.xul.error_pages.expert_bad_cert", true);

// Disables TLS 1.3 0-RTT (early data). Slightly slower reconnects, but removes
// a replay-attack risk.
user_pref("security.tls.enable_0rtt_data", false);


/*** DISK AVOIDANCE ***********************************************************/

// Don't cache web content on disk (nothing left behind after you delete history).
// [TRADEOFF] More RAM/network use and slower reloads. Memory cache still works.
user_pref("browser.cache.disk.enable", false);

// Keep media (video/audio) caches in RAM, also in private windows.
user_pref("browser.privatebrowsing.forceMediaMemoryCache", true);

// Max RAM for the media cache, in KiB (65536 = 64 MiB).
// Note: this caps how much video can actually be buffered, regardless of the
// read-ahead values in the graphics/video section at the bottom.
user_pref("media.memory_cache_max_size", 65536);

// How often session state is saved to disk, in ms (60000 = every 60 s).
// Default is 15 s. Fewer writes, but a crash can lose up to a minute of tabs.
user_pref("browser.sessionstore.interval", 60000);

// [DEFAULT-OFF] 2 = never store session data for HTTPS sites (hurts restore).
// user_pref("browser.sessionstore.privacy_level", 2);


/*** SHUTDOWN & SANITIZING ****************************************************/

// Enables the "Use custom settings for history" mode in Settings so the
// clear-on-shutdown options are available.
user_pref("privacy.history.custom", true);

// [DEFAULT-OFF] Clear data when Zen closes. Uncomment the group you want;
// "cookiesAndStorage" will log you out of every site each time.
// user_pref("privacy.sanitize.sanitizeOnShutdown", true);
// user_pref("privacy.clearOnShutdown_v2.cache", true);
// user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", true);
// user_pref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", true);

// Private windows are fully reset when the last one closes.
user_pref("browser.privatebrowsing.resetPBM.enabled", true);


/*** SPECULATIVE LOADING & NETWORK ********************************************/
// Speculative loading = the browser guessing where you'll go and connecting
// early. Faster, but leaks your intent to servers you never visited.

// Max parallel speculative connections (0 = off).
user_pref("network.http.speculative-parallel-limit", 0);

// Don't pre-resolve DNS for links on the page (HTTP and HTTPS pages).
user_pref("network.dns.disablePrefetch", true);
user_pref("network.dns.disablePrefetchFromHTTPS", true);

// Don't pre-connect when hovering/typing in the URL bar / bookmarks.
user_pref("browser.places.speculativeConnect.enabled", false);

// Don't prefetch the "next page" hinted by sites (<link rel="next">).
user_pref("network.prefetch-next", false);

// When using a SOCKS proxy/Tor, resolve DNS through the proxy (no DNS leak).
// Has no effect if you don't use a SOCKS proxy.
user_pref("network.proxy.socks_remote_dns", true);

// [LINUX] Disable GIO protocol handlers (smb://, sftp:// etc. from GNOME).
// Prevents the browser from touching network shares/special URIs.
user_pref("network.gio.supported-protocols", "");

// Disable the captive-portal and connectivity checks (these ping Mozilla
// servers regularly). [TRADEOFF] Wi-Fi login pages (hotels/cafes) won't be
// detected automatically; open http://neverssl.com manually to trigger them.
user_pref("network.captive-portal-service.enabled", false);
user_pref("network.connectivity-service.enabled", false);
user_pref("captivedetect.canonicalURL", "");

// [DEFAULT-OFF] DNS-over-HTTPS. 0 = off/system DNS (default), 2 = DoH first
// with fallback, 3 = DoH only. Set a provider in Settings > Privacy first.
// user_pref("network.trr.mode", 2);


/*** SEARCH / URL BAR *********************************************************/

// Allows choosing a different search engine for private windows in Settings.
user_pref("browser.search.separatePrivateDefault.ui.enabled", true);

// Don't send what you type to the search engine for live suggestions.
user_pref("browser.search.suggest.enabled", false);

// Don't remember form entries/search history text.
user_pref("browser.formfill.enable", false);

// Show internationalised domain names as punycode (xn--...) to expose
// lookalike/homograph phishing domains.
user_pref("network.IDN_show_punycode", true);

// Hide "https://" in the URL bar but show it again when you click in.
user_pref("browser.urlbar.trimHttps", true);
user_pref("browser.urlbar.untrimOnUserInteraction.featureGate", true);

// Don't show the "frequently visited sites" (top sites) list when you click
// the empty URL bar.
user_pref("browser.urlbar.suggest.topsites", false);

// Don't pre-fill login forms with saved credentials.
user_pref("signon.prefillForms", false);

// Allow text that isn't a URL to be treated as a search when typed in the URL
// bar (this is already the default; kept explicit).
user_pref("keyword.enabled", true);

// Turn off the URL bar "suggestion" features that talk to Mozilla/partners:
user_pref("browser.urlbar.addons.featureGate", false);          // addon suggestions
user_pref("browser.urlbar.amp.featureGate", false);             // sponsored (AMP) results
user_pref("browser.urlbar.importantDates.featureGate", false);  // holiday/date cards
user_pref("browser.urlbar.market.featureGate", false);          // stock/market cards
user_pref("browser.urlbar.mdn.featureGate", false);             // MDN doc suggestions
user_pref("browser.urlbar.weather.featureGate", false);         // weather suggestions
user_pref("browser.urlbar.wikipedia.featureGate", false);       // Wikipedia suggestions
user_pref("browser.urlbar.yelp.featureGate", false);            // Yelp suggestions
user_pref("browser.urlbar.yelpRealtime.featureGate", false);    // Yelp realtime
user_pref("browser.urlbar.trending.featureGate", false);        // trending searches
user_pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);

// Don't show search-engine suggestions in the URL bar dropdown.
// (Overlaps with browser.search.suggest.enabled above; both kept on purpose.)
user_pref("browser.urlbar.suggest.searches", false);

// Keep the URL bar showing the URL (not the search terms) after a search.
user_pref("browser.urlbar.showSearchTerms.enabled", false);

// Don't pre-connect to the highlighted URL bar result.
user_pref("browser.urlbar.speculativeConnect.enabled", false);


/*** DOWNLOADS ****************************************************************/

// Always ask where to save each file (false = don't auto-save to Downloads).
user_pref("browser.download.useDownloadDir", false);

// Ask what to do with file types Firefox hasn't seen before.
user_pref("browser.download.always_ask_before_handling_new_types", true);

// Don't pop the downloads panel open automatically when a download starts.
user_pref("browser.download.alwaysOpenPanel", false);

// Don't add downloaded files to the OS "recent documents" list.
user_pref("browser.download.manager.addToRecentDocs", false);

// Open PDFs served as attachments in the built-in viewer instead of downloading.
user_pref("browser.download.open_pdf_attachments_inline", true);

// Download into a temp dir first, then move to the final location.
user_pref("browser.download.start_downloads_in_tmp_dir", true);

// Delete temp files created when opening a download with an external app.
user_pref("browser.helperApps.deleteTempFileOnExit", true);


/*** HTTPS-ONLY MODE **********************************************************/

// Upgrade every connection to HTTPS and show a warning page if a site only
// supports HTTP. [TRADEOFF] Plain-HTTP sites need a click to continue.
user_pref("dom.security.https_only_mode", true);

// On that warning page, show the helpful suggestions for the user.
user_pref("dom.security.https_only_mode_error_page_user_suggestions", true);

// Don't send the background "does this site work over HTTP?" probe request
// (it would leak a plain-HTTP request to the site).
user_pref("dom.security.https_only_mode_send_http_background_request", false);


/*** WINDOWS, LINKS & MISC BEHAVIOUR ******************************************/

// Open links that sites want in a new window as a new TAB instead (3 = tab).
user_pref("browser.link.open_newwindow", 3);
// 0 = apply the above to ALL popups, including ones with custom size/features.
user_pref("browser.link.open_newwindow.restriction", 0);

// Prevent scripts from moving/resizing your windows.
user_pref("dom.disable_window_move_resize", true);

// Disable remote debugging of the browser (keeps the debug port closed).
user_pref("devtools.debugger.remote-enabled", false);


/*** PASSWORDS & INPUT ********************************************************/

// Don't offer to save logins in private windows.
user_pref("signon.privateBrowsingCapture.enabled", false);

// HTTP auth popups (user/pass) from sub-resources: 0 = never, 1 = same-origin
// only, 2 = always (default). 1 blocks cross-site credential prompts (phishing).
user_pref("network.auth.subresource-http-auth-allow", 1);

// Don't cut long pasted text in text fields (default truncates huge pastes).
user_pref("editor.truncate_user_pastes", false);

// Referer header: for cross-origin requests send only the origin (no path/query).
// [TRADEOFF] A few sites (some CDNs/login flows) break without a full referer.
user_pref("network.http.referer.XOriginTrimmingPolicy", 2);


/*** EXTENSIONS ***************************************************************/

// Which locations extensions may be loaded from: 1 profile + 4 app = 5.
// This blocks extensions injected by the OS/user/system scope (e.g. installed
// by other software or your distro). [TRADEOFF] Distro-packaged extensions
// won't load; browser-installed ones are fine. Default is 15 (all).
user_pref("extensions.enabledScopes", 5);

// Don't pre-load the add-on discovery cache and recommendations.
user_pref("extensions.getAddons.cache.enabled", false);
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.discovery.enabled", false);


/*** CONTAINERS ***************************************************************/

// Enable Multi-Account Containers (separate cookie jars per container/tab).
user_pref("privacy.userContext.enabled", true);
user_pref("privacy.userContext.ui.enabled", true);


/*** VARIOUS HARDENING ********************************************************/

// Disable JavaScript inside PDFs (a common malware vector).
user_pref("pdfjs.enableScripting", false);

// Don't send info about unknown downloaded files to Google Safe Browsing.
// [TRADEOFF] Less malware warning for downloads. Local-list-based Safe Browsing
// for websites (phishing) is still on.
user_pref("browser.safebrowsing.downloads.remote.enabled", false);

// Disable "ping" attributes on links (<a ping>) used for click tracking.
user_pref("browser.send_pings", false);

// Disable the Beacon API (navigator.sendBeacon), widely used for analytics.
// [TRADEOFF] Rarely, sites use it for legit things (saving drafts on close).
user_pref("beacon.enabled", false);

// WebRTC: only use the default network interface for ICE candidates, to stop
// leaking your local/VPN IP addresses to websites.
user_pref("media.peerconnection.ice.default_address_only", true);
// If you use a proxy, only use it for WebRTC (don't bypass it).
user_pref("media.peerconnection.ice.proxy_only_if_behind_proxy", true);


/*** PERMISSIONS **************************************************************/
// 0 = ask, 1 = allow, 2 = block

// Block all notification requests (those "allow notifications?" popups).
user_pref("permissions.default.desktop-notification", 2);

// Block all location requests.
user_pref("permissions.default.geo", 2);

// [LINUX] Don't use GeoClue (system location service) at all.
user_pref("geo.provider.use_geoclue", false);

// Don't fetch Mozilla's default-permissions list from the network.
user_pref("permissions.manager.defaultsUrl", "");


/*** MOZILLA: ACCOUNTS, UPDATES, UI NOISE *************************************/

// Disables Firefox Accounts and therefore Firefox Sync.
// [TRADEOFF] No syncing of bookmarks/passwords/tabs between devices.
user_pref("identity.fxaccounts.enabled", false);

// Don't auto-update the list of search engines.
user_pref("browser.search.update", false);

// Don't ask to be set as the default browser.
user_pref("browser.shell.checkDefaultBrowser", false);

// Hide "recommended features/extensions" popups from Mozilla's messaging system.
// (Safeguards: these have little effect while the new tab page is disabled.)
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// Hide the "More from Mozilla" section in Settings.
user_pref("browser.preferences.moreFromMozilla", false);

// Skip the "Be careful!" warning when opening about:config.
user_pref("browser.aboutConfig.showWarning", false);

// Don't open the "what's new" page after browser updates.
user_pref("browser.startup.homepage_override.mstone", "ignore");

// Disable the first-run welcome/onboarding screens.
user_pref("browser.aboutwelcome.enabled", false);

// Enable the Profiles feature (profile switcher UI).
user_pref("browser.profiles.enabled", true);


/*** TELEMETRY & DATA COLLECTION **********************************************/
// Everything below stops usage data, health reports and crash info from
// being sent to Mozilla.

user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.server", "data:,");   // points the telemetry server at nothing
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.shutdownPingSender.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("toolkit.telemetry.updatePing.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);   // "background hang reporter"
user_pref("toolkit.telemetry.coverage.opt-out", true);
user_pref("toolkit.coverage.opt-out", true);
user_pref("toolkit.coverage.endpoint.base", "");
// New tab page telemetry (safeguards: inactive while the new tab page is disabled).
user_pref("browser.newtabpage.activity-stream.feeds.telemetry", false);
user_pref("browser.newtabpage.activity-stream.telemetry", false);

// Shield studies / Normandy: Mozilla remotely changing your prefs for experiments.
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("app.normandy.enabled", false);
user_pref("app.normandy.api_url", "");

// Crash reporting: no auto-send of crash reports.
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);


/*** AI FEATURES **************************************************************/

// Master switch for local/remote ML features.
// [TRADEOFF] Built-in page Translations runs on the local ML engine, so this
// may disable it. Comment this line out if you use Translations.
user_pref("browser.ml.enable", false);
// AI chatbot sidebar and its right-click menu entries.
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.menu", false);
// AI-suggested tab groups.
user_pref("browser.tabs.groups.smart.enabled", false);
// AI link previews.
user_pref("browser.ml.linkPreview.enabled", false);
// Global control: block all AI features by default.
user_pref("browser.ai.control.default", "blocked");


/*** UI / BEHAVIOUR ***********************************************************/

// Allow userChrome.css / userContent.css (needed for Zen mods and custom themes).
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// Show "Compact" in the Customize toolbar density options.
user_pref("browser.compactmode.show", true);

// Don't hover-preview tab thumbnails (less clutter, a bit less overhead).
user_pref("browser.tabs.hoverpreview.enabled", false);

// Ctrl+Tab cycles tabs in most-recently-used order (like Alt+Tab).
user_pref("browser.ctrlTab.recentlyUsedOrder", true);

// Ask for confirmation before quitting with Ctrl+Q (avoids accidental quit).
user_pref("browser.warnOnQuitShortcut", true);

// Opening a bookmark in a new tab (middle click) keeps the menu open.
user_pref("browser.bookmarks.openInTabClosesMenu", false);

// Right-click image menu shows "View Image Info".
user_pref("browser.menu.showViewImageInfo", true);

// Find bar (Ctrl+F) highlights all matches, not just the current one.
user_pref("findbar.highlightAll", true);

// Double-click word selection does NOT include the trailing space (Linux default).
user_pref("layout.word_select.eat_space_to_next_word", false);

// Fullscreen: no enter/leave animation, and the "press Esc to exit" warning
// banner is hidden (timeout 0).
// [TRADEOFF] The banner is an anti-spoofing measure; sites could fake a
// browser UI in fullscreen without it.
user_pref("full-screen-api.transition-duration.enter", "0 0");
user_pref("full-screen-api.transition-duration.leave", "0 0");
user_pref("full-screen-api.warning.timeout", 0);

// Dark mode: 0 = dark, 1 = light, 2 = follow system. Controls what websites see
// via prefers-color-scheme. Works properly as long as RFP is off (see above).
user_pref("layout.css.prefers-color-scheme.content-override", 0);
// [LINUX] Let the browser pick up the GTK dark theme.
user_pref("widget.content.allow-gtk-dark-theme", true);


/*** SMOOTH SCROLLING *********************************************************/
// Tuned for a "touchpad-like" feel with a mouse wheel. Revert any line to
// default by deleting it and resetting it in about:config.

user_pref("general.smoothScroll", true);

// Elastic bounce when you scroll past the page edge.
user_pref("apz.overscroll.enabled", true);

// Minimum lines per wheel notch (higher = faster scrolling).
user_pref("mousewheel.min_line_scroll_amount", 10);
// Vertical wheel multiplier in percent (200 = twice the default distance).
user_pref("mousewheel.default.delta_multiplier_y", 200);

// How much the current scroll speed influences the next tick (default ~0.25).
user_pref("general.smoothScroll.currentVelocityWeighting", "0.15");
// Minimum animation time per wheel tick in ms (default 50; higher = smoother/longer).
user_pref("general.smoothScroll.mouseWheel.durationMinMS", 80);
// How quickly scrolling decelerates when you stop (default 0.4).
user_pref("general.smoothScroll.stopDecelerationWeighting", "0.6");

// "MSD" spring physics model for scrolling (the numbers below are its tuning).
user_pref("general.smoothScroll.msdPhysics.enabled", true);
user_pref("general.smoothScroll.msdPhysics.continuousMotionMaxDeltaMS", 12);
user_pref("general.smoothScroll.msdPhysics.motionBeginSpringConstant", 600);   // initial acceleration
user_pref("general.smoothScroll.msdPhysics.regularSpringConstant", 650);       // steady-state stiffness
user_pref("general.smoothScroll.msdPhysics.slowdownMinDeltaMS", 25);


/*** GRAPHICS & VIDEO ACCELERATION [LINUX / X11] ******************************/

// VA-API hardware video decoding via ffmpeg (default on recent Mesa; kept as a safeguard).
user_pref("media.ffmpeg.vaapi.enabled", true);

// [DEFAULT-OFF] Force hardware decoding even on blocklisted GPUs/drivers.
// Enable only if about:support shows hardware decoding is blocked.
// user_pref("media.hardware-video-decoding.force-enabled", true);

// Video buffering (in seconds): read ahead up to 1 hour and resume loading
// when buffered data drops below 30 min. Buffered data is held in RAM (disk
// cache is off) and is limited by media.memory_cache_max_size (64 MiB), so in
// practice you'll buffer far less than an hour. Raise that value or lower
// these two if you want them to match.
user_pref("media.cache_readahead_limit", 3600);
user_pref("media.cache_resume_threshold", 1800);
