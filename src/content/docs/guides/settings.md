---
title: Application Settings
description: Detailed explanation of all configuration options in Open Headunit.
---

Every configuration option in Open Headunit, in the order the app presents them. This page
describes **v4.2.2**.

The `Since` column is the release an option first shipped in. If an option below is missing from
your build, check that column first.

## Before you start: what decides which options you see

Four things hide options, and all four catch people out.

**Basic and Advanced tabs.** The Settings screen opens on **Basic**, which shows a curated subset.
Most of what follows is on **Advanced**. Every table below marks which tab a row appears on. The
search box at the top searches both tabs at once.

**Connection mode.** *Settings, General, Connection mode* is a multi-select of USB, WiFi and Self
Mode. It hides whole categories of settings you have said you do not use:

* the entire **Wireless Connection** category needs WiFi selected
* **Use Native USB Driver**, **Detect plugged-in phones/AA dongles**, **Automatically request USB permission** and the USB auto-start rows need USB
* **Use this unit's GPS in Android Auto** is hidden when Self Mode is the only mode selected
* **Platform** (*Android Auto*, *Apple CarPlay*, or *Both*) hides Android Auto–only rows when set to Apple CarPlay only

Selecting nothing means everything is shown.

**Mode-conditional wireless rows.** Under Wireless Connection, most rows only exist for one
wireless mode, and several only for one network transport within that mode. The tables below say
which.

**Help buttons.** Many rows show a (?) after the name. Tap the (?) to open the help text for that
row. A tap on the (?) never changes the row. Search also matches help text, so you can search for
what a row does. Some screens have a (?) in the toolbar that explains the whole screen.

## Saving

Screens do not all behave the same way, and this surprises people.

* **Save button:** Settings (main), Dark Mode, Auto-start, Auto-Connect, Vehicle information,
  Audio Streams, Microphone, Pixel density, Performance overlay. Nothing is written until you press
  Save.
* **Applied immediately, no Save button:** Loading screen, Customization, Locations, Quick
  Settings, Gestures, Bluetooth relay (ESP32), Device-Specific Settings, Pause automatic Wi-Fi
  searches.
* **Applied immediately even though the screen has a Save button:** on the main Settings screen,
  Connection mode, Screen mode, Screen orientation, Custom Insets, New WiFi Direct network
  identity, Re-measure the Bluetooth wake, and every row in the Debug category except Performance
  overlay.

The button reads **Save (Reconnect needed)** instead of **Save** when a change cannot take effect
until the projection session restarts.

## A note on the home screen banner

When a connection attempt fails for a reason the app can name (a masked BSSID, a hotspot it cannot
read, a P2P stack another app keeps cycling, a link too slow to carry video), the home screen shows
a banner explaining it. The banner is the only place those verdicts appear. It clears itself when
the condition goes away, and it is not a setting.

---

# Settings (main screen)

## General

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Auto-Optimize Settings | 1.15.1 | Basic | always | — | Opens the setup wizard again. It covers connection, video, display, audio, start-up, launcher, GPS and vehicle steps. It saves each step when you leave it. Start here for a black screen or wrongly sized UI. |
| Permissions | 3.2.0 | Advanced | always | — | Opens the permissions checklist. See its own section below. |
| Platform | 4.2.0 | Basic | always | Android Auto | Chooses whether Open Headunit runs **Android Auto**, **Apple CarPlay (experimental)**, or **Both**, and filters Settings and Home screen cards accordingly. |
| Connection mode | 3.2.0 | Basic | always | All | Multi-select of USB, WiFi, Self Mode. Controls which categories the rest of Settings shows. Applied immediately. |
| App Language | 1.13.3 | Basic | always | System Default | UI language. Applied immediately. |
| Vehicle information | 2.1.1 | Advanced | always | — | Opens the vehicle identity screen. See its own section below. |
| Head unit Bluetooth address | 1.0.0 | Advanced | always | Not Set | This head unit's own Bluetooth address, which the phone uses to recognise it in every connection mode. Leave it empty to detect it. Type it where Android returns a masked address. The dialog also holds the checkbox **Keep the phone's Media audio on over USB**. It stops Android Auto from turning off the phone's Bluetooth Media audio in a USB session. Phone calls may then stay on the phone. |
| Detect plugged-in phones/AA dongles | 2.2.2 | Basic | USB mode | On | Lets Android offer Open Headunit when a phone or Android Auto dongle is plugged in, and remember your choice. Off: Android does not offer it, so use the USB button and answer a dialog each time. Earlier builds listed it in Auto-start settings. |
| Automatically request USB permission | 4.2.0 | Advanced | USB mode | On | Automatically requests Android USB permission for plugged-in phones and wireless USB dongles after reboot or attach instead of waiting for Android's USB chooser. |
| Use Native USB Driver | 3.1.0 | Advanced | Android 5.0+, USB mode | Off | Uses libusb for the USB data path instead of Android's USB accessory stack. Fixes instability and random disconnects on some units and cables. Note it still opens the device through Android, so permissions and enumeration are unchanged. |
| Show Toast Messages | 3.2.0 | Advanced | always | On | Status popups on connect, disconnect and mode switching. |
| GAL Compatibility Mode | 4.1.0 | Advanced | always | Auto | Selects the Android Auto GAL protocol version announced to the phone (supports 1.6, 5.0, 5.1, 6.0 and 6.1). Moved to General in 4.1.0 with clearer help text. |

## Wireless Connection

Hidden entirely unless WiFi is one of your connection modes.

An informational banner at the top of this category warns that wireless Android Auto on a
2.4 GHz-only device leads to lag, stutter and disconnects.

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Wireless Mode | 2.2.0 | Basic | always | **Native** | Wireless Helper, Native, or Headunit Server. Each opens a different block of settings below. |

Choosing **Native** asks for the Bluetooth permission on Android 12 and newer, unless a Bluetooth
module carries the link. It then shows a compatibility notice and lets you continue, even when the
check predicts a problem. The app then checks what this unit can tell the phone about its network.
It asks you to type anything it is sure it cannot read.

### Wireless Mode: Wireless Helper

The companion Wireless Helper app on the phone triggers the connection. This path is now
deprecated: Native is the mode the app ships with, and Helper is kept for units where Native cannot
work.

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Helper Connection Strategy | 2.2.0 | Advanced | Helper mode | Google Nearby (Beta) | How the phone and head unit find each other. |
| Auto-Enable Hotspot | 2.1.1 | Advanced | strategy is Headunit Hotspot | Off | Starts this device's hotspot automatically. Needs the Modify system settings permission, and does not work on every device. |
| Hotspot band | 3.3.0 | Basic | strategy is Headunit Hotspot | Auto | See the hotspot rows under Native below. |
| 5 GHz channel | 3.3.1 | Basic | Headunit Hotspot, band is not 2.4 GHz only | Automatic | See the hotspot rows under Native below. |
| Wait for WiFi before WiFi Direct | 2.2.0 | Advanced | strategy is WiFi Direct | Off | On boot, waits for this unit's own WiFi to associate before starting the P2P group. |
| WiFi wait timeout | 2.2.0 | Advanced | previous row is on | 10 s | How long to wait, 5 to 30 seconds. |

Helper strategies: Common Wifi (NSD), WiFi Direct (P2P), Google Nearby (Beta), Phone Hotspot
(Host), Headunit Hotspot (Passive).

### Wireless Mode: Native

Implements the wireless Android Auto protocol directly, so the phone finds this unit in its own
Android Auto settings with no companion app. This is the default mode.

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Network transport | 3.2.2 | Basic | Native mode | WiFi Direct | Whether the phone joins a WiFi Direct group this unit creates, or this unit's own hotspot. |

#### Network transport: Hotspot

