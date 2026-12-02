radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == id) {
        flash()
        send_to_next()
    }
})
function send_to_next () {
    radio.sendNumber(id + 1)
}
input.onButtonPressed(Button.A, function () {
    basic.showNumber(id)
    basic.pause(100)
    basic.clearScreen()
})
function flash () {
    pins.digitalWritePin(DigitalPin.P8, 1)
    music.play(music.tonePlayable(1000, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.pause(1000)
    basic.clearScreen()
    pins.digitalWritePin(DigitalPin.P8, 0)
}
input.onButtonPressed(Button.B, function () {
    if (id == 1) {
        flash()
        send_to_next()
    }
})
let id = 0
id = 1
basic.showNumber(id)
basic.pause(100)
basic.clearScreen()
