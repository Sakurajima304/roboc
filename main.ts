function domove (x: number, y: number, w: number) {
    m3B = x * -1 + 0
    m1R = 0.5 * x + 0.866 * y + w
    m4L = 0.5 * x + -0.866 * y + w
    m1R = Math.map(m1R, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256) * -1, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256), -256, 256)
    m3B = Math.map(m3B, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256) * -1, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256), -256, 256)
    m4L = Math.map(m4L, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256) * -1, Math.max(Math.max(Math.max(m1R, m3B), m4L), 256), -256, 256)
    if (m1R >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Forward, Math.abs(m1R))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Backward, Math.abs(m1R))
    }
    if (m3B >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M3, MotionBitMotorDirection.Forward, Math.abs(m3B))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M3, MotionBitMotorDirection.Backward, Math.abs(m3B))
    }
    if (m4L >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Forward, Math.abs(m4L))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M4, MotionBitMotorDirection.Backward, Math.abs(m4L))
    }
}
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    sensor = parseFloat(serial.readLine())
    for (let カウンター = 0; カウンター <= 5; カウンター++) {
        配列[カウンター] = Math.floor(sensor / 2 ** カウンター) % 2
    }
})
input.onButtonPressed(Button.A, function () {
    ok = 1
    motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Forward, 128)
    basic.pause(2000)
    motionbit.brakeMotor(MotionBitMotorChannel.All)
})
input.onButtonPressed(Button.B, function () {
    motionbit.brakeMotor(MotionBitMotorChannel.All)
    ok = 0
})
let ok = 0
let m4L = 0
let m1R = 0
let m3B = 0
let sensor = 0
let 配列: number[] = []
namespace xyPoint {
    export class Point {
        public x: number;
        public y: number;

        constructor(x: number, y: number) {
            this.x = x;
            this.y = y;
        }
    }

    //% block="座標 X: %x Y: %y"
    //% blockSetVariable=座標
    export function createPoint(x: number, y: number): Point {
        return new Point(x, y);
    }

    //% block="%p の X"
    //% p.shadow=variables_get
    //% p.defl=座標
    export function getX(p: Point): number {
        return p ? p.x : 0;
    }

    //% block="%p の Y"
    //% p.shadow=variables_get
    //% p.defl=座標
    export function getY(p: Point): number {
        return p ? p.y : 0;
    }

    //% block="%p の X を %x にする"
    //% p.shadow=variables_get
    //% p.defl=座標
    export function setX(p: Point, x: number): void {
        if (p) p.x = x;
    }

    //% block="%p の Y を %y にする"
    //% p.shadow=variables_get
    //% p.defl=座標
    export function setY(p: Point, y: number): void {
        if (p) p.y = y;
    }
}
配列 = [
0,
0,
0,
0,
0
]
serial.redirect(
SerialPin.P13,
SerialPin.P12,
BaudRate.BaudRate9600
)
let rec_move = [
xyPoint.createPoint(0, -100),
xyPoint.createPoint(100, -100),
xyPoint.createPoint(100, 100),
xyPoint.createPoint(-100, -100),
xyPoint.createPoint(-100, 100)
]
sensor = 0
basic.forever(function () {
    for (let c = 0; c <= 4; c++) {
        if (配列[c] == 1) {
            if (ok == 1) {
                domove(xyPoint.getX(rec_move[c]), xyPoint.getY(rec_move[c]), 0)
            }
            music.play(music.createSoundExpression(
            WaveShape.Sine,
            2000,
            2000,
            255,
            255,
            100,
            SoundExpressionEffect.None,
            InterpolationCurve.Linear
            ), music.PlaybackMode.InBackground)
        }
    }
})
