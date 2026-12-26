let m3B = 0
let m1R = 0
let m4L = 0
function domove (x: number, y: number, w: number) {
    m3B = x * -1 + w
    m1R = 0.5 * x + 0.866 * y + w
    m4L = 0.5 * x + -0.866 * y + w
}
input.onButtonPressed(Button.A, function () {
    motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Backward, 255)
    motionbit.runMotor(MotionBitMotorChannel.M4, MotionBitMotorDirection.Backward, 255)
    basic.pause(2000)
    motionbit.brakeMotor(MotionBitMotorChannel.All)
})
basic.forever(function () {
	
})
