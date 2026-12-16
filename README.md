# Roboquad Remote 🦀

An experimental, community-built infrared command database and dance-control project for the **WowWee Roboquad** (model 8039 is the current working assumption, not yet verified).

## Project goals

- Identify the exact Roboquad model and infrared protocol.
- Collect verified commands from the original remote.
- Document signal format, carrier frequency, timing, and repeat behavior.
- Build reusable dance sequences from confirmed movements.
- Explore sending commands from an Android phone with a built-in IR blaster.

## Current status

**Research stage — no Roboquad IR command has been verified yet.**

The labels `UP`, `DOWN`, `ON`, `OFF`, `RED`, `GREEN`, `BLUE`, and `WARM` seen in a generic remote app did not control the robot. They must not be treated as Roboquad commands.

The Xiaomi 14T has a built-in IR blaster, so it may be able to transmit signals. The app's "Learning" screen asks for a separate receiver; the phone's IR blaster is a transmitter and cannot be assumed to receive signals from the original remote.

## Repository layout

- `database/roboquad-8039.json` — verified command database (currently empty).
- `docs/protocol.md` — protocol research notes and verification rules.
- `docs/android-testing.md` — safe phone-based testing plan.
- `macros/dance-example.json` — a choreography outline, not yet an app-importable macro.

## Important data rule

Never add guessed or invented IR codes. A command belongs in the database only after its signal has been captured with suitable receiving hardware or obtained from a trustworthy, model-specific source and then tested on the robot.

## Contributing

For every captured command, record:

1. Robot model and remote model/revision.
2. Human-readable action.
3. Protocol name, if identified.
4. Carrier frequency.
5. Raw timings or decoded address/command fields.
6. Capture source and test result.
7. Whether the robot responded consistently.

See [protocol notes](docs/protocol.md) before adding signals.
