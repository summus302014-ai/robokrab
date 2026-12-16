# RoboKrab Remote 🦀

A browser-based dance editor and research project for the **WowWee Roboquad**.

## Current stage: web choreography editor

The first web version lets you:
- load an audio file from your device and play/pause it;
- place choreography markers on a timeline;
- create custom movement labels;
- adjust event time and duration;
- save the current project in browser storage;
- import and export RoboKrab project JSON.

**Important:** this version is an editor/prototype only. It does not send infrared commands to the robot. Browser support for a phone's built-in IR blaster is not provided by standard web APIs, so a separate compatible bridge or native app will be needed for real robot control.

## Open locally

Open `web/index.html` in a modern browser. No build tools or Android Studio are required.

## Publish with GitHub Pages

In the repository, open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save. The root `index.html` redirects to the editor in `web/`.

## Project roadmap

1. Finish the browser-based choreography editor.
2. Identify the exact Roboquad model and infrared protocol.
3. Capture or obtain verified commands from the original remote.
4. Determine a safe way to transmit verified IR commands from the Xiaomi 14T.
5. Connect playback events to real robot commands.

## Research notes

- [Protocol research](docs/protocol.md)
- [Android testing notes](docs/android-testing.md)

## Data rule

Never add guessed or invented IR codes. Model 8039 remains an unverified working assumption until confirmed from the robot or remote label.
