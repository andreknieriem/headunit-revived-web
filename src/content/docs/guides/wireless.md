---
title: Wireless Connection
description: Learn how to connect your phone wirelessly to Open Headunit.
---

Open Headunit allows you to connect your phone wirelessly via WiFi. In addition to standard network connections, the app now supports **Wi-Fi Direct (P2P)** for a seamless experience without needing a shared hotspot.

## Prerequisites

*   **Phone:** Android 10 or higher with Android Auto installed.
*   **Head Unit (Tablet):** Android 4.1+ device with WiFi.
*   **Network Options:**
    *   **Wi-Fi Direct (P2P):** (v2.0.0+) Best for stability. No hotspot required.
    *   **Shared WiFi:** Both devices connected to the same external router or mobile hotspot.

> [!IMPORTANT]
> **Android Auto 17.4+ Compatibility Notice:**
> Starting with Android Auto 17.4, Google has restricted background wireless startup triggers, breaking automated launch via **Wireless Helper** and third-party launchers, as well as classic **Self-Mode**.
> For Android Auto 17.4 and newer:
> - **Self-Mode:** The **only remaining solution** is starting the native **Headunit Server** from Android Auto Developer Settings.
> - **Wireless Mode:** Use a **USB Wireless Dongle**, **Native Mode**, or the **Headunit Server**.
> - **Wireless Helper:** Continues to work reliably on devices running Android Auto **17.3 or older**.

## Connection Modes

### 1. USB Wireless Dongle (Most Reliable)
A dedicated hardware USB Wireless Android Auto Dongle plugged into your headunit / tablet provides hardware-level plug-and-play without relying on Android Auto startup workarounds.

