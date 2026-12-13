//% color=#7854B3 icon="\uf00a" block="Keypad Lab"
namespace KeypadLab {
    let rows = [DigitalPin.P7, DigitalPin.P1, DigitalPin.P8, DigitalPin.P9]
    let cols = [DigitalPin.P10, DigitalPin.P11, DigitalPin.P12]
    let keys = "123456789*0#"
    let ready = false
    let candidate = ""
    let stable = ""
    let changedAt = 0
    let armed = false

    function releaseRow(pin: DigitalPin) {
        pins.digitalReadPin(pin)
        pins.setPull(pin, PinPullMode.PullNone)
    }

    //% block="initialise 3 x 4 keypad" weight=100
    export function init() {
        led.enable(false)
        for (let pin of rows) releaseRow(pin)
        for (let pin of cols) {
            pins.digitalReadPin(pin)
            pins.setPull(pin, PinPullMode.PullUp)
        }
        candidate = ""
        stable = ""
        changedAt = input.runningTime()
        armed = true
        ready = true
    }

    // Returns ! for ambiguous/multiple presses, empty for no key.
    function scan(): string {
        let found = ""
        let count = 0
        for (let r = 0; r < 4; r++) {
            pins.digitalWritePin(rows[r], 0)
            control.waitMicros(100)
            for (let c = 0; c < 3; c++) {
                if (pins.digitalReadPin(cols[c]) == 0) {
                    found = keys.charAt(r * 3 + c)
                    count++
                }
            }
            releaseRow(rows[r])
        }
        if (count > 1) return "!"
        return found
    }

    //% block="read new keypad key" weight=90
    export function readKey(): string {
        if (!ready) return ""
        let raw = scan()
        let now = input.runningTime()
        if (raw != candidate) {
            candidate = raw
            changedAt = now
        }
        if (now - changedAt < 25 || candidate == stable) return ""
        stable = candidate
        if (stable == "") {
            armed = true
            return ""
        }
        if (!armed) return ""
        armed = false
        if (stable == "!") return ""
        return stable
    }
}
