# Start X on tty1 only
if [[ -z $DISPLAY && $TTY = /dev/tty1 ]]; then
  exec startx
fi
