print("Hello World!")
import board
import digitalio
import time
import busio
from collections import deque
import math

SLEEPTIME=0.0
STEPCOUNT=80
STEPTIME=0.01
BALL_LEN=400
BALL_CUT=50


uart = busio.UART(board.GP0, board.GP1, baudrate=9600, timeout=0.1)

Rec_C_pin=board.GP13
Rec_RC_pin=board.GP12
Rec_RB_pin=board.GP11
Rec_LC_pin=board.GP14
Rec_LB_pin=board.GP15

rec_C=digitalio.DigitalInOut(Rec_C_pin)
rec_C.direction=digitalio.Direction.INPUT
rec_RC=digitalio.DigitalInOut(Rec_RC_pin)
rec_RC.direction=digitalio.Direction.INPUT
rec_RB=digitalio.DigitalInOut(Rec_RB_pin)
rec_RB.direction=digitalio.Direction.INPUT
rec_LC=digitalio.DigitalInOut(Rec_LC_pin)
rec_LC.direction=digitalio.Direction.INPUT
rec_LB=digitalio.DigitalInOut(Rec_LB_pin)
rec_LB.direction=digitalio.Direction.INPUT

Ball_FR_pin=board.GP21
Ball_FL_pin=board.GP20
Ball_CR_pin=board.GP19
Ball_RR_pin=board.GP18
Ball_CL_pin=board.GP17
Ball_RL_pin=board.GP16

ball_FR=digitalio.DigitalInOut(Ball_FR_pin)
ball_FR.direction=digitalio.Direction.INPUT
ball_FL=digitalio.DigitalInOut(Ball_FL_pin)
ball_FL.direction=digitalio.Direction.INPUT
ball_CR=digitalio.DigitalInOut(Ball_CR_pin)
ball_CR.direction=digitalio.Direction.INPUT
ball_RR=digitalio.DigitalInOut(Ball_RR_pin)
ball_RR.direction=digitalio.Direction.INPUT
ball_CL=digitalio.DigitalInOut(Ball_CL_pin)
ball_CL.direction=digitalio.Direction.INPUT
ball_RL=digitalio.DigitalInOut(Ball_RL_pin)
ball_RL.direction=digitalio.Direction.INPUT

recs=[rec_C,rec_LC,rec_LB,rec_RC,rec_RB]
for item in recs:
    item.pull=digitalio.Pull.UP
balls=[ball_FR,ball_CR,ball_RR,ball_FL,ball_CL,ball_RL]
for item in balls:
    item.pull=digitalio.Pull.UP
ballsQueue=[deque([],BALL_LEN),deque([],BALL_LEN),deque([],BALL_LEN),deque([],BALL_LEN),deque([],BALL_LEN),deque([],BALL_LEN)]
ballVects=[(1,10),(10,0),(1,-10),(-1,10),(-10,0),(-1,-10)]
ballCount=[0,0,0,0,0,0]
ballData=["FR","CR","RR","FL","CL","RL"]
hosei=[120,125,120,110,125,120]

while True:

    
    index=0
    while index<=STEPCOUNT:
        dirs=0
        go=0
        for item in recs:
            
            if not item.value:
                go+=1<<dirs    
            dirs+=1
        for i in range(0,6):
            ballsQueue[i].append(1-balls[i].value)

        index+=1
        time.sleep(SLEEPTIME)
    for i in range(0,6):
            ballCount[i]=sum(ballsQueue[i])
            if BALL_CUT-abs(ballCount[i]-hosei[i])<0:
                ballCount[i]=0
            else:
                ballCount[i]=BALL_CUT-abs(ballCount[i]-hosei[i])
            #print(abs(ballCount[i]-hosei[i]),end=",")
    if not go==0:
            meg=f"{go}\n"
            #uart.write(meg.encode("utf-8"))
    maxball=max(ballCount)
    minball=min(ballCount)
    for i in range(0,6):
        if ballCount[i] == maxball:
            print(ballData[i])
    #print()
    vecs=[0,0]
    for i in range(0,6):
            vecs[0]+=(ballCount[i])*(ballVects[i][0])
            vecs[1]+=(ballCount[i])*(ballVects[i][1])
    length =math.sqrt(sum(x * x for x in vecs))
    if length == 0:
        unit_v = (0.0, 0.0)
    else:
        unit_v = tuple(x / length for x in vecs)
    print(unit_v)
    
    time.sleep(0.01)
