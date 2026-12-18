---
title: Changelog
description: Keep track of the latest changes and improvements in Open Headunit.
---

## v.4.2.2
- **Apple CarPlay:**
  - **Dedicated CarPlay DPI:** Independent `carplay-dpi` setting for Native CarPlay and USB CarPlay boxes with Small / Medium / Large / Auto presets and collapsible slider/input in both *Settings → Graphics → DPI* and the Setup Wizard across all 26 locales (#1464, thanks to @o-jcardenass for testing and edge-case fixes).
  - **Android 4.2 & Hotspot Wireless CarPlay:** Support Native CarPlay down to Android 4.2 (API 17, via libusb) and add Wireless CarPlay over the head unit's own hotspot alongside Wi-Fi Direct (#1446, thanks to @o-jcardenass).
  - **Built-in Local Identity File Picker:** Add a built-in multi-select local file picker fallback (plus optional `ACTION_GET_CONTENT`, accepting `.pk8` / `.p8` keys as well) for importing certificate and key files on head units without `DocumentsUI` (e.g. Topway TS18), across all 26 locales (#1472, #1473, fixes #1471).
  - **Carlinkit CPC200-CCPA (`1314:1521`) Subclass `F0`:** Accept bare `1314:1521` dongles reporting interface subclass `F0` as well as `FF` (#1469, thanks to @iangabrielsanchez).
- **Audio, Wireless & Dark Mode:**
  - **Audio Routing (Android Automotive OS):** New **Audio Routing** setting under *Settings → Audio Streams* (API 23+, across all 26 locales) with Android Automotive OS (`FEATURE_AUTOMOTIVE`) car audio usages (`USAGE_MEDIA`, `USAGE_ASSISTANCE_NAVIGATION_GUIDANCE`, `USAGE_ASSISTANT`, `USAGE_ASSISTANCE_SONIFICATION`); Automatic keeps legacy Android streams on standard head units (#1460, thanks to @gschuurman).
  - **Native AA (ZBT) Auto-Reconnect:** Keep watching the ZXW / Zlink Bluetooth module (`127.0.0.1:3152`) after a session ends so reconnecting the phone in the head unit's Bluetooth app automatically restarts Android Auto (#1465, thanks to @Pyro1992).
  - **Native Hotspot Band Row on Android 8+:** Keep the **Hotspot band** row visible on Android 8+ so selecting **5 GHz only** switches to the unit's system hotspot (#1473, thanks to @mohammed-just).
  - **System Theme Signal for AA & CarPlay:** Follow the "System theme signal" (e.g. BAIC BJ30 / BJ30E `key_c52x_skin` or custom key) for Android Auto and Native CarPlay night mode as well (#1462, thanks to @V-Ad).
- **Exit, USB Auto-Start & Settings:**
  - **USB Auto-Start Loading Screen:** Show the loading screen immediately when plugging in a phone while Open Headunit is already open or in the background (`MainActivity.onNewIntent()`), replacing an automatic Bluetooth start pill if active (#1477, fixes #808, thanks to @mark-alexander-hub).
  - **Exit Notification Fix:** Prevent `AapService.onTaskRemoved()` from restarting the foreground service during user-initiated shutdown (`finishAndRemoveTask()` with "Exit stops everything"), so no lingering notification stays in the shade (#1475, fixes #1458, thanks to @FasteryXD).
  - **Settings Scroll Position:** Preserve the current scroll position and active category in the Settings list after saving a theme change (#1461, thanks to @V-Ad).

## v.4.2.1
- **TS / Tengshi / Topway Units:**
  - **Reverse Camera Hold:** Keep Android Auto off the reverse camera across repeated gear shifts (`TengshiReverseCameraHack`, #1425, fixes #1393, thanks to @o-jcardenass).
  - **Audio Handback Fix:** Restore Android Auto sound via `com.ts.MainUI` work mode without bouncing back to the launcher (#1453, #1456, fixes #1431, #1455, thanks to @o-jcardenass).
- **Apple CarPlay Box & Settings:**
  - **Carlinkit CPC200-CCPA (`1314:1521`):** Detect bare `1314:1521` dongles with `Magic Communication Tec.` / `Auto Box` descriptors as CarPlay boxes without affecting unnamed `1314:1521` Android Auto devices, and guard `SettingsFragment.checkCarPlayNative()` against detached fragments (#1443, fixes #1442).
  - **Steering Wheel Keys & Waiting Screen:** Forward steering-wheel & keymap buttons to USB CarPlay boxes (`CarPlayBoxKeyPolicy`) and native CarPlay, show a waiting screen before the phone connects, and display a wireless box's Bluetooth name (message type 13) on the waiting screen (#1436, #1447, fixes #1435, thanks to @o-jcardenass).
- **Audio, Native AA, Self Mode & Hotspot:**
  - **Maps Audio Only:** Opt-in Audio profile (off by default, across all 26 locales) that keeps system and navigation speech audio while omitting the media sink and hands-free Bluetooth service so music and calls stay on the phone (#1352, thanks to @benzntech).
  - **Suding `sdsdk816` External Bluetooth:** Add Native Wireless Android Auto external Bluetooth transport support for Suding / Carlinkit Tbox units (`/dev/rf_serial` + `/dev/socket/goc_rfcom`) (#1441, thanks to @savaha).
  - **Self Mode Projection Role Banner:** Detect when Android Auto lacks the car projection role on Android 13+ and display a clear Home screen banner across all 26 locales (#1437, thanks to @o-jcardenass).
  - **Hotspot No-Address Guard:** Detect when a restarted system hotspot comes back without a private IPv4 address (e.g. Allwinner T3 / API 25 ROMs) and latch teardown as unsafe so later session ends leave the hotspot running (#1433, thanks to @o-jcardenass).
- **Exit & GPS:**
  - **Clean Notification Shutdown:** Clear all remaining Open Headunit notifications (`NotificationManager.cancelAll()`) on service shutdown when exiting (fixes #1458, thanks to @FasteryXD).
  - **Reduced GPS Preference Writes:** Store the last known location only after a real move rather than on every GPS fix (#1454, thanks to @andreanicoletto).

## v.4.2.0
- **Apple CarPlay (Experimental, verified on real hardware):**
  - **Three CarPlay Modes:** Supports USB CarPlay dongles, Native Wired USB CarPlay (userspace IPv6/TCP/UDP over USB CDC-NCM, no VPN required), and Native Wireless CarPlay (Bluetooth iAP2 + 5 GHz Wi-Fi Direct + mDNS + AirPlay; native modes require a user-supplied MFi identity) (#1374, thanks to @o-jcardenass for the initial implementation and TCP/unplug hardening).
  - **Audio & Platform Integration:** Wireless CarPlay AAC-LC audio routing, Android Audio Focus (API 16–35) and per-channel volume offsets for OEM head units, platform selector (Android Auto / Apple CarPlay / Both) with setup wizard & strict settings filtering, OEM "Return to Car" icon, HID steering-wheel & hardware keys, wireless driver switching, and clean screen teardown when unplugging (#1386, #1389, #1391, #1396, #1414, #1427).
- **Calls, Car Launcher & Exit:**
  - **Call Handling:** Raise the projection screen during calls on any connected session (not just Self Mode / FYT), add a "Keep calls on the phone" switch (off by default, via silent HFP hold), and integrate the hzbhd / Boda AC8257 vendor Bluetooth service (`SET_AA_DEVICE`, `DISABLE_HFP`) with automatic fallback (#1417, thanks to @o-jcardenass).
  - **Car Launcher Resume:** Pass straight back to the active Android Auto projection when returning from an OEM screen or foreign app (e.g. NTG, factory radio, reverse camera) via `HOME`, while staying on Home after intentional backgrounding or a direct Home press (#1430).
  - **Car Mode & Exit:** Hold Android Car Mode only while a projection session is live, add "Exit stops everything" under Automation across all 26 locales (#1394, thanks to @o-jcardenass), and remove Open Headunit from Recent Apps (`finishAndRemoveTask()` on API 21+) when it is enabled (#1411, fixes #1409, thanks to @FasteryXD).
- **Video, Performance & Second Screen:**
  - **CPU & Video:** Cut CPU work during projection and start-up on slow head units, narrow the 2.4 GHz video cap (#1332, thanks to @o-jcardenass), answer `VideoFocusRequest(PROJECTED)` on the main display (#1415, thanks to @andreanicoletto), fix COVER margins & touch mapping on ultrawide displays (#1382, fixes #1378), use the TI Ducati visible crop rectangle on OMAP/CQ1301 units (#1384, thanks to @Liandr), and remove the legacy Forced Scale toggle in favor of Video Fit Mode (#1390).
  - **Performance Overlay:** New optional live Link bit-rate line (`Link: X.X Mbps (V … / A …)`, off by default) and reorderable overlay lines (#1402, thanks to @o-jcardenass).
  - **Second Screen:** Floor the auxiliary video-focus keyframe cycle at 5 s to eliminate ~1.2 s RTP flicker/stalls with millisecond refresh storage and a 0.1 s option (#1412, fixes #1410, thanks to @Shalva77), and allow network receivers to specify a visible picture sub-frame (`aux-network-picture-width` / `aux-network-picture-height`) (#1419, thanks to @andreanicoletto).
- **Audio, Media Keys, USB & Native AA:**
  - **Media Keys & Topway:** Reclaim steering-wheel media keys for Android Auto after returning from the head unit's radio or music app (#1416, refs #1171, thanks to @o-jcardenass); only ask Topway `com.ts.MainUI` to switch audio when Audio Sink is enabled and preserve media key passthrough with active OEM Bluetooth (#1381, fixes #1379, #1380).
  - **USB & Native AA:** New "Automatically request USB permission" setting under General (enabled by default across all 26 locales) for automatic post-reboot dongle reconnection (#1399, fixes #1388); gate WPP TCP endpoint advertisement on real channel availability and remembered refusals with 2.4 GHz Bluetooth fallback on pre-Android 10 (#1351, thanks to @benzntech); simplify USB wireless dongle wording on the Home card (#1383).
- **Automation, Navigation, Theming & Build:**
  - **Background Sessions & GPS:** Start the AAP message loop from `AapService` for `no_ui` background sessions (#1418) and declare `ACCESS_BACKGROUND_LOCATION` in GitHub builds only (never requested automatically) so background sessions can use unit GPS when granted (#1420, thanks to @andreanicoletto).
  - **Navigation Broadcasts:** Declare `com.andrerinas.headunitrevived.permission.NAVIGATION_UPDATE` in the manifest (#1398, fixes #1397, thanks to @BoroBro) and pass the route destination address (`destination` extra) through `NAVIGATION_UPDATE` (#1428, thanks to @andreanicoletto).
  - **App Theme & Locked Unit:** Add "System theme signal" following a head unit's own light/dark setting (with a BAIC BJ30/BJ30E profile, custom key/value detection, and matching system bar colors) (#1405, thanks to @V-Ad); add "Lock again when idle" timeout (15 s to 5 min) under Automation when "Show over lock screen" is enabled (#1375, thanks to @DukeShank).
  - **Vehicle Type, Self Mode & Build:** Allow selecting the car's own Bluetooth link under Vehicle Info (#1387, thanks to @mark-alexander-hub), leave local media/audio focus/GPS untouched in Self Mode (#1336, thanks to @o-jcardenass), and enable R8 optimization for release builds.

## v.4.1.0
- **Second Screen & Display:**
  - **Second Screen:** Offer Android Auto a second display and send its picture to an Android display, the network, a USB adapter, or an RTP receiver (thanks to @o-jcardenass and @andreanicoletto).
  - **System Bar Color:** Set a custom system bar color with an RGB picker and automatic icon contrast (thanks to @V-Ad).
  - **Hide the Exit Button:** Option to hide Android Auto's return-to-car arrow (`NATIVE_UI_AFFORDANCE`) on GAL 5.0+ (#1364).
  - **Smart Layout & Orientation:** Pick the Android Auto layout first, then a text size, and send a density that keeps that layout (thanks to @o-jcardenass). Reconnect in the remembered shape and redraw instead of stretching when the screen turns (thanks to @tamer1an).
  - **Fullscreen & Banners:** Keep fullscreen active on Android < 11 so volume overlays no longer pull down the status bar (#1257). Only show the "Do you see the Android Auto screen?" banner after renderer changes/fallbacks and auto-dismiss it after 10 seconds (#1324).
  - **Splash Screen & FYT:** Dark default splash screen background on older Android versions without system dark mode (#808). Keep the head unit's Bluetooth call bar off the projection on FYT units (thanks to @o-jcardenass).
- **Locked Screen, Night Overlay & Gestures:**
  - **Show over Lock Screen:** Show map and directions while locked, with no input to the phone (thanks to @DukeShank).
  - **Night Overlay while Locked & Media Gestures:** Give the next turn more room while navigation is active, add optional "Night overlay while locked" mode, and add opt-in two-finger media gestures (next/previous/play-pause) plus two-finger swipe to toggle between Night overlay and map (thanks to @DukeShank).
- **Wireless, Native AA & Headunit Server:**
  - **Ordered Phones List:** One ordered Phones list decides which phone wakes and connects (thanks to @o-jcardenass).
  - **Local-Only Hotspot:** Start a local-only hotspot on Android 8 and later, with a setting to keep the system hotspot (thanks to @o-jcardenass). Tie access point restart proof to its BSSID and detect AP interfaces before the first station joins (thanks to @andreanicoletto).
  - **Headunit Server & Staged Recovery:** Headunit Server asks which network the phone and unit share, waits on the phone's hotspot, scans for the hotspot first, shows network/band/signal on the main card, and offers optional automatic scan. Added staged wireless connection recovery.
  - **Native AA Reliability:** Rejoin with the screen off and recover when the phone refuses the hands-free link (thanks to @tamer1an). Cycle the unit's Bluetooth radio when pokes at a dead link keep failing (thanks to @benzntech). Enable selected Bluetooth adapter before Native AA startup (thanks to @KingHavok). Fix legacy Android Auto Wi-Fi Direct bring-up (thanks to @luansagan-cell).
- **USB & Dongles:**
  - **USB Link Probing & Reconnects:** Probe an idle USB link with a GAL control ping before showing "Connection lost" during paused full-screen media (#1372, thanks to @emotionbug). Follow device re-enumeration during retries and abort `openDevice()` immediately if the device detached, fixing AAWireless Gen1 reconnect loops (#1299).
  - **Dongle Support:** Match AAWireless adapters idling as `18D1:4EE1` (thanks to @PashaKagan), and add a wireless dongle display option for the home screen.
- **Audio, Keys & Navigation:**
  - **Volume & Speed-Dependent Volume:** Send volume buttons to the phone and add speed-dependent volume (thanks to @Megalodon-sharky).
  - **Unified Keys & Steering Wheel Controls:** Unified key & volume routing, new "Do nothing" keymap action, media-session key learning, declared AA keycodes, double-send fix on car keys, and steering-wheel key support for Roadrover, Dynavin, Dongfeng, Topway, Ola S1, and QF K706 units (thanks to @o-jcardenass).
  - **Share Navigation with Apps:** Opt-in "Share navigation with apps" setting (GitHub flavor only) to send turn-by-turn broadcasts to user-selected apps (thanks to @Oleg-rit).
- **Video, Protocol & Device-Specific Fixes:**
  - **Video Recovery:** Show late map frames immediately when wireless transfer exhausts the GAL pacing window (thanks to @o-jcardenass), show the newest decoded picture under load in bundled FFmpeg, and retire hardware/FFmpeg decoders asynchronously to prevent teardown races (thanks to @emotionbug).
  - **GAL Protocol Versions:** Support multiple GAL protocol versions (1.6, 5.0, 5.1, 6.0, 6.1, thanks to @emotionbug) and move GAL compatibility mode to General (thanks to @o-jcardenass). Reject stale or late USB version replies.
  - **Device-Specific (Lynk & Co 09):** Add Lynk & Co (09) Wi-Fi fix to bypass TBOX IPCP routing and enable internal Wi-Fi (thanks to @evgley).
- **Home, Logging & Other:**
  - **Home & Launcher:** Move All Apps button to sidebar in launcher mode, allow embedding the projection activity (thanks to @codepdbh), and fix Android 4.x crash when drawing the WiFi status line (thanks to @o-jcardenass).
  - **Logging & Updates:** Keep an in-app ring buffer of recent `OPENHU` log lines appended to exported logs, and read update check versions from the APK filename instead of the tag name (thanks to @o-jcardenass).

## v.4.0.0
- **New Home Screen & Settings:**
  - **New Homescreen:** Driver bar and a smart main button, favorites under the card on 16:9 units, drawer tabs for shortcuts, and a status pill that hides during a session (thanks to @andrecuellar).
  - **Home Widgets:** A separate switch for the widgets, and a panel opacity slider.
  - **Settings Redesign:** The screen moves to Material 3 with a blue accent (thanks to @andrecuellar).
  - **Help on Every Setting:** A (?) after a row's name opens its help text, and search also matches the help.
  - **Sections Ordered by Use:** General comes first, UI joins Theming, and Reset joins Backup. In landscape, the section rail folds to its icons.
  - **One Bluetooth Choice:** The Native AA Bluetooth routes are one row, **Bluetooth your phone pairs with**, in one Bluetooth group under Wireless Connection.
  - **Setup Wizard:** Tests the decoder before it recommends settings (thanks to @andrecuellar).
  - **Status Pill:** Stops saying Android Auto is starting when nothing is (thanks to @andrecuellar).
  - **Fake Speed Removed:** The switch did nothing (thanks to @teodortomas).
- **Gestures, Night Overlay & Device Settings:**
  - **Night Overlay & Gesture Settings:** New settings, with ILL+ calibration for the car_mode signal (thanks to @Anton111111).
  - **Two-Finger Gestures:** Kept off Android Auto, with edge taps, a two-finger swipe down, a dimmer and more overlay settings (thanks to @o-jcardenass and @Anton111111).
  - **Device-Specific Settings:** Support for Adayo (Haval) head units (thanks to @Anton111111).
  - **Exit Dialog Scaling:** The exit dialog has its own scale (thanks to @Anton111111).
- **Native Wireless Android Auto & Network Resilience:**
  - **Faster Native AA:** Native AA connects faster.
  - **Bluetooth Relay (ESP32):** Native Mode can run its Bluetooth handshake through an original ESP32 (thanks to @kendrickkim).
  - **ZJ Bluetooth Socket:** Carries the handshake on Unisoc units with `/dev/socket/zj_bt_socket` (thanks to @justme-justus).
  - **HCT Bluetooth Bridges:** Supports confirmed bridges without root, and keeps owned WPP channels across a projection Exit (thanks to @emotionbug).
  - **WiFi Direct Recovery:** Detects a wedged P2P stack and offers a WiFi restart, and remembers a unit that refuses every banded group (thanks to @mark-alexander-hub).
  - **Wi-Fi Scan Pause:** Optional pause of automatic searches during wireless sessions with Shizuku (thanks to @emotionbug).
  - **Hotspot Auto-Enable:** Starts tethering once, so it no longer tears down its own access point (thanks to @Duzttt).
  - **Bluetooth Auto-Disconnect:** Ends the session when the phone closes the held channel (thanks to @mohammed-just).
  - **Bluetooth Robustness:** Opens on units without a Bluetooth manager, checks ZBT reachability without activating the module, and applies the XYAuto media policy during wireless projection (thanks to @emotionbug).
- **USB:**
  - **Permission Dialog:** Stops the dialog that came back on every connect, lets a plug-in leave the phone alone, and recovers a lost link.
  - **Dongles:** Resolves dongle AOA switching.
- **Automation:**
  - **New Commands:** End the session when the charger is removed, turn the screen off and on, and connect a phone by name or MAC.
- **Video, Audio & Protocol:**
  - **Bundled FFmpeg:** Adds H.264 support, with less decoder polling and safer recovery (thanks to @emotionbug).
  - **Projection:** Keeps the decoder through a short cover (thanks to @andrecuellar), and fills the screen with a SurfaceView below Android 7.
  - **Display:** Automatic DPI sizes to the panel, and system insets are respected (insets thanks to @emotionbug).
  - **Audio:** Less renderer work, independent music correction, and steady microphone ownership (thanks to @emotionbug). Tap a channel's percentage to type a value, with a ceiling of 250% (thanks to @teodortomas).
  - **AAP:** Sends one version request over TCP, and keeps media and navigation updates off the receive path with frame boundaries preserved during handshake (thanks to @emotionbug).
- **Older Android & Other:**
  - **Android 4.x:** GPS location resends and Self-ADB stay compatible (thanks to @emotionbug), with crash fixes for ROMs without `Activity.isDestroyed` and for the WiFi restart switch and OEM app dialog on Android 4.2.
  - **Performance Overlay:** Shows the head unit's battery, free memory and WiFi signal.
  - **Updates:** Offers only a release whose APK is uploaded.
  - **Logs:** Captures are named `OHU_Log_` instead of `HUR_Log_` (thanks to @teodortomas).
  - **Translations:** Every locale rewritten against Android's own translations, and the Wi-Fi scan and Bluetooth relay screens translated.

## v.3.5.0
- **Car Launcher Mode & App Drawer:**
  - **Use as Car Launcher:** Option to register Open Headunit as the vehicle's Android Home launcher (`CarLauncherAlias`), automatically launching when the physical or virtual Home button is pressed without requiring background start workarounds. Includes role prompt management and status display.
  - **Integrated App Drawer:** Built-in application drawer directly accessible from the home screen to launch other installed automotive apps (thanks to @amp3r1).
- **Native Wireless Android Auto & Network Resilience:**
  - **WiFi Direct Group Reuse & Fast Reconnect:** Intelligently reconnects to existing WiFi Direct networks without rebuilding the P2P group (~1.1s reconnects) while preventing 15-minute phone reconnect loops through TCP `ConnectionRejection` responses on stale endpoints.
  - **WiFi Direct Credentials & Identity Management:** View active credentials (SSID, passphrase, BSSID) via the new "Network offered to your phone" dialog. On Android 10+ (API 29+), set custom network names and passwords with automatic SSID rotation to prevent phone cache conflicts.
  - **FYT External Bluetooth Module (BLINK / DUDUAUTO):** Native support for FYT/DUDUOS head units with external Bluetooth modules communicating via `/dev/auto_serial` (thanks to @dohun0310). Enables native hands-free calls through vehicle hardware while Open Headunit handles Android Auto.
  - **Bluetooth Wake Re-measurement:** One-tap tool to re-evaluate the Bluetooth wake verdict if hands-free link cycling was previously deemed destructive.
  - **Low-Latency Wi-Fi & Station Stand-Down:** Requests system low-latency Wi-Fi mode during projection and prevents head unit Wi-Fi from roaming back to home networks mid-drive (thanks to @emotionbug).
  - **BSSID Recovery via IPv6 EUI-64 & Static P2P BSSID:** Automatic fallback to IPv6 EUI-64 hardware MAC calculation when BSSID cannot be read via standard APIs, plus a dedicated manual static BSSID entry for WiFi Direct.
- **Audio & Microphone Enhancements:**
  - **Experimental AAudio Output Backend:** Optional high-performance, low-latency audio rendering using the Android NDK AAudio API (Android 8.0+ / API 26+) alongside standard AudioTrack (thanks to @emotionbug).
  - **Audio Pipeline Hardening:** Honored hardware minimum buffer sizing, smoothed PCM stream transitions, isolated audio capture sessions, bounded uplink flow control, and resolved audio stutter on Mgear Mstick4 dongles (thanks to @emotionbug).
  - **USB Keep Phone Media Audio:** Option to prevent Android Auto from forcibly turning off the phone's Bluetooth Media audio sink during wired USB sessions.
- **Dedicated Performance Overlay Settings Screen:**
  - Moved overlay configuration into a dedicated settings sub-screen. Drivers can now selectively enable or disable individual telemetry lines: **FPS**, **CPU**, **Temperature** (TEMP), and **Frame Age / Render Latency** (FRAME), in addition to corner positioning (Top-Left / Top-Right).
- **DPI, Video & Display Improvements:**
  - **DPI Minimum Floor Override:** Added an override setting in DPI configuration for displays requiring custom densities that fall below Android Auto's standard 748x450 dp minimum canvas floor.
  - **Portrait Canvas Safety:** Added touch and layout protections for tall portrait automotive displays (preventing Google Maps canvas collapse under 730 dp).
  - **Dynamic 720p Link Fallback:** Automatic dynamic resolution fallback to 720p @ 30 FPS when operating on degraded or 2.4 GHz wireless links to prevent video stutter.
  - **Display Lifecycle Stability:** Isolated video decoder workers, retired fragile activity-owned surfaces, and ensured video restoration after screen-off wake in Texture mode (thanks to @emotionbug).
- **Floating Button & Exit Actions:**
  - **Connection Status Indicator Mode:** Floating overlay button can now reflect connection state, fading between configured opacity when connected and disconnected opacity (or hiding completely at 0% to let touches pass through) (thanks to @Sesam17).
  - **End Session & Stay Ready:** New exit action and automation intent (`ACTION_END_SESSION_STAY_ARMED`) to disconnect projection while keeping the WiFi Direct group active for seamless reconnection.
- **General & Theming:**
  - **Check for Updates:** On-demand update check button in General Settings, with direct APK installation on legacy Android versions below 5.0.
  - **Automatic (System) Dark Mode:** Added option for theme to dynamically follow Android's system-wide dark mode setting (thanks to @MohmmadQunibi).
  - **Home Screen Visual Feedback:** Non-selected connection modes (USB, Wireless, Self) are cleanly grayed out while an active connection is established (thanks to @amp3r1).
- **Expanded Localization:**
  - Added 5 new languages: Simplified Chinese 🇨🇳, Indonesian 🇮🇩, Hindi 🇮🇳, Thai 🇹🇭, European Portuguese 🇵🇹.
- **Self Mode & Keymap Refinements:**
  - Self Mode now releases the dummy VPN immediately once the session starts (and bypasses it entirely for Android Auto 17.4+).
  - Media buttons and lockscreen widgets are preserved for the phone's native player in Self Mode (thanks to @Duzttt).
  - Hardware letter keys can now be forwarded to Android Auto, and Night Mode toggle key has its own keymap binding (thanks to @Duzttt).
- **Automation:**
  - Restored dropped legacy automation actions (`ACTION_REFRESH_SENSORS`, `ACTION_RESTART_AUDIO`, `ACTION_RAISE_PROJECTION`) and resolved race conditions between rapid Headunit Server connections.

## v.3.4.0
- **Audio Sink Redesign & Dynamic Buffer Management:** Introduced an intelligent audio sink monitor (`AudioSinkHealthMonitor`) that measures queue depth and latency in real-time, automatically deepening buffers upon underrun to eliminate stutter and audio drift while preserving low latency (thanks to @o-jcardenass).
- **Dedicated Video Transport Thread & Flow Control:** Decoupled video packet processing onto its own high-priority transport thread. Video ACKs now drive responsive TCP flow-control, preventing media packet starvation and reducing wireless stutter (thanks to @o-jcardenass).
- **Video Fit Modes & Display Framing:** Replaced the legacy binary "Stretch to Fill" toggle with three distinct display fitting modes:
  - **Stretch to fill (no bars, may distort):** Stretches the projected video across the entire screen, ignoring the stream's native aspect ratio.
  - **Fit with bars (no crop, no distortion):** Preserves the original aspect ratio without distortion, placing letterbox or pillarbox bars as needed.
  - **Fill by cropping (no bars, no distortion):** Scales and centers the video to fill the screen without distortion, cleanly cropping minor outer edges (thanks to @o-jcardenass).
- **Ultrawide Display Optimization & Dynamic Scaling:** Native support for panoramic automotive displays (e.g. 1920x720, 1440x720, 1780x720). Open Headunit now announces the display's true pixel aspect ratio (`pixelAspectRatioE4`) to Android Auto and dynamically matches the visible canvas, preventing vertical 1.5x stretching and misaligned touch input (thanks to @o-jcardenass and @Sesam17).
- **Unified Touch Coordinate Mapping:** Rewrote and unified touch translation in `TouchCoordinateMapper` across all fit modes (Fill, Contain, Cover), custom insets, and ultrawide geometries.
- **Floating Launcher Overlay Button & Android Auto Exit Action:** Added a persistent, draggable floating button overlay (`TYPE_APPLICATION_OVERLAY`) allowing drivers to jump directly back to their car's OEM or custom launcher. Includes controls for button size (32dp - 120dp), opacity, and screen positioning (thanks to @Sesam17). Added a new **Android Auto Exit Action** setting (OEM Launcher, App Home, Disconnect) and fixed button visibility during reverse camera display.
- **OEM App Conflict Management (ADB Server & Auto-Kill):** Built-in internal ADB server and root backend integration to disable, kill, or restore conflicting factory projection apps (e.g. Zlink, AutoKit, SpeedPlay, Carlink) directly from Open Headunit to prevent USB/wireless hijacking.
- **BYD Steering Wheel Control Support:** Added native hardware key handling and broadcast receivers for BYD vehicle steering wheel controls and panel keys (thanks to @nicoruy).
- **Native AA & External Bluetooth Module Support:** Added direct support for external Bluetooth modules (ZBT protocol) communicating directly via vendor daemon on Chinese head units. Includes a live home screen connection status pill with auto-connect countdown, proactive notifications when Wi-Fi radio is off, and AAC audio compression optimizations for narrow wireless links (thanks to @o-jcardenass).
- **Driver Selection (Multi-Phone Management):** Intelligently manage connections when multiple paired Bluetooth phones enter the vehicle simultaneously (thanks to @andreknieriem and @o-jcardenass). Modes include **Auto** (connects to preferred or last-connected device with a configurable countdown timer), **Always Ask** (shows a driver selection dialog), or **Disabled**.
- **Theming & Splash Screen Dark Mode:** Added pure black OLED dark mode for the splash screen. Moved UI Scale setting into the Theming/Customization section to scale text and interface elements alongside custom home screen buttons.
- **Log Copy to Clipboard & Diagnostic Tools:** Added a one-tap "Copy to Clipboard" option for logs with size checks capped for Android 4 Binder safety (thanks to @peter9811). Enhanced the performance overlay with selectable corner positioning (Left / Right) to prevent OEM status bar overlap.
- **External Automation Command Surface:** Completely unified intent and broadcast control under `AutomationReceiver`. Automation apps (Tasker, MacroDroid, ADB) can now send broadcast commands (`ACTION_CONNECT`, `ACTION_DISCONNECT`, `ACTION_QUERY_STATE`, `ACTION_APPLY_SETTINGS`) without needing background activity permissions (thanks to @o-jcardenass).
- **USB AOA Switch Diagnostics & Fast-Revert Reliability:** Added diagnostic reporting for USB accessory handshake failures, support for all four AOA PIDs, asynchronous non-blocking AOA switching, and fixed connection loops with fast-reverting dongles (thanks to @o-jcardenass).
- **Bug Fixes & Platform Stability:** Fixed permission request loops on certain head units (#956), removed unreachable modern API calls on legacy Android 4.x devices, resolved mid-drive resolution drops down to 480p, and fixed SurfaceView forced scaling inversion.

## v.3.3.1
- **Auto-Resume Media Playback on Reconnect:** Added an optional setting to automatically resume media playback if music was playing prior to an unexpected disconnect or brief power interruption (when reconnected within 60 seconds).
- **Native Mode Wireless & Bluetooth Lifecycle:** Substantial improvements to Native Wireless Android Auto by @o-jcardenass:
  - Wi-Fi Direct P2P persistent groups and 5 GHz channel pinning.
  - Independent Bluetooth auto-start and auto-disconnect lifecycle (safely disconnects session when the car's Bluetooth link drops).
  - Hands-free profile (HFP) link coordination and setup QR generation.
- **Low-Power 2.4 GHz Optimization:** Dynamic protocol adjustments when operating on 2.4 GHz-only Wi-Fi radios.
- **Play Console Stability & Crash Fixes:** Fixed reported edge-case crashes in coroutine lifecycle management and audio sinks.

## v.3.3.0
- **Theming & Customization System:** Complete overhaul of home screen customization with custom wallpapers, gradient styles, custom button accent colors, size scaling, and OLED pure black night behavior.
- **Architectural Refactoring:** Decoupled AapService into dedicated managers for Wi-Fi, Self-Mode, USB-Mode, Audio, and Video for improved performance and maintainability (thanks to @MrEAlderson and @o-jcardenass).
- **USB-Blacklist Filter:** Prevent unwanted non-Android USB peripherals from triggering connection prompts.
- **Clock & Status Display Option:** Added option to hide or show the status bar clock, phone signal, and battery level on the home screen (thanks to @MrEAlderson).
- **Per-Channel Audio Stream Selection:** Route Android Auto media, navigation, and speech audio to specific Android system audio streams with live audio test playback (thanks to @nicoruy).
- **Android Auto 17.4+ Compatibility Notice:** Added in-app guidance informing users about Google's breaking changes to third-party wireless launch triggers and pointing them to Developer Mode Headunit Server, Native Mode, or USB dongles.
- **Video Decoder Recovery & Transport Pacing:** Video pacing prevents shedding reference frames; improved hardware/software video concealment.
- **Android 4.x (API 16-19) Compatibility:** Fixed crashes, layout padding, and IME issues on legacy Jelly Bean / KitKat head units.
- **Orientation & Sensor Lock:** Resolved display distortion and landscape/portrait negotiation mismatches on portrait-panel devices.
- **Microphone Uplink & Permissions:** Improved microphone routing and reliability, with proper `FOREGROUND_SERVICE_MICROPHONE` lifecycle management.
- **Bluetooth Keyboard Stability:** Added config change handling so connecting or disconnecting a Bluetooth keyboard does not interrupt or restart the active projection session.
- **New Translations:** Added French 🇫🇷 (thanks to @phiDu-fr) and updated all 20 supported languages.

## v.3.2.6
- Fix settings UI crash and DPI input on older Android devices.
- Fix video decoding artifacts and improve decoder stream watchdog.
- Resolve wireless stack lockups where failures persisted until app restart.
- Restored classic USB device list.
- Reapply theme selection properly after settings backup import.
- Extended HUD mode (horizontal flip) across the entire application.

## v.3.2.5
- Fix black screen after app backgrounding and washed-out picture from dropped frames.
- Fix native headunit server socket leak.
- Car GPS: Continuously stream vehicle GPS fix when requested by phone.

## v.3.2.4
- **Video Decoder Recovery & Stability:** Fixed video stalls and black screen regressions by preventing busy H.264/H.265 decoders from being misidentified as corrupt streams and extending input buffer wait timeouts (300ms) for lower-spec hardware (Intel Atom / MediaTek).
- **Dynamic Video Reassembly Buffer:** Upgraded video fragment reassembly buffer to start at 2 MB and grow dynamically up to 8 MB for large 1440p and 4K keyframes.
- **Log Storage Location Setting:** Added an option to store log files in the public **Downloads** folder (`/sdcard/Download/OpenHeadunitLogs`) to grant easy file access on older head units with restricted app storage file managers.
- **USB Blacklist Filter:** Added USB device blacklist management allowing specific USB peripherals (VID/PID) to be ignored from triggering connection flows.
- **Steering Wheel Button (CarKeyReceiver) Fixes:** Restored and expanded broadcast key intent filters to support Geely, ECARX, FYT, and custom vendor media keys.
- **100% Complete Translations:** Synchronized and updated all settings, help dialogs, and support strings across all 19 supported languages.

## v.3.2.0
- **App Rebranding:** Renamed project from *Headunit Revived* to **Open Headunit** while maintaining package ID `com.andrerinas.headunitrevived` for seamless Play Store updates.
- **Android Auto 17.4+ Compatibility:** Updated connection workflow. On Android Auto 17.4+, Wireless Mode (including Wireless Helper) and Self-Mode require the Headunit Server (TCP 5277) to be running on the phone.
- **Theming & Customization:** Added a dedicated **Theming** settings section and **Customization** menu with support for choosing a custom Home Screen Background Image.
- **HUD Mode (Horizontal Flip):** Added HUD Mode setting to flip the display horizontally for windshield reflection projection (requires TextureView or GLES20 view mode).
- **Bluetooth Adapter Selection:** Added Bluetooth Adapter selection setting to pick specific Bluetooth controllers on dual-Bluetooth head units.
- **Reopen on Reconnection:** Added option to keep background monitoring active when exiting so the app automatically reopens when a USB device is reconnected.
- **Audio & Video Enhancements:** Audio focus management fixes, DUDU PiP fix, pixel aspect ratio controls, and automatic recovery from post-first-frame video display stalls.

## v.3.1.1-beta1
- **Static BSSID Setting:** Added a setting to manually enter the tablet's Wi-Fi Direct BSSID (MAC Address). This bypasses Android 12+ MAC address access restrictions (returning `02:00:00:00:00:00`) and allows manual setup of Wi-Fi Direct connections.
- **Adjustable Bluetooth Auto-Start Delay:** Added a preference setting in Wireless Helper to delay triggering the connection when Bluetooth connects (options: None, 2s, 5s, 10s, 15s, 20s, 30s) to give head units time to fully boot.
- **Wi-Fi Direct Handshake Improvements:** Fixed a race condition where duplicate `createGroup` retry tasks were launched in the background after a group had successfully started, resolving subsequent connection failures.
- **Background Execution Stability:** 
  - Registered mandatory foreground service types for background execution on Android 14+.
  - Dynamically managed wake locks (temporary during scanning, infinite while proxying AA data) to prevent the OS from suspending the helper service after 10 minutes.
- **ML Kit QR Code Scanner Crash Fix:** Added ProGuard rules to prevent R8 from stripping Google ML Kit components, resolving a startup crash when opening the QR scanner in release builds.
- **Keymap Focus Recovery:** Explicitly request focus for the touch overlay when window focus is regained or loading screens are hidden to ensure hardware and steering wheel buttons remain functional.
- **Helper Hotspot Strategy Constraint:** Auto-enabling the Wi-Fi hotspot is now properly constrained to only run under Strategy 4 (Headunit Hotspot), preventing it from disabling Wi-Fi when using other strategies like Wi-Fi Direct.

## v.3.1.0
- **Libusb Native USB Support:** Added a high-performance native USB stack wrapper using `libusb` as a selectable alternative to the Android system USB stack for improved compatibility and resolving device disconnect issues on some head units.
- **Portrait Layout Enhancements:** Fixed portrait layout scaling and overlay positioning on nearly square or compact displays.
- **Loading Screen Media Scaling:** Added a custom scale slider settings option for the custom loading screen media (images/GIFs/videos) to adjust scaling to fit various screen sizes.

## v.3.0.0
- **Custom Loading Screen:** Added support for setting a custom image, GIF, or video background to display while Android Auto is initializing.
- **Settings Backup & Reset:** Added complete export, import, and factory reset functionality for all configuration options.
- **Removed Legacy SSL:** Removed old deprecated C-based SSL libraries to improve security, maintenance, and reduce the overall APK file size.
- **Direct File Logging:** Added support for writing logs directly to a file (APPLOG_FILE) to bypass Android logcat permission restrictions on newer Android versions.
- **USB Disconnect Buffer:** USB connection is kept alive for 8 seconds to survive short USB dongle reboots or disconnects.
- **Car Headlight Signal (ILL+):** Implemented vehicle headlight signal integration for automatic day/night theme management.
- **USB Device Whitelisting:** Automatically ignores Apple devices (Vendor ID `0x05AC` / iPhones) and other incompatible USB peripherals to prevent connection interruptions.
- **QR Code Companion Setup:** Added a QR code generator for easy pairing and automatic setup of the companion **Wireless Helper** app.
- **Full-Screen Edge Gesture:** Added a two-finger swipe gesture from the right side to easily toggle between fullscreen mode and standard navigation bar mode.
- **Controls & Keymapping:** Mapped the Navigation Button key and resolved steering wheel auto-connect conflicts dragging the session into wireless flow during active USB connections.
- **Audio Stuttering Fixes:** Resolved audio stutter issues on some specific chipsets since v2.1.1.
- **Google Nearby Enhancements:** Optimized Nearby connections to prevent low video frame rate (0-2 FPS) issues.

## v.2.3.1
- **Audio Mixer & Static Audio Focus Fixes:** Added a software-based Audio Mixer to mix multiple audio streams (media, navigation, assistant) into a single stream, resolving volume routing issues and muting bugs on Chinese head units.
- **Cellular/WiFi Handover:** Fixed connection drops at cellular/WiFi borders by binding sockets to the WiFi network interface when available.
- **Samsung Compatibility:** Fixed issues with Samsung Modes & Routines shortcuts.
- **Orientation Handling:** Fixed wrong initial display orientation when launching the app while holding the phone at an angle.
- **AAWireless Compatibility:** Fixed USB connection errors on AAWireless dongles.
- **Bluetooth Multi-Device:** Added support for auto-starting connection on multiple Bluetooth devices.
- **Mic Routing Fix:** Corrected microphone input source mapping issues.
- **Vietnamese Language:** Added Vietnamese translation 🇻🇳.
- **Back Key Mapping:** Integrated back key routing and keymap support.

## v.2.3.0
- **Static Audio Focus & Software Ducking:** Added a setting to suppress system-level audio focus requests (ideal for devices where system FM Radio should play concurrently) and implemented software-based media volume ducking (by 60%) when navigation instructions play.
- **Orientation Normalization:** Fixed visual stretching, green/distorted rendering, and split-second handshake failures when starting the app in portrait mode while having a landscape target orientation configured.
- **Graceful Connection Recovery:** Added robust automatic recovery for wireless drops with an extended 20-second timeout window, showing a "Connection Interrupted" overlay during reconnection.
- **Automation & Shortcuts:** Restored app shortcuts and Bixby Routines launch behavior by directing static shortcuts to `AutomationActivity` to prevent task-switching flashes and activity duplication.
- **SDK 16 Stability:** Fixed media session initialization crashes on legacy Android versions (such as Android 4.2.2 API 17).
- **Overlay & Watchdog Fixes:** Shortened video watchdog to 1.5s for faster recovery and prevented the loading overlay from getting stuck during decoder restarts.
- **100% Battery USB Workaround:** Added support for automatic reconnection (within 1.5s) when phones detach USB accessory mode upon reaching full charge.
- **PiP & Gesture Navigation:** Fully supported Picture-in-Picture mode on Android 8.0+ and added a new multi-option exit menu triggered via a 2-finger swipe edge gesture.
- **Safety Toggles:** Added a "Fake Speed" toggle (enabled by default) to report virtual vehicle speed and bypass system driving video lockouts.
- **Wireless UI Refresh:** Modernized settings with segmented button selectors for wireless strategies and Nearby modes.

## v.2.2.2
- **Audio Routing:** Added support for **Separate Audio Streams**. This allows independent volume control for Media, Assistant, and Navigation (thanks to @Anton111111).
- **USB Stability:** Fixed an issue where the Android USB system prompt wouldn't appear. The prompt is now decoupled from Auto-Start behavior and can be toggled via the "Listen for USB Devices" setting.
- **Voice Quality:** Extended microphone debugging and added support for **NoiseSuppressor**, **AutomaticGainControl**, and **AcousticEchoCanceler** (hardware-dependent).
- **Adaptive UI:** Implemented dynamic rescale and UpdateUI logic for devices that report incorrect navigation bar dimensions.
- **Connectivity:** Fixed exit intent handling and improved steering wheel control compatibility across more devices.
- **Day/Night Fix:** Resolved a bug in Auto-Night mode affecting users in the UK and other specific timezones (thanks to @BinarySimple17).
- **WiFi Auto-Start:** Added "Auto-start on WiFi" setting. Automatically connect when a specific WiFi SSID is detected.
- **H.265 Optimization:** Implemented dynamic video buffer sizing. Uses 2MB for 1080p and 8MB for 4K to balance stability and performance.


## v.2.2.1
- **USB Stability:** Fixed a fatal error in USB connections introduced in 2.2.0. This is a critical hotfix for wired users.
- **Native Wireless Reconnection:** Implemented a non-blocking, event-driven handshake logic. Pokes (wake-up signals) are now precisely timed to fire only after Wi-Fi credentials are ready, ensuring the phone connects reliably every time.
- **Google Nearby Support:** Added auto-connect support for Google Nearby mode.
- **UI & Task Handling:** Resolved a bug where the app would appear twice in the "Recent Apps" launcher / App-Drawer.
- **Automation:** Fixed issues with routines and intents (e.g., `headunit://connect`) not working correctly.
- **Self Mode Fix:** Added specific error messages for Android 10 and below when attempting to use self-mode.
- **Improved Scaling:** Implemented a new approach for scaling and touch event processing to prevent visual and touch offsets.
- **Localization:** Added translations for USB permission error dialogs in all 15+ supported languages.

## v.2.2.0
- Added: Native AA. 🎉  Warning! This will only work on a limited amount of headunits! Most Android devices do not support connecting 2 Android devices via Bluetooth which is essential for this to work.
- Added: Google Nearby Support as connection method. Needs Wireless Helper 1.6.0 or later
- Added: Pip-Support
- Added: 4K in select
- Try to fix connection problems on WiFi
- Added: Intent and routine for starting the app directly to self mode
- Added: Force Scale Option for older devices on surface view
- Added: New Immersive Fullscreen with avoided notch area. This should fix problems for eg. Pixel Phones
- Enhanced: Video Decoder Error Handling
- Added: 2 new WiFi-Options for a WiFi-Direct. Thanks to @andrecuellar
- Added Japanese language 🇯🇵 thanks to @mattyann87
- Enhanced: Media Session Announcement. Thanks to @irwanrhmn
- New App-Icon without text for better visibility
- Fixed: USB modal appearing for non-Android Auto devices thanks to @andrecuellar
- Added: Create configurable audio queue and audio buffer in settings thanks to @irwanrhmn

## v.2.1.1
- **Hotspot Support:** Added "Enable Hotspot" option for devices where manual hotspot activation is preferred. (Note: Compatibility varies by device, especially on Android 13+).
- **Fake VPN Handler:** Implemented a workaround for newer Android Auto versions in offline mode to ensure reliable connections without active internet.
- **Audio Focus Enhancement:** Improved audio focus logic to resolve issues where sound wouldn't correctly route to the headunit/tablet.
- **Auto-Boot:** Added functionality to automatically start the app on device boot (thanks to @andrecuellar).
- **Legacy Support:** Fixed a layout crash occurring on older Android 4.2 devices.

## v.2.1.0
- **H.265 Video Optimization:** Eliminated artifacts on high-bitrate and 4K-capable hardware by increasing video buffers to 4MB and implementing full VPS/SPS/PPS NAL unit parsing.
- **BMW iDrive Support:** Mapped `KEYCODE_ENTER` to `KEYCODE_DPAD_CENTER` in the internal keymap, ensuring full compatibility with iDrive-style controllers.
- **Clean Exit on Disconnect:** Added a new "Exit on disconnect" setting. Replaced the "brutal" process kill with a graceful shutdown using a global `ExitIntent`.
- **UI Rescue Mode:** Added a secondary "Save" button at the bottom of the settings list. Insets and Fullscreen modes now save immediately (`settings.commit()`) to help users on buggy headunits where the top toolbar is inaccessible.
- **Robustness Fixes:** Resolved an infinite log spam issue in the transport layer during disconnects.
- **Improved Wireless Launch:** Implemented a robust hybrid trigger (Activity + Broadcast) to ensure Android Auto starts reliably on Gearhead 16.4+ (Android 14/15).
- **UI Refinements:** Fixed invisible navigation arrows in light mode and corrected the "Save" button text color in dark mode.
- **Localization:** Added "Wi-Fi is disabled" info toast in all 13 supported languages.
- **Dashboard Scaling:** Increased the maximum width of the home screen layout to 1200dp for better appearance on ultra-wide high-resolution displays (e.g., 1920x720).

## v.2.0.2
- **FPS Negotiation Fixed:** Resolved an issue where 60FPS settings were never correctly applied.
- **SSL Handshake Improvement:** Robust fix for truncated SSL messages on jittery connections.
- **New Visual Themes:** Added **Dark Mode** and **Xtreme Dark Mode** settings for the app itself (thanks to @andrecuellar).
- **Navigation Compatibility:** Removed redundant app category to ensure hardware NAV buttons correctly recognize the app.
- **SWC Refinement:** Fixed multiple button events and double/triple skip issues for steering wheel controls.
- **USB Permission Logic:** Improved permission request flow to prevent 'connection null' errors (thanks to @Bastel2020).
- **Video Scaling:** Added a setting to **Disable stretch to fit**, fixing distorted rendering on specific displays (thanks to @tsabaia).
- **Legacy UI Fix:** Improved touch screen accuracy when not in full-screen mode on older Android devices.
- **Dashboard Layout:** Fixed oversized icon-buttons on ultra-wide screens with small DPI.

## v.2.0.1
- **Fixed Android Auto 16.4 Compatibility:** Full support for the latest Android Auto updates (Intent/Receiver fix).
- **Improved Media Controls (SWC):** Enhanced support for steering wheel controls and automation apps (like MacroDroid). Added MediaSession callbacks to directly forward play, pause, and skip commands.
- **Fixed Multiple Volume Sliders:** Resolved an issue on modern devices (e.g. Pixel 9) where multiple volume sliders would appear in the system menu.
- **Improved Wi-Fi Direct Reliability:** Implemented a recursive discovery loop and "Ping Handoff" logic for more stable wireless connections.
- **Sauberer Shutdown:** Fixed an issue where the AA "Exit" button wouldn't fully terminate the wireless session and prevented unexpected disconnects when re-opening the app.
- **Added Romanian Translation:** Full support for the Romanian language (thanks to @LeeWiu).
- **Self Mode Fix:** Enhanced loopback connection using Network ID 0 for reliable offline startup.

## v.2.0.0
- **Native Wi-Fi Direct (P2P) Support:** Connect your phone to the headunit without a shared network or hotspot.
- **Refactored Connection Core:** Complete rewrite of internal handling using the new **CommManager**. Improved stability and faster handshakes.
- **Enhanced Fullscreen Logic:** Choose between **Immersive** (hide all), **Status Only** (keep navigation bars), or **Normal** view modes.
- **Auto-Optimization Wizard:** Automatically recommends the best Resolution, DPI, and Codec for your specific hardware.
- **Early MediaSession Initialization:** Resolved audio routing issues ensuring sound plays through the headunit.
- **GPS Speed Fix:** Accurate speed reporting by correcting internal unit conversions.
- **New Logging System:** Integrated log level control and file capture for easier debugging.

## v.1.15.1
- **Auto-Optimization Wizard:** Added a setup wizard to recommend the best hardware-based settings.
- **Self Mode Offline Fix:** Network ID 0 fix for reliable offline startup.
- **Improved Audio Routing:** Enhanced reliability by initializing MediaSession earlier.
- **GPS Speed Fix:** Corrected knots to mm/s conversion for accurate speed.

## v.1.15.0
- **Arabic Language Support:** Added full support for the Arabic language.
- **Day/Night Mode Intent:** New intent for manually setting maps theme.
- **Legacy UI Fixes:** New window flags for better fullscreen support on Android 4.1 - 4.4.
- **System Navigation Provider:** Registered OpenHU as an official navigation app.
- **LegacyOptimizer:** Performance improvements for single-core CPUs on older devices.

## v.1.14.3
- **App Shortcuts:** Added shortcuts for quick Connect/Disconnect.
- **Navigation Provider:** Registered as an official system navigation provider.
- **App Freeze Fix:** Optimized memory hygiene and FIFO handling.

## v.1.14.2
- **Crash Fix:** Resolved `SuperNotCalledException` in MainActivity.
- **Exit Logic:** Fixed issue where notification/exit buttons wouldn't close the app.

## v.1.14.1
- **USB Auto-Connect:** Integrated into "Auto-Connect Last Session".
- **USB Soft-Reset:** Automatic recovery from USB stalls without replugging.
- **Audio Overhaul:** Major focus and routing improvements via MediaSession.
- **Task Switching:** Leaving the app no longer breaks the connection.
- **Key-Sniffer:** Enhanced debugger for steering wheel and proprietary intents.
- **Navigation Registration:** OpenHU recognized as a navigation provider.
