#!/bin/sh
# Contact sheet of viewport captures down the page: scripts/sheet.sh <name> <w> <h> <path> <cols> <thumbW> y1,y2,...
name=$1; w=$2; h=$3; path=$4; cols=$5; tw=$6; ys=$7; shift 7
node scripts/shoot.mjs "$name" "$w" "$h" "$path" --y="$ys" "$@" | tail -1
n=$(echo "$ys" | tr ',' '\n' | wc -l | tr -d ' ')
rows=$(( (n + cols - 1) / cols ))
inputs=""; for y in $(echo "$ys" | tr ',' ' '); do inputs="$inputs -i .impeccable/review/$name-y$y.png"; done
filter=""; i=0; for y in $(echo "$ys" | tr ',' ' '); do filter="$filter[$i]scale=$tw:-1[s$i];"; i=$((i+1)); done
lay=""; i=0; while [ $i -lt $n ]; do lay="$lay[s$i]"; i=$((i+1)); done
th=$(( tw * h / w ))
layout=""; i=0; while [ $i -lt $n ]; do c=$((i % cols)); r=$((i / cols)); layout="$layout$((c*tw))_$((r*th))|"; i=$((i+1)); done
ffmpeg -y -loglevel error $inputs -filter_complex "$filter${lay}xstack=inputs=$n:layout=${layout%|}:fill=black" ".impeccable/review/$name-sheet.jpg"
