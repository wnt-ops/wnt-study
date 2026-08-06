{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let seconds = 1500;\
let timerRunning = false;\
\
\
function startTimer()\{\
\
    if(timerRunning) return;\
\
    timerRunning = true;\
\
    let timer = document.getElementById("timer");\
\
\
    let countdown = setInterval(()=>\{\
\
\
        let minutes = Math.floor(seconds / 60);\
\
        let secs = seconds % 60;\
\
\
        timer.innerHTML =\
        minutes + ":" + \
        (secs < 10 ? "0" : "") + secs;\
\
\
        seconds--;\
\
\
        if(seconds < 0)\{\
\
            clearInterval(countdown);\
\
            timer.innerHTML="\uc0\u55356 \u57225  Finished!";\
\
            seconds=1500;\
\
            timerRunning=false;\
\
        \}\
\
\
    \},1000);\
\
\}\
}