function domove (x: number, y: number, w: number) {
    m3B = x * -1 + w
    m1R = 0.5 * x + 0.866 * y + w
    m4L = 0.5 * x + -0.866 * y + w
    max = Math.max(Math.max(Math.max(Math.abs(m1R), Math.abs(m3B)), Math.abs(m4L)), 255)
    m1R = Math.map(m1R, max * -1, max, -255, 255)
    m3B = Math.map(m3B, max * -1, max, -255, 255)
    m4L = Math.map(m4L, max * -1, max, -255, 255)
    if (m1R >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Backward, Math.abs(m1R))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M1, MotionBitMotorDirection.Forward, Math.abs(m1R))
    }
    if (m3B >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M3, MotionBitMotorDirection.Forward, Math.abs(m3B))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M3, MotionBitMotorDirection.Backward, Math.abs(m3B))
    }
    if (m4L >= 0) {
        motionbit.runMotor(MotionBitMotorChannel.M4, MotionBitMotorDirection.Forward, Math.abs(m4L))
    } else {
        motionbit.runMotor(MotionBitMotorChannel.M4, MotionBitMotorDirection.Backward, Math.abs(m4L))
    }
}
input.onButtonPressed(Button.A, function () {
    ok = 1
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    comeDATA = serial.readLine().split(",")
    sensor = parseFloat(comeDATA[0])
    target_ball = xyPoint.createPoint(parseFloat(comeDATA[1]) - 255, parseFloat(comeDATA[2]) - 255)
    for (let カウンター = 0; カウンター <= 4; カウンター++) {
        配列[カウンター] = Math.floor(sensor / 2 ** カウンター) % 2
    }
})
input.onButtonPressed(Button.AB, function () {
    ok = 1
    muki = input.compassHeading()
})
input.onButtonPressed(Button.B, function () {
    ok = 0
    motionbit.brakeMotor(MotionBitMotorChannel.All)
})
let out = 0
let 座標: xyPoint.Point = null
let muku = 0
let muki = 0
let target_ball: xyPoint.Point = null
let comeDATA: string[] = []
let ok = 0
let max = 0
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

    //% block=" X: %x 増やす Y: %y"
    //% blockSetVariable=x
    export function addPoint(x:Point,y:Point) {
        
    }

    //% block="座標 X: %x Y: %y"
    //% blockAddVariable=座標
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
xyPoint.createPoint(0, -255),
xyPoint.createPoint(255, -255),
xyPoint.createPoint(255, 255),
xyPoint.createPoint(-255, -255),
xyPoint.createPoint(-255, 255)
]
sensor = 0
basic.forever(function () {
    if (ok == 1) {
        muku = muki - input.compassHeading()
        if (muku < -180) {
            muku += 360
        } else if (muku > 180) {
            muku += -360
        } else {
        	
        }
        muku = muku * 1
        座標 = xyPoint.createPoint(0, 0)
        for (let c = 0; c <= 4; c++) {
            if (配列[c] == 1) {
                out = 10
                music.play(music.createSoundExpression(WaveShape.Sine, 2000, 2000, 255, 255, 20, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                座標 = xyPoint.createPoint(xyPoint.getX(座標) + xyPoint.getX(rec_move[c]), xyPoint.getY(座標) + xyPoint.getY(rec_move[c]))
            }
        }
        if (out <= 0) {
            domove(xyPoint.getX(target_ball) * -1, xyPoint.getY(target_ball), muku)
        } else if (out == 10) {
            domove(xyPoint.getX(座標) * -1, xyPoint.getY(座標), muku)
            out += -1
        } else {
            out += -1
        }
    }
})
