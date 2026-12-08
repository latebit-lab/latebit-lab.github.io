---
title: "SkateSense: how I build a skate trick dataset"
date: 2026-12-05
summary: "The open-source tool I use to record, label and export every trick for training IMPO."
project: SkateSense
image: /media/capture-label.gif
---

To train a model that recognizes skate tricks, you first need a lot of labelled tricks.
So I built **SkateSense**: an ESP32 and an MPU6050 under the deck, plus a web app served
by the board itself.

1. Pick the trick and start a session.
2. Skate. The board detects the pop on its own and keeps 2.5 s of motion data.
3. Walk back and tap one button: **clean**, **sketchy** or **fail**.
4. Every trick lands in the dataset with a 3D replay, so you can compare attempts.
5. Export everything as one JSON file, ready for Edge Impulse.

![Capture and label](/media/capture-label.gif)

Why label the landing quality and not just the trick? So the model learns not only
*what* you did, but *how well* you landed it.

Code (Apache 2.0): [github.com/latebit-lab/SkateSense](https://github.com/latebit-lab/SkateSense)
