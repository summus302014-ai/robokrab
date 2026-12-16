# RoboKrab Remote 🦀

An experimental Android app and research project for the **WowWee Roboquad** with a phone's built-in infrared transmitter and music-synchronized dances.

## Current stage: Android IR diagnostics

The first app screen checks whether Android exposes a Consumer IR transmitter and, if available, reports supported carrier-frequency ranges. It deliberately does not transmit guessed commands.

## Build

Open this repository in Android Studio and allow Gradle sync. The app module is `app`.

- Application ID: `com.robokrab.remote`
- Minimum Android version: Android 6.0 (API 23)
- Compile SDK: 35
- Version: 0.1.0

## Project roadmap

1. Check whether Xiaomi 14T exposes Android's Consumer IR API.
2. Identify the exact Roboquad model and infrared protocol.
3. Capture or obtain verified commands from the original remote.
4. Add safe single-command testing.
5. Build a custom remote layout.
6. Add MP3 import and a music timeline for choreographies.
7. Synchronize playback and verified IR commands.

## Important

- Model 8039 is only a working assumption until the robot or remote label confirms it.
- No IR command codes or carrier frequency are considered verified yet.
- Do not add guessed signals to the command database.
- Android Consumer IR works only on compatible devices that expose the system API.

## Research notes

- [Protocol research](docs/protocol.md)
- [Android testing notes](docs/android-testing.md)
