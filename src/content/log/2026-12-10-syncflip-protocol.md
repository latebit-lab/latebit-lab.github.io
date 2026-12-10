---
title: "SyncFlip: how the IMPO Tracker talks to the mobile app"
date: 2026-12-10
summary: "I wrote SyncFlip, the open BLE protocol between the IMPO Tracker and its mobile app. Licensed under GPLv3."
project: IMPO Tracker
---

The IMPO Tracker recognizes tricks on the board. The mobile app shows them to you.
Between the two there has to be a common language, so I wrote one: **SyncFlip**.

It's the Bluetooth Low Energy (BLE) protocol between the tracker and the app:

- **Every trick with its exact time.** The tracker stamps each trick with the moment
  it happened, not the moment the phone got the message.
- **Clock sync.** Precise enough to put a trick on the right frame of your video.
- **Combos and lines.** Tricks are grouped into lines, so the app can count combos.
- **Motion stats per trick:** rotation, pop and landing force, and air time.
- **Offline log.** Ride without your phone; everything the tracker saw is sent to the
  app as one dump when you connect again.

![SyncFlip in one picture](/media/syncflip-how-it-works.svg)

The hardware isn't ready yet, so an ESP32 simulator speaks SyncFlip exactly like the
real tracker will. That way the app can be built in parallel. The simulator's BLE GATT
server can already be tested with any BLE client app on a phone.

SyncFlip is open source under the **GNU GPL v3**.

Code: [github.com/latebit-lab/SyncFlip](https://github.com/latebit-lab/SyncFlip)
