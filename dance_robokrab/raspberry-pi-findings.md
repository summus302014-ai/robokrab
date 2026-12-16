# Roboquad audio-command research

## Source project

- Article: https://robocraft.ru/projects/3384
- Original code: https://github.com/TeCoEd/RoBoT_Hack_attack
- Detailed setup: https://www.tecoed.co.uk/hacking-a-robot.html

## What the project actually does

The Raspberry Pi uses an Energenie IR board and LIRC. It sends infrared remote-control commands with `irsend SEND_ONCE`. It does **not** stream audio to the robot and does **not** upload MP3 files.

The published Python code maps keyboard keys to these LIRC command names:

| Keyboard | LIRC command | Label in code |
|---|---|---|
| D | KEY_D | Dance Baby |
| Y | KEY_R | Say Yes |
| L | KEY_L | Also printed as Say Yes (possibly a typo; verify) |
| N | KEY_P | Say No |
| Space | KEY_STOP | Stop |

The labels are from the author's code, not independently verified on our Roboquad.

## Important technical detail

The article explains that the author first captured signals from the original robot remote with `irrecord`, then assigned names such as `KEY_UP` and `KEY_STOP` to the captured signals. The Python program only sends those named signals. The article does not publish the captured `lircd.conf` data, so it does not give us the raw IR timings needed to create Flipper `.ir` files for Dance / Yes / No.

## Our next experiment

1. Find a way to capture or obtain the original Roboquad remote's IR signals for Dance, Yes and No.
2. Convert verified captures to the format accepted by IR Blaster Remote.
3. Test one command at a time, beginning with Dance.
4. Record exactly what the robot does and whether it makes a sound.

## MP3 question

This project does not demonstrate MP3 playback through Roboquad's speaker. It demonstrates remote control over IR. A separate hardware/audio investigation would be needed to determine whether external audio can be fed to the speaker circuit. Do not connect audio outputs directly to unknown board pins.
