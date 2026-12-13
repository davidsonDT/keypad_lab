# Keypad Lab v1.2
For a passive 4-row, 3-column matrix keypad. No VCC or GND connection is needed for a passive seven-wire keypad.

## Wiring
3-pin plug: R1 P3, R2 P0, R3 P4. 4-pin plug: R4 P7, C1 P1, C2 P8, C3 P9. Verify the connector order with the keypad datasheet or continuity meter. LED matrix is disabled; P2, buttons A/B and SPI P13–P16 remain available. Avoid audio output on P0 while scanning. RFID extension must not drive P8 (use the revised six-wire RFID configuration).

## Install
Create a public GitHub repository pxt-keypad-lab and upload these four files at the root. Import its URL in MakeCode Extensions. Use a v1.2.0 release if needed.

## Test
Use test.ts on physical hardware and open serial console. Press each key, hold a key, release and press again. Expect one Key: message per press. Poll readKey every 10 ms; it returns an empty string until a new debounced key press. Release all keys between presses. Multiple detected keys are rejected; no multi-key support. Do not enable the LED display while using the keypad.

## Validation
Source reviewed; not compiled with MakeCode or tested on hardware. Use a breakout exposing all seven pins.
