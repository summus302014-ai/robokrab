# Roboquad infrared protocol research

## Known facts so far

- Target robot: WowWee Roboquad.
- Model 8039 is the current working assumption based on the owner's recollection; it is not confirmed from a product label.
- The original remote currently controls the robot.
- A Xiaomi 14T Android phone is available and has a built-in IR transmitter.
- The remote app's generic demo/macro commands did not make the robot respond.
- The app's Learning feature reports that a receiver must be connected. This is consistent with learning requiring IR receive hardware; a phone IR blaster only transmits.

## Unknowns

- Exact robot model/revision.
- IR protocol and carrier frequency.
- Command bit layout, address, command values, and repeat behavior.
- Whether the app supports arbitrary RAW transmission from the built-in transmitter.
- Whether its GitHub remote import expects a particular JSON schema.

## Capture and verification

Preferred route:

1. Use a compatible IR receiver (for example, a suitable USB IR receiver or microcontroller-based receiver) to capture signals from the original WowWee remote.
2. Capture each button several times.
3. Compare captures to distinguish command data from repeat frames and timing noise.
4. Identify protocol and carrier frequency using a decoder or raw timing analysis.
5. Transmit one captured command using a compatible IR transmitter.
6. Test from a safe distance with the robot on a clear, stable surface.
7. Add the command here only after repeatable confirmation.

If a trustworthy model-specific public source provides codes, record its URL and still mark whether the code has been tested on this physical robot.

## Command record proposal

Each verified entry should contain:

- `id`: stable identifier.
- `label`: human-readable action.
- `protocol`: decoded protocol or `raw`.
- `carrier_frequency_hz`: measured or documented frequency.
- `address` and `command`: decoded values when available.
- `raw_timings_us`: pulse/space timings when using raw capture.
- `repeat`: repeat-frame information, if any.
- `source`: capture equipment or source URL.
- `tested`: boolean.
- `test_notes`: observed robot response.

Do not assume 38 kHz or any other frequency without evidence.

## Safety

Test only on the robot, not on unrelated household equipment. Keep the robot away from table edges, stairs, pets, and fragile objects while testing.
