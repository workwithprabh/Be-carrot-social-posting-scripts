#!/bin/bash
# pack.sh silent.mp4 sound.wav out.mp4: one clean encode with standard phone colours and -14 LUFS, for posting
ffmpeg -nostdin -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 18 -maxrate 12M -bufsize 24M -bf 0 -g 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 128k -ar 44100 -use_editlist 0 -movflags +faststart -shortest "$3"