The phone joins this device's hotspot rather than a WiFi Direct group. Switch the hotspot on before
connecting.

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Auto-Enable Hotspot | 2.1.1 | Advanced | Hotspot transport | Off | Starts the hotspot automatically. On Android 8 and later, uses a local-only hotspot by default; a companion setting lets you keep the system hotspot instead. Asks for the Modify system settings permission when using the system hotspot. |
| Keep the system hotspot | 4.1.0 | Advanced | Android 8.0+, Hotspot transport | Off | Uses Android's system tethering hotspot instead of an app-managed local-only hotspot. |
| Hotspot band | 3.3.0 | Basic | Hotspot transport | Auto | Auto asks for 5 GHz and falls back to 2.4 GHz. 2.4 GHz is reliable up to 720p, so pick 5 GHz only above that. |
| 5 GHz channel | 3.3.1 | Basic | band is not 2.4 GHz only | Automatic | Pins the channel instead of letting the driver pick. Automatic, 36, 40, 44, 48, or 149. Replaces the 3.2.6 "P2P Legacy 5 GHz Upper Band" toggle, whose value became channel 149. |
| Hotspot name (manual) | 3.0.0 | Basic | Hotspot transport | Auto | Only needed where Android refuses to report the hotspot's own name. Leave blank to read it automatically. |
| Hotspot password (manual) | 3.0.0 | Basic | Hotspot transport | Auto | Same, for the passphrase. |
| Hotspot network interface | 3.2.2 | Basic | Hotspot transport | Auto | Which interface hosts the AP. Leave blank to work it out. Common names are ap0, wlan0, wlan1, wlan2, softap0, ra0. |
| Set up by QR code | 3.3.1 | Advanced | Hotspot transport | — | Shows a code carrying this unit's wireless details for the phone to scan. **Currently does nothing on the phone side, through no fault of the head unit. See below.** |

