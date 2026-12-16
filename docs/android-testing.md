# Android phone testing

## Device

Primary test phone: Xiaomi 14T (Android; built-in IR transmitter).

A family member may also have a POCO X7, but confirm the exact model before relying on it.

## What the phone can and cannot do

- The built-in IR blaster can transmit supported IR signals.
- It should not be assumed to receive or learn signals from the original remote.
- The remote app's Learning screen currently says a receiver must be connected. Do not expect the phone's built-in transmitter to satisfy that requirement.
- A macro containing generic labels such as UP/DOWN/ON/OFF is not automatically a Roboquad macro.

## Next tests

1. Find out whether the app can create a custom button with a user-supplied protocol/code or RAW timings.
2. Confirm that the selected transmitter is the phone's built-in IR blaster.
3. Do not enter guessed codes or frequencies.
4. Once a verified Roboquad code is available, transmit a single command and observe the robot.
5. Only after individual commands work should they be combined into a dance macro.

## App import compatibility

The app's GitHub import format has not yet been identified. The JSON files in this repository are project documentation/data, not a claim of compatibility with the app's importer. Inspect the app's expected schema or an example repository before adapting files for import.
