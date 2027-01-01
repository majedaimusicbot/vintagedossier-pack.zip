#!/usr/bin/env bash
# usage: render_chunks.sh <bundleDir> <CompId> <totalFrames> <outDir> [chunkFrames=900]
# Muted, resumable chunks from ONE ready bundle (npx remotion bundle --out-dir <bundleDir>). Join, add grain and sound with ffmpeg afterwards.
B="$1"; C="$2"; N="$3"; D="$4"; n="${5:-900}"; mkdir -p "$D"
for ((s=0,i=0; s<N; s+=n,i++)); do e=$((s+n-1)); [ $e -ge $N ] && e=$((N-1)); f="$D/p$(printf %03d $i).mp4"; [ -s "$f" ] && continue
  for try in 1 2; do npx remotion render "$B" "$C" "$D/tmp.mp4" --frames=$s-$e --concurrency=$(nproc) --crf=17 --muted --log=error && mv "$D/tmp.mp4" "$f" && break; done; echo "$(date +%T) $i $s-$e $([ -s "$f" ] && echo ok || echo FAIL)"; done; echo END