**About the QR code.** The code Open Headunit draws is correct and the phone resolves it, but
Android Auto rejects it before it reads the code's contents, because the feature is switched off in
Android Auto itself. Measured on Android Auto 17.5 (Gearhead 17.5.663204, Android 15): the phone
shows **"Can't connect with Wi-Fi. Your phone doesn't support Wi-Fi connections. Try connecting
with Bluetooth or a USB cable"** and records nothing. That same message also covers an Android 11
minimum check, and it never means the code was unreadable, which is a different message ("There was
a problem reading the QR code"). Until Google enables it, set the connection up from Android Auto's
own wireless settings on the phone. The option is here for when they do.

#### Network transport: WiFi Direct

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| WiFi Direct band | 3.3.0 | Basic | WiFi Direct transport | Auto | Auto asks for 5 GHz and falls back to 2.4 GHz, and on Android 9 and older asks for a 5 GHz channel first. |
| 5 GHz channel | 3.3.1 | Basic | band is not 2.4 GHz only | Automatic | As above. Automatic, 36, 40, 44, 48, 149. |
| Restart WiFi when WiFi Direct gets stuck | 4.0.0 | Advanced | WiFi Direct transport | Off | Switches WiFi off and on by itself if WiFi Direct jams, which can happen after the app closes mid-session. Needs root or local ADB. It never runs during a session. Turning it on asks for root, or tests ADB, at once. |
| Keep the same WiFi Direct network | 3.3.1 | Advanced | WiFi Direct transport | **On** | Asks for the group with the same name and password every time, so the phone can rejoin a network it already knows instead of treating each session as a first-time setup. |
| Details of the network your phone is offered | 3.5.0 | Basic | WiFi Direct transport | — | Shows the name, password and address of the last network this unit offered the phone. You can copy the password from there. It also says when the address could not be read, or when the system used another name and password. |
| WiFi Direct name and password | 3.5.0 | Basic | Android 10 or newer, WiFi Direct transport, previous keep-network row is on | Chosen by the app | Lets you type the network name and password for the WiFi Direct group. **Pick new ones for me** makes the app choose a new pair. Changing the password also changes the name, because a phone cannot rejoin a network with the same name and a new password. |
| New WiFi Direct network identity | 3.3.1 | Advanced | Android 9 or older, WiFi Direct transport, Keep the same WiFi Direct network is on | Chosen at the next connection | On these versions the system picks the name and password. This row makes it forget its saved group, so it picks a new pair. Use it if the phone has a stale profile for this unit. |
| Leave this unit's WiFi network while connecting | 3.3.1 | Advanced | Android 14 or older, WiFi Direct transport | Auto | Auto, Always or Never. Decides whether this unit leaves its own WiFi network while the phone connects, so the group can use a 5 GHz channel. Auto leaves only when the radio has a 5 GHz band and the network is on 2.4 GHz, or when the group is forced to 2.4 GHz beside a 5 GHz network. A 2.4 GHz-only unit stays joined. From Android 10 to 14 it needs the "display over other apps" permission, and the screen says so. |

#### The rest of Native mode

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Keep the offline VPN up while connected | 3.3.0 | Advanced | Native mode, Android 5.0+, GitHub build only | Off | Brings this app's offline VPN up for a Native wireless session, so Android does not route projection traffic over mobile data. Enabling it raises the system VPN consent dialog. Released automatically once the session is up. |

### Wireless Mode: Headunit Server

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Server Mode | 1.12.0 | Advanced | Headunit Server mode | — | **Manual:** you start the server on the phone yourself, from Android Auto's developer settings, "Start head unit server". **Auto:** asks which network the phone and unit share, waits on the phone's hotspot if selected, and searches port 5277. |
| Automatic WiFi scan | 4.1.0 | Advanced | Headunit Server mode | Off | Periodically scans for the configured phone hotspot to help slow head units join automatically. |
| Auto-Enable Hotspot | 2.1.1 | Advanced | Server Mode is Auto | Off | Starts this device's hotspot while searching. Experimental. |

### Applies to more than one mode

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Static BSSID (MAC Address) | 3.1.1 | Advanced | Native mode, or Helper with the WiFi Direct strategy | Auto | The unit's own WiFi address for the network the phone joins, typed by hand. With WiFi Direct it sets the group's address. With the hotspot it sets the hotspot's address. Only needed where nothing on this device reports one; the log names every source that was asked. An address the app reads always comes before a typed one. A masked address makes the phone reject the credentials. |
| Pause automatic Wi-Fi searches (Shizuku) | 4.0.0 | Advanced | Android 8.0+ | Off | Opens the screen that pauses Android's automatic Wi-Fi searches during a Native wireless connection. See its own section below. |

### Bluetooth

Native mode only. This group sits at the end of Wireless Connection. If a Bluetooth module carries
the link, the app shows a note instead of the phone-choice rows: the module manages phone pairing,
connection priority and driver selection.

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Driver Selection | 3.4.0 | Advanced | Native mode, no Bluetooth module in use | Auto | How to pick a driver when several paired phones are in the vehicle. **Disabled:** the app never asks, and the WiFi button connects to the most likely phone. **Auto:** the app asks only when it cannot tell which phone is the driver. **Always Ask:** the app asks each time it opens with more than one phone paired. |
| Auto-Connect Countdown | 3.4.0 | Advanced | Driver Selection is not Disabled | 10 s | Countdown before the app connects to the most likely phone, 3 to 30 seconds. Tap a phone before the end to choose it yourself. |
| Preferred Phone | 3.4.0 | Advanced | Driver Selection is not Disabled | None | The phone the app picks first when more than one paired phone could be the driver. Only phones show in the list. |
| Device to wake for wireless Android Auto | 3.3.1 | Basic | no Bluetooth module in use | Not set | Which phone this unit briefly connects to over Bluetooth to wake Android Auto up. **Separate from Auto-start on Bluetooth since 3.3.1**: before that, a completed handshake added the phone to the auto-start list whether or not you wanted it there. |
| Wake every paired device | 3.3.1 | Basic | no device chosen above | On | With nothing chosen, connect briefly to every paired device in turn instead. |
| Phones (ordered list) | 4.1.0 | Basic | Native mode, no Bluetooth module in use | Paired devices | One ordered list of paired phones that decides which phone wakes and connects first. Replaces the separate preferred-phone and wake-device choices. |
| Bluetooth Adapter | 2.3.1 | Advanced | no Bluetooth module in use | bluetooth_manager | Which Bluetooth controller to use for the handshake. Only matters on dual-Bluetooth head units, which have to be told apart by system service name because their MAC addresses are masked. |
| Re-measure the Bluetooth wake | 3.5.0 | Advanced | no Bluetooth module in use | — | To start wireless, the app can break this unit's hands-free link to the phone. The app tests once whether the link comes back. If it does not, the app stops doing this, and the row reads **Held back on this unit**. Tap to clear the result, so the app tests again at the next connection. Hands-free can drop for a moment during the test. The row also reads **Not measured yet** or **Safe on this unit**. |
| Last phone connected through the module | 3.5.0 | Advanced | a Bluetooth module carries the link, and a phone is known | — | Read-only. Shows the last phone that connected through the module. |
| Bluetooth your phone pairs with | 4.0.0 | Basic | Native mode, more than one choice | Detect automatically | Wireless Android Auto first reaches this unit over Bluetooth, then moves to WiFi. Choose the Bluetooth your phone is paired with: Detect automatically, This unit's own Bluetooth, Car Bluetooth module (ZLink), Car Bluetooth module (ZJ), Car Bluetooth module (FYT BLINK), or ESP32 relay board. The row lists only the choices this unit can use, and it is hidden when there is only one. Only one route runs, so a choice turns the others off. This one row replaces the separate on/off rows for each module. |
| Bluetooth relay (ESP32) | 4.0.0 | Basic | ESP32 relay board is chosen | — | Opens the relay screen. See its own section below. |
| Test the head unit's Bluetooth module | 3.4.0 | Advanced | the ZLink module is offered or chosen | Tap to run | Tests whether this unit's own Bluetooth module can carry the wireless Android Auto handshake. The test runs for about two minutes and shows each stage on the row. The test can change the module's Bluetooth state. Export the log after the test. |

## Graphics

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Resolution | 1.0.0 | Basic | always | Auto | What this unit asks the phone to send. Choosing higher than your panel, or 1440p and above, raises a confirmation offering the recommended value instead. |
| Screen orientation | 1.10.2 | Basic | always | System Default | Forces an orientation. Applied immediately. |
| Screen mode | 1.3.0 | Basic | always | Immersive (Overlay Notch) | Which system bars are visible. Applied immediately. |
| Video fit | 3.4.0 | Advanced | always | Stretch to fill | How the negotiated video is fitted into the display: **Stretch to fill** (fills screen, may distort), **Fit with bars** (preserves aspect ratio, adds letterbox/pillarbox bars), or **Fill by cropping** (fills screen without distortion, crops outer overflow). Replaces the old binary "Stretch to fill screen" toggle. |
| Pixel density (DPI) | 1.3.0 | Basic | always | Auto | Opens the DPI screen. See its own section below. |
| Custom Insets (Margins) | 1.13.0 | Advanced | always | 0, 0, 0, 0 | Left, top, right and bottom margins in pixels, with a live preview. Essential on units whose system bars sit over the app's own buttons. The plus and minus buttons step by 10 and stop at 0; a typed value is taken as it is, with no upper limit. Applied immediately. |
| Pixel aspect ratio | 3.2.0 | Advanced | always | 10000 | Correction for non-square pixels, times 10000, so 10000 means square. Fixes stretching on ultrawide and panoramic automotive panels. |
| View mode | 1.2.0 | Basic | always | **TextureView** | Which rendering backend draws the projection. |
| HUD Mode (Horizontal Flip) | 3.2.0 | Advanced | always | Off | Mirrors the picture horizontally for windshield reflection. Requires TextureView or GLES20; it does not work with SurfaceView. |
| Second screen | 4.1.0 | Advanced | always | Off | Offers Android Auto a second display (such as an instrument cluster) and routes its picture to a secondary Android display, the network, a USB adapter, or an RTP receiver (4.2.0 adds 0.1 s RTP refresh and optional `aux-network-picture-width`/`height` sub-frame sizing). |

**Resolution:** Auto, 480p (800x480), 720p, 1080p, 1440p (2K), 2160p (4K). The list marks the
resolution recommended for your panel, and flags anything 2560 pixels wide or more as high
bandwidth. 1440p and above are only negotiated when an HEVC decoder is available (hardware, or
software when you have forced software decoding) and the device runs Android 7 or newer. Otherwise
the choice is silently capped to what the panel and decoder can carry.

**Screen mode:** Normal (All bars visible), Immersive (Overlay Notch), Hide status bar only,
Immersive (Avoid Notch).

**View mode:** SurfaceView, TextureView, GLES20. TextureView is the default. GLES20 is required for
the Android Auto monochrome option.

**Screen orientation:** System Default, Auto (Sensor), Landscape (0 degrees), Landscape Reverse
(180 degrees), Portrait (90 degrees), Portrait Reverse (270 degrees).

## Video

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Video Codec | 1.5.0 | Basic | always | Auto | Auto, H.264 or H.265. The app announces exactly one codec to the phone, so this is a real choice and not a preference order. |
| FPS Limit | 1.5.0 | Basic | always | **60** | 30 or 60. 30 is steadier on a weak link. |
| Lower video on a 2.4 GHz link | 3.3.1 | Advanced | always | **On** | On a 2.4 GHz link, asks the phone for at most 720p, 30 fps and AAC audio instead of your video settings, because that link cannot carry more without a blank picture. Turn it off to get exactly what you set. |
| Force Software Decoding | 1.5.0 | Advanced | always | Off | Decodes video on the CPU. May fix a black screen or a crashing hardware decoder, at a cost in performance. |
| Software Decoder Source | 3.1.1 | Advanced | previous row is on | Bundled FFmpeg | Which software decoder to use: the FFmpeg build shipped with the app, or the device's own MediaCodec software decoder. |
| Request decoder low-latency mode | 3.3.0 | Advanced | always | Off | Sets the vendor low-latency key when configuring the video decoder, for more responsive touch on capable hardware. Falls back automatically if the decoder rejects it. |

## Audio

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Audio Sink | 1.8.0 | Basic | always | On | Whether this unit plays Android Auto's audio at all. Off leaves the sound on the phone. Calls never use this audio. |
| Maps Audio Only | 4.2.1 | Advanced | Audio Sink on | Off | Keeps system sounds and navigation speech/guidance audio while omitting the media sink and hands-free Bluetooth service, so music and calls stay on the phone. |
| Static Audio Focus | 2.3.1 | Advanced | Audio Sink on | Off | Makes the phone believe audio focus is always held, so a generic head unit does not lose its audio routing. Also ducks media in software while a navigation or assistant prompt plays, and restores it 1.5 seconds after the prompt ends. |
| Pause Other Audio During Playback | 3.2.4 | Advanced | Audio Sink on | Automatic | Whether Android Auto playback takes system audio focus, which silences other sources such as a built-in FM radio. Automatic, Always, or Never. |
| Audio Streams | 3.3.0 | Basic | always | — | Opens the per-channel routing screen. See its own section below. |
| AAudio output | 3.5.0 | Basic | Android 8.0+ | Off | Plays Android Auto media through AAudio, a low-latency output. Turn it on if the sound comes later than the picture. If AAudio cannot start, the app uses its normal audio output. |
| Use AAC Audio | 1.8.0 | Advanced | always | Off | Requests compressed audio instead of PCM to save wireless bandwidth. Experimental. |
| Hardware DSP Equalizer Trigger | 3.2.0 | Advanced | always | Off | Attaches a dummy equalizer effect to the audio session to force hardware DSP routing on head units that need it. Leave it off if you use ViPER4Android or similar. Needs a reconnect. |
| AA now playing on media session | 2.2.1 | Advanced | always | Off | Mirrors the phone's track title, artist, duration and album art into this device's system media session and notification, so a dashboard or lock screen can show it. |
| Auto-resume playback on reconnect | 3.3.1 | Advanced | always | Off | If music was playing when a connection dropped, resumes it automatically when the phone comes back within 60 seconds. |
| Microphone Settings | 1.0.0 | Basic | always | — | Opens the microphone screen. See its own section below. |
| Audio Volume Offset | 1.14.0 | Basic | always | 100% each | Independent gain for the three Android Auto audio channels, 0 to 200 percent. |
| Music time correction | 4.0.0 | Basic | always | OHU | When music arrives a little too fast or too slow, the app plays it slightly faster or slower to keep its sound queue level. This row picks the method: OHU, WSOLA, Phase Vocoder, Phase Vocoder Short or Phase Gradient. The methods other than OHU add some delay and apply only to PCM music. Navigation, voice, system sounds and AAC always use OHU. Reconnect to apply. |
| Audio Latency Multiplier | 2.2.0 | Advanced | always | **16x** | Size of the internal audio buffer, as one of 1x, 2x, 4x, 8x, 16x. 16x holds about 400 ms of sound, and 1x holds 25 ms. Lower means less lag and better voice commands; higher means less stuttering on an unstable link. |
| Audio Queue Capacity (Backpressure) | 2.2.0 | Advanced | always | **50 chunks** | How many audio chunks may wait to be played before the app starts dropping them. Bounding this stops audio drifting further and further behind on a slow link. Choices are 10, 20, 50, or Unbounded. |
| Send volume buttons to phone | 4.1.0 | Advanced | always | Off | Forwards hardware/steering-wheel volume button presses to the phone instead of adjusting only the head unit volume. |
| Speed-dependent volume | 4.1.0 | Advanced | always | Off | Automatically adjusts playback volume based on vehicle/GPS speed. |

**Pause Other Audio During Playback.** *Automatic* takes focus, then gives up permanently for this
device if it notices that taking focus is what silenced the phone in the first place, which is what
happens when the phone is also connected as a Bluetooth audio sink. Re-picking the mode clears that
memory. *Always* and *Never* do exactly what they say.

**The three audio channels** are Media, Guidance/Navigation, and System Sounds/Notification.

## Automation

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Auto-start settings | 2.1.0 | Basic | always | — | Opens the auto-start screen. See its own section below. |
| Auto-Connect Settings | 1.15.0 | Basic | always | — | Opens the auto-connect screen. See its own section below. |
| Close app on disconnect | 2.1.0 | Advanced | Use as Car Launcher is off, and the app is not the default Home app | Off | Closes the app when Android Auto disconnects, so the unit goes back to its own screens. If Reopen on reconnection, Start on boot or Start on screen on is on, the app warns you first, because those want the app open. |
| Exit stops everything | 4.2.0 | Advanced | always | Off | Stops background services and removes Open Headunit from Android's Recent Apps overview (`finishAndRemoveTask()` on API 21+) when you choose Exit. |
| Stay in Android Auto during calls | 3.3.0 | Advanced | always | On | Brings the projection back over a unit's or phone's own call screen when a call starts (expanded from Self Mode / FYT to all connected sessions in 4.2.0). |
| Keep calls on the phone | 4.2.0 | Advanced | always | Off | Keeps the head unit's own hands-free client off the phone during a session (via silent HFP hold, or vendor BT service on hzbhd / Boda AC8257 units) so calls stay on the phone. Call audio then comes from the phone rather than the car speakers. |
| Lock again when idle | 4.2.0 | Advanced | Show over lock screen is on | Off | Automatically re-locks the device after an idle timeout (15 s to 5 min) when "Show over lock screen" is enabled. |
| Android Auto Exit Action | 3.4.0 | Advanced | always | Disconnect Session | What happens when you tap Exit in Android Auto or the OEM "Return to Car" icon in CarPlay: **Return to OEM Launcher (Minimize)**, **Return to App Home**, or **Disconnect Session**. |
| Allow external configuration | 3.4.0 | Advanced | always | Off | When enabled, allows external automation applications (Tasker, MacroDroid, ADB) to change settings remotely via broadcast intents (`AutomationReceiver`). |

## Input Settings

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Keymap | 1.0.0 | Basic | always | — | Opens the key mapping screen. See its own section below. |
| Gestures | 4.0.0 | Advanced | always | — | Opens the two-finger gestures screen. See its own section below. |
| Enable Rotary Controller | 2.1.0 | Advanced | always | Off | Announces support for physical rotary knobs and wheels, iDrive style. Turn it off if your touch screen stops working correctly. |
| Send Media Buttons To Android Auto | 3.2.4 | Advanced | always | Always | Whether steering wheel and hardware media buttons (play, pause, next, previous) reach Android Auto or stay with the head unit's own player. Always, Automatic, or Never. |
| Show over lock screen | 4.1.0 | Advanced | always | Off | Displays the map and turn-by-turn directions while the device is locked, without sending touch input to the phone. |

Only the media buttons are affected by that last row. Rotary controllers, the D-pad, Back and Enter
always reach Android Auto.

## Navigation

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Use this unit's GPS in Android Auto | 1.0.0 | Basic | not Self-Mode-only | On | Android Auto takes the car's position from this unit, not from the phone. Turn it on when this unit has a GPS antenna with a better view of the sky than the phone. The app sends only a real GPS fix. If this unit loses its fix for a while, the phone uses its own location again. Applies at the next connection. |
| Navigation notifications | 2.0.1 | Advanced | always | Off | Posts turn-by-turn directions and the current street as Android notifications. Intended for debugging. |
| Share navigation with apps | 4.1.0 | Advanced | GitHub build only | Off | Opt-in setting that sends turn-by-turn navigation broadcasts to user-selected apps on the head unit. |

Open Headunit also registers itself as a system navigation provider, which lets vehicle systems
that look for one (BMW iDrive and similar) pick up directions for an instrument cluster or HUD.
That is not a setting; it is always on.

## Theming

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Loading screen | 3.0.0 | Basic | always | Default | Opens the loading screen editor. See its own section below. |
| Customization | 3.3.0 | Basic | always | — | Opens the home screen appearance editor. See its own section below. |
| Dark Mode Settings | 1.0.0 | Basic | always | — | Opens the dark mode screen. See its own section below. |
| Hide the Clock | 3.3.0 | Advanced | always | Off | Asks Android Auto not to show its own clock. Use it when this unit already shows a clock. Applies at the next connection. |
| Hide the Phone's Signal | 3.3.0 | Advanced | always | Off | Asks Android Auto not to show the phone's signal strength. Some newer Android Auto versions ignore this request. |
| Hide the Phone's Battery Level | 3.3.0 | Advanced | always | Off | Asks Android Auto not to show the phone's battery level. Same caveat. |
| Hide the Exit Button | 4.1.0 | Advanced | GAL 5.0+ | Off | Asks Android Auto to hide its return-to-car exit arrow (`NATIVE_UI_AFFORDANCE`). Applies at the next connection. |
| System bar color | 4.1.0 | Advanced | always | Default | Sets a custom color for the Android system bars using an RGB picker with automatic icon contrast (follows System theme signal per theme in 4.2.0). |
| System theme signal | 4.2.0 | Advanced | always | Off | Follows a head unit's own light/dark system setting when it never changes Android night mode (includes a BAIC BJ30/BJ30E `key_c52x_skin` profile and custom key/value detection). |

## More Features

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Use as Car Launcher | 3.5.0 | Basic | always | Off | Registers Open Headunit as a system Home screen app (CarLauncherAlias), opening when the car or head unit Home button is pressed. |
| Default Home App | 3.5.0 | Advanced | Use as Car Launcher is on | Not set | Shows whether this app is the default Home app (**Active** or **Not set**). Tap it to ask the system to make this app the default. The Home button opens this app only while it is the default. |
| Floating Launcher Button | 3.4.0 | Advanced | always | Off | Displays a floating button over the OEM launcher and other apps to return quickly to Open Headunit. Requires the "Display over other apps" permission. |
| Connection Status Indicator | 3.5.0 | Advanced | floating button is on | Off | Uses Disconnected Opacity when no phone is connected, and Floating Button Opacity while a phone is connected. At 0% disconnected opacity, the button is hidden and lets taps through. |
| Floating Button Size | 3.4.0 | Advanced | floating button is on | 60 dp | Adjusts button size (32 dp to 120 dp). |
| Floating Button Opacity | 3.4.0 | Advanced | floating button is on | 80% | Adjusts transparency while connected (10% to 100%). |
| Disconnected Opacity | 3.5.0 | Advanced | connection status indicator is on | 10% | Transparency of the floating button when no phone is connected (0% to 100%). |
| Horizontal Position (X) | 3.4.0 | Advanced | floating button is on | 0% | Resting position of the button, from the left edge (0%) to the right edge (100%). The button always stays on the screen. |
| Vertical Position (Y) | 3.4.0 | Advanced | floating button is on | 54% | Resting position of the button, from the top edge (0%) to the bottom edge (100%). |
| OEM App Conflict Management (ADB) | 3.4.0 | Advanced | always | — | Finds factory apps on this unit that take over USB or Bluetooth connections before this app can. You can disable and stop each one, or restore it later. Needs root, or ADB over the network on port 5555 of this unit. An option disables these apps each time this app starts. |
| Device-Specific Settings | 4.0.0 | Advanced | always | — | Opens fixes for supported head unit models. See its own section below. This row shows on Advanced only, also while you search. |

## Backup and reset

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Export settings | 3.0.0 | Advanced | always | — | Saves a JSON backup. Redacts sensitive credentials (Wi-Fi passwords, BSSID overrides). Offers a file picker, Downloads folder, app backup folder, or share sheet. |
| Import settings | 3.0.0 | Advanced | always | — | Restores from a backup, from a picker, Downloads, or the app backup folder. Restoring anything that affects video or audio restarts the session. |
| Reset to Defaults | 1.0.0 | Advanced | always | — | Clears all configuration, cached data and auto-connect state, then restarts the app on factory defaults. Asks first. |

## Debug

| Setting | Since | Tab | Shown when | Default | What it does |
|---|---|---|---|---|---|
| Performance overlay | 3.5.0 | Advanced | always | — | Opens the performance overlay sub-screen to choose corner position, toggle individual metric lines (FPS, CPU, Temperature, Frame age, Battery, Free memory, WiFi signal, and in 4.2.0 an optional live Link bit-rate line), and reorder the lines. |
| Log Level | 2.0.0 | Advanced | always | Info | Verbose, Debug, Info, Warning, Error, Silent. **Silent also switches background capture off.** Bug reports usually need Verbose: Info omits the connection lines that carry the signal. Applied immediately. |
| Log Source | 3.0.0 | Advanced | always | Logcat | **Logcat:** the Android system buffer, which needs ADB permissions on newer Android versions. **Direct to file:** the app writes its own events straight to a file, which needs no permission. |
| Log Storage Location | 3.2.3 | Advanced | always | Default (App Storage) | Default keeps logs in the app's private folder; Downloads Folder puts them somewhere a file manager on a legacy head unit can actually reach. Asks for storage permission. |
| Start Capturing Logs | 2.2.2 | Advanced | always | Off | Begins recording. The row turns into Stop Capturing Logs while it runs. |
| Export Logs | 2.2.2 | Advanced | always | — | Saves the captured log somewhere you can attach it to a bug report. |
| Force memory profile | 3.2.6 | Advanced | always | Measure | Overrides the app's own measurement of how much memory this device has, which sets the video buffer budget. Measure, Constrained, Normal, Ample. Applied immediately. |
| Simulate a slow decoder | 3.3.0 | Advanced | always | Off | Holds each frame for a fixed delay before feeding it to the decoder, to reproduce a slow-decoder fault. Off, 10 ms, 25 ms, 40 ms, 100 ms. Applied immediately. |
| Video fault injection | 3.2.6 | Advanced | always | Off | Deliberately damages the video stream to test the decoder's recovery. Off, drop first fragment, drop middle fragment, drop last fragment, hide start code, drop middle fragment in reader. Applied immediately. |
| Fault rate (one in N) | 3.2.6 | Advanced | fault injection is on | 1 in 300 | How often to inject. 1 in 10, 30, 100, 300, 1000, 3000. |
| Fault budget | 3.2.6 | Advanced | fault injection is on | Whole session | Stops injecting after a set number of faults, or keeps going all session. 5, 10, 30, 100 faults. |

## Info

| Setting | Since | Tab | Shown when | What it does |
|---|---|---|---|---|
| Version | 1.0.0 | Basic | always | The installed version. |
| Check for updates | 3.5.0 | Advanced | always | Checks on demand whether a newer version of Open Headunit is available on GitHub and allows downloading and installing the release APK. |
| Report a problem | 3.2.0 | Basic | always | Help text, the reporting rules, and a QR code that opens the issue list on another device. A free GitHub account is needed to file one. |
| About &amp; Support | 1.0.0 | Basic | always | Project information. |

---

# Vehicle information

Reached from *Settings, General*. Everything here is sent to Android Auto every time you connect.
Has a Save button.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Display name | 2.1.1 | Open Headunit | The name your phone shows for this vehicle. |
| Make (vehicle) | 2.1.1 | Google | Vehicle manufacturer, for example Honda or Toyota. |
| Model (vehicle) | 2.1.1 | Desktop Head Unit | Vehicle model, for example Civic or Corolla. |
| Year | 2.1.1 | 2025 | Vehicle year. Rejected if it is not a valid year, or later than this one. |
| Vehicle ID | 2.1.1 | headlessunit-001 | Internal identifier only. **Changing it makes your phone treat this as a different car and reset your Android Auto preferences for it.** |
| Vehicle Type | 3.3.0 | Car | Car, Truck, or Motorcycle. Forced to Motorcycle whenever the head unit microphone is switched off, because that is what makes the phone record for itself; the screen says so when it happens. In 4.2.0 you can also select the car's own Bluetooth link so a session reports as a car while connected to it. |
| Right-hand drive | 1.10.0 | Off | Positions the projected UI for right-side driving. |
| Make (head unit) | 2.1.1 | Google | Head unit manufacturer. |
| Model (head unit) | 2.1.1 | Desktop Head Unit | Head unit model. |

**A warning the app gives you in place, worth repeating here:** setting a real car brand as the
make shows that brand's logo on the Android Auto exit button, but Android Auto then stops listing
apps you installed from outside the Play Store. Set it back to `Google` to get those apps listed
again.

---

# Dark Mode Settings

Reached from *Settings, Theming*. Has a Save button. Two independent selectors: one for the app's
own interface, one for the projected Android Auto interface.

## Dark Mode (Application)

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Dark Mode (Application) | 2.0.2 | always | Automatic (System) | How the app's own interface picks light or dark. |
| Use Extreme Dark | 2.0.2 | theme is not a fixed one | Off | Pure black background when dark is active, for OLED panels. |
| Light Sensitivity / Brightness Level | 2.0.2 | theme is Light Sensor or Screen Brightness | 100 | The threshold to switch at. The row shows the current live reading beside it, so you can pick a number that means something. |
| Night Mode Start Time / End Time | 2.0.2 | theme is Manual Time | 19:00 / 07:00 | When to switch. |
| Sunrise/sunset location | 3.2.0 | theme is Auto (Sunrise/Sunset) | GPS (automatic) | GPS, or a fixed point you pick once. A fixed point works with no GPS at all. |
| Enter coordinates | 3.2.0 | previous row is Fixed point | 32.0864, 34.7558 | Latitude and longitude, typed or picked on a map. |

**App theme options:** Automatic (System), Clear, Dark, Extreme Dark, Auto (Sunrise/Sunset), Manual
Time, Light Sensor, Screen Brightness, Car Headlight Signal (ILL+), Location (by area).

*Car Headlight Signal (ILL+)* follows the illumination line the car's own wiring provides, so the
app goes dark exactly when the headlights come on.

## Dark Mode (Android Auto)

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Dark Mode (Android Auto) | 1.0.0 | always | Auto (Sunrise/Sunset) | The same idea, applied to the projected Android Auto interface. For Auto, the row shows the computed sunrise and sunset. |
| Light Sensitivity / Brightness Level | 1.11.0 | Light Sensor or Screen Brightness | 100 | As above. |
| Night Mode Start Time / End Time | 1.11.0 | Manual Time | 19:00 / 07:00 | As above. |
| Sunrise/sunset location and coordinates | 3.2.0 | Auto, and the app theme is not also Auto | GPS | Shared with the pair above; shown once. |
| Make Android Auto Monochrome | 2.0.2 | night mode is not Clear | Off | Desaturates the projected picture at night to cut glare. **Requires the GLES20 view mode**, and offers to switch you to it. |
| Desaturation | 2.0.2 | previous row is on | 100% | How far to desaturate, 0 to 100 percent. |

**Android Auto night mode options:** Auto (Sunrise/Sunset), Clear, Dark, Manual Time, Light Sensor,
Screen Brightness, Car Headlight Signal (ILL+), Location (by area).

## ILL+ Calibration

Only shown when either selector above is set to *Car Headlight Signal (ILL+)*. Some units report
the headlight signal the other way round. This group fixes that.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Current car_mode | 4.0.0 | an ILL+ selector is set | — | A note that shows the live `car_mode` value and the mapping in force: **0 = Day, non-zero = Night**, or the inverted one. When the unit gives no reading, the note says so and the button below is hidden. |
| Recalibrate | 4.0.0 | the unit gives a `car_mode` reading | Not inverted | Asks **Are the headlights on now?** Answer **On** or **Off**, and the app sets the mapping to match the live reading. The change applies at once. |

## Location

Only shown when either selector above is set to *Location (by area)*.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Applies to | 3.2.0 | — | Whether the location rule drives the App theme, Android Auto, or Both. |
| Outside saved places | 3.2.0 | Light | Which appearance to use when you are not inside any saved place. |
| Saved places | 3.2.0 | None | Opens the Locations screen below. |

---

# Locations (saved places)

Reached from *Dark Mode Settings, Location*. Applied immediately, no Save button. Uses GPS.

Set a light or dark look for an area, active while you are inside it. Each saved place has a name,
a radius in metres and a light or dark choice, edited on a map picker. The screen adds a live
status line showing which place you are currently inside, if any.

---

# Auto-start settings

Reached from *Settings, Automation*. Has a Save button. Rows are hidden according to your connection
mode: USB rows need USB, WiFi rows need WiFi, Bluetooth rows need WiFi or Self Mode.

The screen opens with a warning that some devices need auto-start enabled and battery optimization
removed in their own system settings (DuraSpeed, Quick Boot and similar) before any of this works.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Start on boot | 2.1.0 | Use as Car Launcher is off, and the app is not the default Home app | Off | Opens the app when the device starts. Needs the "display over other apps" permission on Android 10 and newer. As the car launcher, the app starts on boot by itself, and a note replaces this row. |
| Start on screen on | 2.1.1 | always | Off | Opens the app every time the screen turns on. |
| Connect when plugged in | 4.0.0 | USB mode | On | Starts Android Auto when a detected phone or dongle is plugged in. Off: plugging in opens the app, and the USB button connects. Auto-connect settings still apply when the app opens. Greyed out while Detect plugged-in phones/AA dongles is off. |
| Open the app when plugged in | 1.15.0 | USB mode, and both Detect plugged-in phones/AA dongles and Connect when plugged in are on | Off | Opens the app when a phone or dongle is plugged in. It also starts the app after a boot or a wake to look for a plugged-in phone, and keeps it watching after Exit. Called Auto-start on USB before 4.0.0. |
| Reopen on reconnection | 2.1.0 | Open the app when plugged in is on, and the app is not the car launcher or default Home app | On | After you press Exit, the app keeps watching USB in the background and reopens when a device comes back. |
| Auto-start on Bluetooth | 1.14.0 | WiFi or Self Mode | Not set | Opens the app when one of the chosen Bluetooth devices connects to this unit. Nothing happens while Android Auto is already connected. Without the "display over other apps" permission, the app shows a notification instead of the screen. |
| Background Start Permission | 4.0.0 | an auto-start trigger is set, and the overlay permission is missing | — | A notice row. It keeps your choices and says what is missing. Tap it to grant the "display over other apps" permission. |
| Auto-disconnect on Bluetooth | 3.3.1 | WiFi or Self Mode | Not set | Ends the session, the way the Exit button does, when a chosen device's Bluetooth goes away. |
| Wait before disconnecting | 3.3.1 | a disconnect device is chosen | 5 s | Grace period before an absence counts, so walking briefly out of range does not end the session. 0 ends the session at once, shown as Immediately. The limit is 3600 seconds. |
| Disconnect when the charger is removed | 4.0.0 | always | Off | Ends the session, the way the Exit button does, when external power is lost, for example when the car switches off. Power coming back re-arms the connection. |
| Wait (seconds) | 4.0.0 | previous row is on | 60 s | The session ends only if power is still gone after this time. 5 to 3600 seconds. |
| Turn the screen off too | 4.0.0 | Disconnect when the charger is removed is on | Off | Darkens the screen while power stays away, after the session ends or when nothing is connected. The screen lights again when power returns. |
| Allow Open Headunit to turn the screen off | 4.0.0 | Turn the screen off too is on | Not allowed | Grants the app a device-admin permission that only turns the screen off. It cannot unlock the device or read anything. Tap to grant or remove it. Android blocks an uninstall while it is allowed, so remove it first. |
| Auto-start on WiFi | 2.3.0 | Android 12L or older, WiFi mode | Off | Opens the app when a named WiFi network is joined. Legacy: Android's background restrictions from version 8 onward make this unreliable, and the app says so. |
| WiFi SSID | 2.3.0 | previous row is on | Not set | Which network triggers it. Capital letters do not matter. |

If the "display over other apps" permission is missing, the app does not switch the rows off. It
keeps your choices and shows the Background Start Permission row.

---

# Auto-Connect Settings

Reached from *Settings, Automation*. Has a Save button.

These methods run when the app opens. Enable the ones you want, then drag to set the order. The
first enabled method that succeeds is used.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Auto-Connect Delay | 3.3.0 | always | None (Instant) | Waits before the first attempt, which helps when WiFi needs a moment to wake up. Presets are 0, 2, 5, 10, 15, 20 and 30 seconds, plus a custom value up to 60. |
| Auto-Connect Last Session | 1.10.0 | always | Off | Reconnects to the last device used, USB or WiFi. |
| Auto start Self-Mode | 1.10.0 | always | Off | Starts the local Android Auto session. |
| Auto-connect USB device | 1.15.0 | USB mode | Off | Connects when exactly one compatible USB device is present. |

---

# Audio Streams

Reached from *Settings, Audio*. Has a Save (Reconnect needed) button.

Android Auto sends audio on three channels. This screen decides which Android system stream each
one plays on, which is how you get navigation out of one output and music out of another. Each row
has a speaker button that plays a test tone through the stream you picked, before you commit.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Audio Routing | 4.2.2 | Android 6.0+ (API 23+) | Automatic | Chooses between **Automatic** (legacy Android streams on standard head units, Android Automotive OS car audio usages on `FEATURE_AUTOMOTIVE` units), **Legacy Android Streams**, or **Android Automotive Car Audio Usages** (`USAGE_MEDIA`, `USAGE_ASSISTANCE_NAVIGATION_GUIDANCE`, `USAGE_ASSISTANT`, `USAGE_ASSISTANCE_SONIFICATION`) for Android Auto and CarPlay. |
| Separate Audio Streams | 2.2.2 | always | Off | Give the three channels their own output streams instead of one shared multimedia stream. May not work correctly on some devices. |
| Media | 3.3.0 | always | Music | App playback: music, podcasts, radio, audiobooks. The only channel sent in stereo, at 48 kHz. With Separate Audio Streams off, this one row carries every channel. |
| Guidance / Navigation | 3.3.0 | Separate Audio Streams on | Voice Call | Spoken turn-by-turn directions and the voice assistant's replies, 16 kHz mono. |
| System Sounds / Notification | 3.3.0 | Separate Audio Streams on | Notification | Android Auto's own alerts, chimes and notification sounds, 16 kHz mono. |

The stream list is read from the device, so head units with vendor-specific outputs show those too,
and the screen says when it has found some.

---

# Microphone Settings

Reached from *Settings, Audio*. Has a Save (Reconnect needed) button: every change here restarts
the session.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Head unit microphone | 3.3.0 | always | On | Off means this device never records and the phone uses its own microphone instead. That needs Android 11 or newer on the phone. Switching it off also makes the app report this vehicle as a motorcycle, which is what makes the phone record for itself. |
| Mic capture rate | 1.0.0 | microphone on | 16000 Hz | Tap to switch between 16000 and 48000 Hz. This is a compatibility fallback only: the app always tries 16 kHz first and only uses this if the hardware refuses. Android Auto always receives 16 kHz, 16-bit mono whatever you pick. |
| Microphone Input Source | 1.13.3 | microphone on | Default (System decides) | Which Android audio source to record from. |
| Echo cancellation (AEC) | 2.3.0 | microphone on | Off | Removes echo from the microphone. Disable if you get silence or distortion. Greyed out with an explanation when the device has no such effect. |
| Noise suppression (NS) | 2.3.0 | microphone on | Off | Reduces background noise. Android Auto expects this off on a single microphone. Same availability check. |
| Automatic gain control (AGC) | 2.3.0 | microphone on | Off | Adjusts microphone volume automatically. Android Auto expects this off. Same availability check. |

**Input sources:** Default (System decides), Built-in Microphone (Raw input), Voice Recognition
(Noise reduced), Voice Communication (Echo and noise cancelled), Bluetooth Headset (SCO).

---

# Pixel density (DPI)

Reached from *Settings, Graphics*. Has a Save (Reconnect needed) button.

A higher DPI makes Android Auto's icons and text larger, so less fits on screen. Set it to
Automatic to use the device's own density.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Automatic | 1.3.0 | On | Uses the device density, which the row shows. |
| DPI | 1.3.0 | device density | A typed value, with S, M, L and XL presets and an animated preview of the result. |
| Use anyway / Use recommended | 3.5.0 | Off | A button that shows when Android Auto's minimum canvas of 748x450 dp would change the DPI you picked. In portrait the limit is 730 dp, because Google Maps can ignore touches below it. **Use anyway** sends your value as picked. The button then reads **Use recommended**, which goes back to the adjusted value. |
| Apple CarPlay DPI | 4.2.2 | Auto | Independent DPI setting for Native CarPlay and USB CarPlay boxes (shown when Platform includes Apple CarPlay), with Small, Medium, Large and Auto presets plus a collapsible custom slider/input. |

The screen warns in red when the resolution you chose is higher than your panel, naming the
resolution it is actually limited to and confirming that the DPI is calculated for that.

---

# Loading screen

Reached from *Settings, Theming*. Applied immediately, no Save button.

Replaces what you see while Android Auto is starting. The screen shows a live preview, the
recommended resolution and aspect ratio for your panel, and the supported formats: images (PNG,
JPG, BMP, WEBP, GIF) and videos (MP4, MKV, WEBM, 3GP), up to 10 MB.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Select file / Remove | 3.0.0 | always | none | Picks the image or video, or clears it. |
| Show "Android Auto is starting" text | 3.0.0 | media is set | Off | Whether the status text is drawn over your media. |
| Keep aspect ratio | 3.0.0 | media is set | On | Letterbox rather than stretch. |
| Scale | 3.1.0 | media is set | 100% | Resizes the media to fit your panel. |
| Loop short animations | 3.0.0 | media is a video | On | Repeats the video while loading. |

---

# Customization

Reached from *Settings, Theming*. Applied immediately, no Save button.

## Background Image

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Background Image | 3.3.0 | always | Default (Classic Blue) | Default (Classic Blue), Gradient, or Custom Image. |
| Choose Image / Reset to Default | 3.3.0 | type is Custom Image | none | Picks a JPG, PNG or WebP from storage, or reverts to the built-in background. |
| Background at Night | 3.3.0 | always | Dim (50%) | How the home background behaves in dark mode: Dim (50%), Pure Black (OLED), or Unchanged. |
| Panel opacity | 4.0.0 | always | 100% | How opaque the panels, tiles and buttons of the home screen are, 0 to 100 percent in steps of 5. Lower it to let a background image show through. Text and icons stay solid. |

## Connection Colors

The main button wears the color of its connection. So does a bar tile while it connects or is
connected.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Self Mode Button | 3.3.0 | Self Mode selected | built-in gradient | A custom colour for the Self Mode button. |
| USB Button | 3.3.0 | USB selected | built-in gradient | A custom colour for the USB button. |
| WiFi Button | 3.3.0 | WiFi selected | built-in gradient | A custom colour for the WiFi button. |
| Switch to monochrome at night | 3.3.0 | always | Off | Turns the coloured buttons subtle grey in dark mode, to cut glare while driving. |
| Set all buttons to monochrome | 3.3.0 | always | — | Sets all the buttons to grey at once. |
| Reset All Button Colors | 3.3.0 | always | — | Back to the built-in gradients. |

## Button Size

| Setting | Since | Default | What it does |
|---|---|---|---|
| Button Size | 3.3.0 | 100% | Scales the side bar tiles and the favorite apps, 60 to 120 percent, with a full-screen live preview while you drag. On a short screen the bar shrinks its tiles so they all fit. |
| Reset Button Size | 3.3.0 | — | Back to 100 percent. |

## Home screen content

| Setting | Since | Default | What it does |
|---|---|---|---|
| Favorite apps on the home screen | 4.0.0 | On | Shows your favorite apps under the main button, when Open Headunit is your launcher. Off hides them and keeps them. |
| Widgets on the home screen | 4.0.0 | follows the favorite apps row until you first save it | Shows your widgets, their pages and the Add widget tile, when Open Headunit is your launcher. Off hides them and keeps them. |
| Date and time on the home screen | 4.0.0 | Off | Shows the time and today's date at the top of the main button. |
| GPS speed on the home screen | 4.0.0 | Off | Shows the speed that this unit's GPS reports, in km/h. It asks for the location permission. |
| Wireless dongle display option | 4.1.0 | Off | Adds a dedicated wireless USB dongle display option on the home screen. |
| Move All Apps button to sidebar | 4.1.0 | Off | Moves the All Apps launcher button into the sidebar when Open Headunit is used in launcher mode. |

## Display & text size

| Setting | Since | Default | What it does |
|---|---|---|---|
| Display & text size: Home screen, Settings screen | 3.4.0 | 100% each | Scales text, menus and layout elements across the app, 100 to 150 percent in steps of 10. One dialog holds the sliders. A change to the Settings screen reloads it. |
| Display & text size: Exit dialog | 4.0.0 | 100% | Scales the exit dialog that shows over the projection, 100 to 150 percent in steps of 10. |

---

# Keymap

Reached from *Settings, Input Settings*. Tap an action, then press the physical key you want to
assign to it. The toolbar has a Reset.

25 actions can be mapped: Soft Left, Soft Right, Back, D-pad Up, D-pad Down, D-pad Left, D-pad
Right, D-pad Center, Media Play, Media Pause, Media Play/Pause, Media Next, Media Previous, Search,
Call, End Call, Music, Nav, Night, Enter, Home, App Switch, Button A, Button B, and **Do nothing** (4.1.0,
which consumes a key without forwarding it). 4.1.0 also adds media-session key learning.

Beyond this remapping, the app also listens for the proprietary broadcasts head unit vendors send
for their own steering wheel and panel keys: generic Android media button, Huayu/Hyundai, Geely/Flyme,
ECARX, NWD, Microntek, Winca, FlyAudio/C3, IKeyClick, Eryanet/Eonon, BZ/Joying, Tencent QQMusicCar, Kuwo,
Roadrover, Dynavin, Dongfeng, Topway, Ola S1, and QF K706, plus a separate root-based channel for FYT
UIS787x and UIS786x units. Those need no configuration; they are matched automatically.

---

# Gestures

Reached from *Settings, Input Settings*. Applied immediately, no Save button. The toolbar has a
Reset, which also resets the night overlay rows below, and a (?) that explains the screen.

Two fingers at the left or right edge of the screen start a gesture. Two fingers anywhere else go
to Android Auto. If edge swipes do not work, set the system to 3-button navigation. Each gesture
picks one action: Disabled, Exit dialog, Toggle full screen, Night overlay, or Dim screen.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Two-finger gesture from the left | 4.0.0 | Exit dialog | Put two fingers on the screen, with the first one inside the left edge zone, then swipe toward the middle. |
| Two-finger gesture from the right | 4.0.0 | Toggle full screen | The same swipe from the right edge. |
| Two-finger swipe down | 4.0.0 | Disabled | Swipe down with two fingers, anywhere on the screen. While this gesture is set, every touch can reach Android Auto up to 0.15 seconds later, because the app waits to see if a second finger lands. |
| Two-finger tap on the left edge | 4.0.0 | Dim screen | Tap with two fingers, with the first one inside the left edge zone. Lift both fingers within 0.3 seconds, and do not move them. |
| Two-finger tap on the right edge | 4.0.0 | Night overlay | The same tap on the right edge. |
| Two-finger long press | 4.0.0 | Disabled | Hold two fingers still, with the first one inside the left or right edge zone. |
| Edge zone width | 4.0.0 | Normal | Narrow, Normal or Wide. Sets how far the edge zones reach into the screen. A wide zone makes gestures easier to start. A narrow zone leaves more of the screen to Android Auto. |

---

# Night overlay

Reached from *Settings, Input Settings, Gestures*. These rows sit at the end of the Gestures screen,
under the header **Night overlay and dimmer**. Applied immediately, no Save button.

A gesture set to **Night overlay** opens a dark screen with a few lines of text, and a tap returns to
the projection. A gesture set to **Dim screen** turns the dimmer on and off. Touches still reach
Android Auto while the dimmer is on. A new session starts with the dimmer off.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Night overlay text size | 4.0.0 | Normal | Small, Normal or Large. |
| Night overlay background | 4.0.0 | Black | Black or Dark gray. The color behind the text. |
| Show the clock | 4.0.0 | On | Shows the time on the night overlay. |
| Show navigation | 4.0.0 | On | Shows the next turn on the night overlay. The line shows only while Android Auto sends route guidance. |
| Show the playing track | 4.0.0 | On | Shows the playing track on the night overlay. The line shows only while the phone plays a track and sends its title or artist. |
| Dimmer opacity | 4.0.0 | 50% | How dark the dimmer makes the screen, 10 to 90 percent in steps of 10. |
| Night overlay while locked | 4.1.0 | Off | Shows the night overlay automatically when the unit is locked, with a two-finger swipe to toggle between Night overlay and map. |
| Two-finger media gestures while locked | 4.1.0 | Off | Enables opt-in two-finger media gestures (next, previous, play/pause) while the unit is locked. |

---

# Permissions

Reached from *Settings, General*. Not app settings, but Android permissions, with an **Enable all**
button so you can grant them in one pass rather than meeting each prompt mid-connection.

Microphone, Location, Nearby devices, Notifications, Display over other apps, Modify system
settings, Storage. Each is shown only on the Android versions that have it.

Location deserves a note: with location services off, Android masks the WiFi Direct MAC address,
and a masked address makes the phone reject this unit's credentials. That is the usual cause of a
wireless handshake that gets as far as sending credentials and no further.

---

# Quick Settings

Not reachable from the Settings screen. This is the sheet you pull up during an active projection
session, for the things worth changing without disconnecting. Every change here applies
immediately.

**Audio:** AAudio output, Audio Volume Offset, Audio Latency Multiplier, Audio Queue Capacity.

**Graphics:** Dark Mode (Android Auto), Screen orientation, Screen mode, Video fit, HUD Mode,
View mode, Show Performance Overlay.

**Automation:** Close app on disconnect, Export Logs.

Each is the same setting described in its own section above, and changing it here changes it
everywhere.

---

# Performance overlay

Reached from *Settings, Debug*. Has a Save button.

Configures the real-time telemetry overlay displayed during projection. The line rows and the position row
are greyed out while the master switch is off.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Show Performance Overlay | 3.4.0 | Off | Master switch to show or hide the overlay. |
| FPS | 3.5.0 | On | Displays real-time decoding and rendering frame rate. |
| CPU | 3.5.0 | On | Displays the processor load of this app and of the whole unit. |
| Temperature | 3.5.0 | On | Displays the hottest temperature sensor on this unit. |
| Frame age | 3.5.0 | On | Displays the time since the last frame showed on the screen. |
| Battery | 4.0.0 | Off | Displays the battery level. A + shows that the unit is plugged in. |
| Free memory | 4.0.0 | Off | Displays the free memory of this unit. |
| WiFi signal | 4.0.0 | Off | Displays the signal of the WiFi network this unit joined, in dBm. |
| Performance overlay position | 3.4.0 | Left | Puts the readings box in the top left or top right corner of the picture. Move it if a bar on this unit's screen covers that corner. |

---

# Bluetooth relay (ESP32)

Reached from *Settings, Wireless Connection, Bluetooth*. The row shows only when **ESP32 relay
board** is the chosen *Bluetooth your phone pairs with*. Applied immediately, no Save button. It
needs Native mode and Android 6.0 or newer.

The relay is an original ESP32 with Classic Bluetooth, flashed with the relay firmware made for this
app. The phone pairs with the board instead of this unit, and this unit talks to the board over BLE.
The WiFi half of Native stays the same. See [Wireless](/guides/wireless/) for the board, the firmware and the
pairing steps.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Use Bluetooth relay | 4.0.0 | always | Off | Carries the Native AA Bluetooth handshake through the ESP32 board. Off keeps the saved board but blocks scan, pairing and the relay session. |
| Scan | 4.0.0 | always | — | Looks for `OpenHU-BT-Relay-Setup`. Greyed out while the relay is off. Tap a board in the list to save it. Saving a board also opens the phone pairing window. |
| Pair phone | 4.0.0 | relay is on and a board is saved | — | Opens the Classic pairing window for 120 seconds, with PIN 0000. Use it if pairing went wrong. |
| End Android Auto when the Bluetooth relay disconnects | 4.0.0 | always | Off | Ends the session if the relay misses two health checks in a row. The unit sends a health check every 2 seconds. |
| Remove Bluetooth relay | 4.0.0 | relay is on and a board is saved | — | Clears the saved board. |

The screen also shows the saved board and a status line: Not connected, Connecting, Connected, a
pairing prompt, or Failed.

---

# Pause automatic Wi-Fi searches

Reached from *Settings, Wireless Connection*. Applied immediately, no Save button. The row shows on
Android 8.0 and newer.

Android scans for Wi-Fi networks by itself. A scan can take the radio off the channel of the
Wi-Fi Direct group and stutter the picture. This screen pauses those scans during a Native wireless
connection and gives them back when the connection ends. It needs Shizuku. The screen walks you
through the steps: install Shizuku, start its service, and allow Open Headunit. It has a separate
start button for supported FYT units. [Wireless](/guides/wireless/) has the detail for each Android version.

| Setting | Since | Default | What it does |
|---|---|---|---|
| Pause during wireless connections | 4.0.0 | Off | Pauses the automatic searches while a Native wireless connection runs. |

---

# Device-Specific Settings

Reached from *Settings, More Features*. Applied immediately, no Save button. It shows on the
Advanced tab only.

Some head unit models need a fix that other models do not. Choose the model first. The screen then
lists the fixes for that model.

| Setting | Since | Shown when | Default | What it does |
|---|---|---|---|---|
| Head unit model | 4.0.0 | always | Not selected | Choose this unit's model if it is in the list: Not selected, Adayo (Haval), Lynk & Co (09), or TS / Tengshi (Topway). Keep Not selected if your model is not listed. |
| Pause Android Auto projection on Reverse gear | 4.0.0 | Adayo (Haval) or TS / Tengshi is chosen | Off | While the car is in Reverse, keeps Android Auto off the rear camera and restores projection when Reverse ends (via MCU on Adayo, or `com.ts.MainUI` on TS / Tengshi units in 4.2.1). |
| TS / Tengshi audio handback | 4.2.1 | TS / Tengshi is chosen | Off | Switches `com.ts.MainUI` work mode back to Android so Android Auto sound plays without bouncing back to the OEM launcher. |
| Lynk & Co (09) Wi-Fi fix | 4.1.0 | Lynk & Co (09) is chosen | Off | Bypasses TBOX IPCP routing and enables the head unit's internal Wi-Fi on Lynk & Co 09 units. |

---

# Exiting and Picture-in-Picture

Not settings, but the two things people look for on this page.

Picture-in-Picture works on Android 8.0 and newer, and keeps Android Auto in a small window while
you use something else, such as the car's own radio app.

The Back button or a two-finger gesture raises the exit dialog. By default the gesture swipes in from
the left edge. You can change it under Gestures. The dialog offers:
* **Stop Connection** (ends session cleanly)
* **End session, stay ready** (native wireless with a WiFi Direct group only; ends the projection session but keeps the WiFi Direct group alive so the phone can reconnect automatically)
* **Picture-in-Picture** (switches to a Picture-in-Picture window; not shown when this app is the home app)
* **Move to Background** (minimizes app to background)
* **Quick Settings** (opens the Quick Settings sheet; not shown when this app is the home app)
* **Switch Phone** (native wireless without an external Bluetooth module only)
