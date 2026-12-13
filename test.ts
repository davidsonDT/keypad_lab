KeypadLab.init()
basic.forever(function () {
    let key = KeypadLab.readKey()
    if (key != "") serial.writeLine("Key: " + key)
    basic.pause(10)
})