### 2. Native Mode (Wi-Fi Direct & Headunit Hotspot)
Open Headunit implements the native Android Auto wireless handshake protocol directly.
* Supports **Wi-Fi Direct (P2P)** for direct peer-to-peer connection without an external network.
* Supports **Headunit Hotspot** mode where the headunit acts as the AP.
* Configure in Open Headunit Settings under **Wireless Connection** -> **Wireless Mode** -> **Native**.
* Starts over Bluetooth, then moves to WiFi. See [Native Mode Bluetooth Routes](#native-mode-bluetooth-routes) for units with a separate Bluetooth module or a relay.

### 3. Headunit Server (Developer Mode - Required for Self-Mode on AA 17.4+)
Uses the built-in Android Auto developer server running on the phone (or on the headunit itself for Self-Mode).

**How to setup:**
1. **Enable Developer Mode:** Open Android Auto Settings on your phone -> tap **Version** 10 times.
2. **Start Server:** Tap the three-dot menu in the top right corner and select **Start headunit server**.
3. **Connect:** In Open Headunit, tap the **WiFi** dashboard button (or select Self-Mode).

### 4. Wireless Helper (for Android Auto up to v17.3)
Our companion app triggers projection automatically when entering your vehicle.
* **Compatibility:** Android Auto **v17.3 and below**, or **v17.4+** with the root workaround in option 5.
* **Download:** [Wireless Helper on Google Play](https://play.google.com/store/apps/details?id=com.andrerinas.wirelesshelper)
* **Setup:** Set Open Headunit to **Helper Mode**, connect both devices to the same network or Wi-Fi Direct group, and start the service in Wireless Helper.

### 5. Root Workaround for Android Auto 17.4+
On the device running Android Auto (normally the phone), open a **root shell**, for example by running `su` in a terminal and granting root access. Then run:

```sh
pm enable --user 0 \
com.google.android.projection.gearhead/com.google.android.apps.auto.wireless.setup.receiver.WirelessStartupReceiver
```

Re-enabling this receiver restores the previous wireless startup flow on affected Android Auto versions. Keep using the same Wireless Helper / Helper Mode setup as before; the developer headunit server is not required for this workaround. Root is needed on the device running Android Auto, not on a separate head unit.

`--user 0` targets the primary Android user. This is an internal Android Auto component: the workaround requires it to exist in the installed version, and future updates may change its name or behavior.

---

## Native Mode Bluetooth Routes

### Bluetooth your phone pairs with

Native Mode first reaches the phone over Bluetooth, then moves to WiFi. Some units keep Bluetooth on a separate module that Android cannot reach. This row, in the Bluetooth group at the end of **Wireless Connection**, says which Bluetooth to use:

| Choice | Use it when |
| :--- | :--- |
| **Detect automatically** | The default. The app picks the route. |
| **This unit's own Bluetooth** | The phone is paired with the Android Bluetooth of this unit. |
| **Car Bluetooth module (ZLink)** | The unit has a ZJ/ZLink Bluetooth service. Experimental. See below. |
| **Car Bluetooth module (ZJ)** | The module carries the handshake over `/dev/socket/zj_bt_socket`, as on some Unisoc units. See below. |
| **Car Bluetooth module (FYT BLINK)** | An FYT unit with a separate module, such as DUDUAUTO on DUDUOS. See below. |
| **ESP32 relay board** | The phone pairs with an ESP32 relay instead of this unit. See below. |

The row offers only the choices this unit can use. **This unit's own Bluetooth** appears only where a module is detected, because without one **Detect automatically** already means that.

HCT units have no choice of their own, because the app uses that route by itself. See below.

### ZLink Bluetooth module (experimental)
On some units the phone pairs with a separate Bluetooth chip, not the one Android shows to apps. A ZJ/ZLink service runs that chip. Native Mode can send its handshake through the service, on `127.0.0.1:3152`.

Requirements:
- A unit with a ZJ/ZLink Bluetooth service that answers on that port. Some units with the same hardware reach their module another way and have nothing listening there, so this route cannot help them.
- The phone paired with the module. Pairing, connection priority and driver selection stay with the module.

Setup:
1. Run **Test the head unit's Bluetooth module**. The test takes about two minutes and shows each stage on its row. **Watch** only starts and monitors the module. **Wake and watch** also asks the module to connect to the phone.
2. If the test finds nothing listening, this route cannot help on your unit. Use USB or another WiFi mode.
3. If the module answers, keep **Detect automatically**, which takes this route by itself. Choose **Car Bluetooth module (ZLink)** only for a slow or intermittent service.
4. Export the log either way.

The test can change the module's Bluetooth state. On a unit that is only a candidate for this route, the forced choice removes the fallback to Android Bluetooth. This route is not offered on FYT module units.

### ZJ Bluetooth socket
Some Unisoc units have no service on port 3152. Their ZJ module carries the handshake over a local socket, `/dev/socket/zj_bt_socket`.

The app uses this route by itself when that socket accepts a connection, so most units need no setup. A ZLink service that answers and the HCT route both rank above it. Choose **Car Bluetooth module (ZJ)** only if your unit has the socket and the app does not see it.

### FYT external Bluetooth module transport (experimental)
On FYT units where the phone pairs for calls with a separate Bluetooth module (for example **DUDUAUTO** on DUDUOS), Native Mode can carry its Android Auto Bluetooth handshake through `/dev/auto_serial`, the relay the stock Car Link app (`com.syu.carlink`) uses, while calls remain on the module and the vehicle microphone/speakers. Tested so far only on DUDUOS with a BLINK module.

Requirements:
- An FYT unit that exposes `/dev/auto_serial` (Car Link's external-module backend, `sys.fyt.bluetooth_type` above zero).
- Nothing extra where the node is app-openable, as it is for the stock Car Link. Where it is not (node mode or SELinux), root access for Open Headunit, used as a fallback.
- The stock `com.syu.carlink` package disabled, because two readers on the same terminal split protocol messages.
- The phone paired with the module; pairing and phone priority remain managed by the module.

Setup:
1. Disable the stock client: `adb shell pm disable-user --user 0 com.syu.carlink` (prefix with `su -c` if the shell refuses).
2. In Open Headunit, select **Native Mode** and set **Bluetooth your phone pairs with** to **Car Bluetooth module (FYT BLINK)**.
3. Keep the phone paired with the module and connect normally.

On a detected FYT module unit with another Bluetooth chosen, Native Mode refuses to start and names this setting, instead of listening on a radio the phone is not paired with. If the channel cannot be opened (Car Link still enabled or running, or the node not app-openable and root denied), the reason is shown on screen and retried with a growing delay.

Android Bluetooth driver selection, preferred-phone and wake-list controls are intentionally hidden on this route because Android cannot see or dial phones bonded to the external module. To roll back, choose another Bluetooth in that row and re-enable the stock client with `adb shell pm enable com.syu.carlink` (prefix with `su -c` if needed).

### HCT Bluetooth service
On units with a verified HCT Bluetooth service, Native Mode runs through that service, without root. The app detects it by itself, so this route has no row of its own.

Pair the phone in the head unit's own Bluetooth app, then select it in Open Headunit. If Bluetooth is already connected, the app waits for the head unit to open Android Auto, and it does not restart an active call or connection.

### Bluetooth Relay (ESP32 Classic BT relay)

Native Mode can route the Android Auto Bluetooth handshake through an original ESP32 acting as a classic Bluetooth RFCOMM relay. Phone traffic uses RFCOMM; the head unit uses BLE GATT write / indicate. The ESP32 does not parse Android Auto (WPP) payloads; WifiStart / WifiInfo and the rest of the handshake remain on the head unit.

Firmware, prebuilt binaries, and flashing: [aa-native-bt-broker-for-openheadunit](https://github.com/kendrickkim/aa-native-bt-broker-for-openheadunit) ([v1.0.0](https://github.com/kendrickkim/aa-native-bt-broker-for-openheadunit/releases/tag/v1.0.0)).

Requirements:
- Original ESP32 with Bluetooth Classic. ESP32-S2 / S3 / C3 / C6 lack Classic BT and are unsupported.
- Head unit on Android 6.0 (API 23)+. Below API 23 the Bluetooth relay settings row is not shown.
- Wireless connection mode: **Native**.

Bonding topology (required):
- Head unit bonds to the ESP32 BLE advertiser `OpenHU-BT-Relay-Setup` (address stored under Settings → Bluetooth relay). The head unit does not Classic-bond to the phone on this path.
- Phone Classic-bonds to the ESP32 `OpenHU-BT-Relay`(PIN `0000`).
- Cached Bluetooth names may lag after a re-configuration; delete the entry and rescan.

Settings:
- Enable **Use Bluetooth relay** under **Settings → Bluetooth relay (ESP32)**, then scan and select the relay.
- Disabling the switch retains the saved relay address but returns Native Mode to the normal Bluetooth driver path.

Setup (sequence is mandatory; BLE relay selection must precede phone Classic pairing):

1. On the phone, remove the head unit from the Bluetooth bond list, then remove any existing `OpenHU-BT-Relay` entry.
2. Power the ESP32. On the head unit open **Settings → Bluetooth relay (ESP32)**, enable the relay, **Scan**, and select `OpenHU-BT-Relay-Setup`. Selection stores the relay and opens a 120 s Classic discoverable window (status: pair `OpenHU-BT-Relay`, PIN `0000`).
3. On the phone, pair `OpenHU-BT-Relay` (PIN `0000` if prompted). Confirm paired / connected status on the head unit.
4. Start Android Auto under Native Mode. Wake / dial toward the phone is issued through the relay.

HFP behaviour: after initial pairing the relay drops HFP. A transient phone-side “Bluetooth failed” indication at that point is expected. On each Native AA start the relay briefly re-enables HFP to deliver connection parameters, then disables it again. The window is handshake-only and is not intended to carry ongoing calls.

Troubleshooting:

| Symptom | Action |
|---|---|
| Discoverable window expired before Classic pairing | **Settings → Bluetooth relay (ESP32) → Pair phone** reopens the 120 s window. |
| BLE scan empty | Reset the ESP32 and scan again. |
| Android Auto does not start | Ensure the phone has no remaining bond to the head unit. |

## Optional automatic Wi-Fi scan pause

In advanced settings → **Wireless Connection** → **Pause automatic Wi-Fi searches**, enable
**Pause during wireless connections**. It is off by default and applies immediately. The setup
screen puts installation and app approval under **Common setup**, vendor startup under
**On FYT devices**, and manual debugging instructions under **On other devices**.

- **Android 13+:** in Native mode (Wi-Fi Direct or Hotspot), pauses Android's periodic connectivity and PNO searches through the global
  autojoin gate. Client modes keep automatic reconnection enabled. It reads the original value before changing it and restores that value on disconnect.
- **Android 11–12L Wi-Fi Direct:** disables global autojoin through Shizuku while keeping
  the P2P group. These versions expose no state getter: on release, searches are enabled again,
  even if they were disabled beforehand. Command acceptance is not a measured scan state.
- **Android 8–10 Wi-Fi Direct:** disables the internal connectivity manager through Shizuku.
  Apply on connection, then renew every five minutes while connected. Android network requests
  can re-enable searches between renewals. The long interval limits repeated firmware roaming
  cleanup on Android 8–9; this is best-effort, not a guarantee of continuous suppression.
  Release enables the manager again; the previous
  value cannot be read. Reboot resets these temporary legacy Direct controls.
- **Android 8–12L Hotspot:** with ordinary Wi-Fi off, pauses the remaining scan-always path
  and restores its recorded value. The app never turns off a live Wi-Fi Direct radio.
- **Android 7 and older:** this option is unavailable; existing wireless behavior is unchanged.

Android 11+ can start Shizuku through wireless debugging; the screen also points to its USB setup
for devices without that option. Android 8–10 uses USB/computer setup, with an explicit on-device
startup option on supported FYT systems. FYT startup asks for normal ADB RSA authorization and
keeps its network ADB listener open, including after app restart. Use **Close wireless ADB**
to restore paused Wi-Fi searches and then stop the listener opened by this app. If restoration
cannot finish, ADB stays open for recovery. Closing can also stop Shizuku and disconnect USB debugging.
Existing ADB ports and persistent settings are left alone. An interrupted explicit close is
retried when the app reopens. On Android 8–10 FYT systems, a previously configured FYT start is
attempted when a Native wireless transport opens, provided this option stays enabled and Shizuku
is not already running. App launch and boot alone do not start it. The attempt runs alongside the
Android Auto handshake and does not delay projection. Each connection gets at most one attempt;
disconnecting cancels unfinished startup. USB, self and wireless client sessions are excluded.
Explicitly closing ADB disables automatic startup until the FYT start button is used again.
Android may still require debugging authorization; failure does not block Android Auto.

On app-process death, a separate shell helper attempts rollback. A device-local recovery record
survives interruption of both processes and is retried when Shizuku is available again. Pending
recovery is shown on the home screen and in settings, with automatic retries while an authorized
helper is available. For a legacy scan-always recovery, Android can also restore scanning through
a system confirmation without restarting Shizuku. Where the state can be read, the app verifies
restoration before clearing its recovery record. Legacy Direct clears the record after Android
accepts the enable request. On paths with readable state, if searches are re-enabled elsewhere,
the app leaves them enabled for that connection instead of repeatedly forcing them off. Other apps' explicit scans, Wi-Fi Direct discovery and firmware roaming are outside
this control; this option cannot promise to eliminate every radio interruption.

---

## Technical Details: Android Auto Developer Mode
To use the **Headunit Server**, enable the native developer server on your phone:

1. **Enable Developer Mode:** Tap "Version" in Android Auto settings 10 times.
2. **Start Server:** Tap the three-dot menu (top right) and select **Start Headunit Server**.

## Wi-Fi Direct (P2P) Setup
1.  In OpenHU Settings, ensure **Wireless Mode** is set to **Helper Mode**.
2.  In **Wireless Helper** on your phone, set the mode to **Wi-Fi Direct**.
3.  (v1.5.0+) You can now enter multiple target names if you use different tablets. The default is `OpenHU`.
4.  **(v3.1.1+) Static BSSID (Optional):** If your phone fails to auto-detect the tablet due to Android 12+ MAC address restrictions, you can manually find your tablet's P2P BSSID (MAC Address) and enter it in Open Headunit Settings under **Static BSSID**:

### How to Find the Tablet's P2P BSSID (MAC Address) Manually

*   **Method 1: Using a Wi-Fi Scanner App (Easiest)**
    1. Start the Wi-Fi Direct group on your tablet.
    2. Install a free Wi-Fi Analyzer/Scanner app (such as *WiFi Analyzer* by farproc) on your **phone**.
    3. Run a scan in the app.
    4. Locate the network starting with `DIRECT-` (e.g., `DIRECT-xx-OpenHU`). The app will display its BSSID (MAC address) right next to the SSID.

*   **Method 2: From Phone Wi-Fi Connection Details**
    1. Manually connect your phone to the tablet's Wi-Fi Direct group once.
    2. On your phone, go to **Settings -> Network & Internet -> Wi-Fi**.
    3. Tap the settings gear/info icon next to the connected `DIRECT-` network.
    4. Look for the **BSSID** or **Access Point MAC address** entry.

*   **Method 3: Using ADB (For Developers / Power Users)**
    1. Connect the tablet to a computer via USB and enable USB Debugging.
    2. Open a terminal/command prompt and run:
       ```bash
       adb shell ip link
       ```
    3. Locate the interface named `p2p0` or `p2p-p2p0-0`.
    4. The MAC address listed next to `link/ether` (e.g., `ee:2b:eb:74:e1:ec`) is your P2P BSSID.

## Troubleshooting

*   **H.265 Artifacts:** Update to **v2.1.0** for optimized 4MB buffers and NAL parsing.
*   **Connection Drops:** Ensure you are using **5GHz WiFi** for high-bitrate streams.
*   **Audio Issues:** Ensure **Audio Sink** is enabled in Settings if you want sound on the tablet.
