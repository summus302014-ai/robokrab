# Roboquad sound-command research

Source project: https://github.com/TeCoEd/RoBoT_Hack_attack

The project's Python/Pygame controller sends these LIRC button names:

| Keyboard key | LIRC command | Meaning in author's code |
|---|---|---|
| D | KEY_D | Dance |
| Y | KEY_R | Say Yes |
| L | KEY_L | Says "Say Yes" in the print message (label may be a typo; verify) |
| N | KEY_P | Say No |

Important:
- These are LIRC button names recorded by the project author from their own Roboquad remote.
- They are NOT raw IR timings and cannot be imported directly as .ir files.
- The source project does not contain MP3 playback or audio streaming.
- The project explains how its author recorded their own remote with an IR receiver using LIRC's irrecord tool.
- Our phone's IR Blaster app can only send a compatible raw signal; it cannot derive KEY_D/KEY_R/KEY_L/KEY_P from these names alone.

Next experiment:
1. Locate verified raw captures for Dance, Say Yes, and Say No from a Roboquad remote.
2. If no public captures are available, record the buttons from a physical remote with a compatible IR receiver (with adult help for hardware).
3. Test one command at a time and note whether the robot produces a sound.

Do not label any untested signal as confirmed.
