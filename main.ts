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
    music.play(music.tonePlayable(1000, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    haptibit.playEffect(HapticEffect.Alert750)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.pause(1000)
    basic.clearScreen()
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
