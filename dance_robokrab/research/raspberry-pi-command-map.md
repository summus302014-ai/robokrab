# Roboquad: Raspberry Pi project research

Source project: https://github.com/TeCoEd/RoBoT_Hack_attack
Write-up: http://www.tecoed.co.uk/hacking-a-robot.html

## What the code actually does

The Python controller uses `irsend SEND_ONCE Robot <button>` to transmit named LIRC buttons.

| Keyboard key | LIRC button | Meaning printed in source |
|---|---|---|
| D | KEY_D | Dance |
| Y | KEY_R | Say Yes |
| L | KEY_L | The source prints Say Yes again (likely a typo; meaning unconfirmed) |
| N | KEY_P | Say No |
| Space | KEY_STOP | Stop |
| Up | KEY_UP | Forward |
| Down | KEY_DOWN | Back |
| Left | KEY_LEFT | Left |
| Right | KEY_RIGHT | Right |

## Important limitations

- These are LIRC button names used by the author's Raspberry Pi setup, not raw Flipper `.ir` signal files.
- This repository does not contain MP3 playback code or a way to upload arbitrary audio to Roboquad.
- KEY_D, KEY_R, KEY_L, and KEY_P are candidates to test as built-in sound/animation triggers. Their exact behavior on our robot is not yet verified.
- Do not convert Linux input key codes into Roboquad IR timings. Those are keyboard/input identifiers, not the robot's IR protocol.
- For our Xiaomi IR app, we need actual Roboquad raw signal captures or a supported import format. The safest next step is to test known signals one at a time and record the result.

## Suggested next experiment

Test a genuine Roboquad signal for Dance, then Say Yes, then Say No, one at a time. Keep a hand near the robot's power switch. Record whether each causes movement, a sound, both, or nothing.

## Current conclusion

The Raspberry Pi project demonstrates that the robot can be commanded to perform named actions over IR. It does not demonstrate MP3 transfer or arbitrary audio playback through the built-in speaker.