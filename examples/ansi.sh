#!/bin/sh
# Preview the terminal's normal, bright, and dim ANSI colors.
printf '\033[2J\033[HTomorrow / terminal spectrum\n\n'
for style in 0 1 2; do
  case "$style" in
    0) printf 'NORMAL  ' ;;
    1) printf 'BRIGHT  ' ;;
    2) printf 'DIM     ' ;;
  esac
  for color in 30 31 32 33 34 35 36 37; do
    if [ "$style" = 1 ]; then
      printf '\033[%smAa0123  \033[0m' "$((color + 60))"
    else
      printf '\033[%s;%smAa0123  \033[0m' "$style" "$color"
    fi
  done
  printf '\n\n'
done
printf '\033[32mPASS\033[0m     Build complete\n'
printf '\033[33mWARNING\033[0m  Review this change\n'
printf '\033[31mERROR\033[0m    Expected a valid channel\n'
printf '\033[34mINFO\033[0m     Listening on localhost\n\n'
printf '\033[40;37m ANSI black background / white text \033[0m\n\n'
