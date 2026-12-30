#!/bin/sh
# Start one ephemeral Mesa software display for the supplied client command on Linux.
set -eu
if [ "$#" -lt 1 ]; then
    echo "Usage: sh Workshop/setup/software.sh command [arguments...]" >&2
    exit 2
fi
export LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3 ALSOFT_DRIVERS=null
if [ -n "${DISPLAY:-}" ]; then
    exec "$@"
fi
if [ "${ILLUSTRATED_XORG_TCP:-0}" != 1 ] && command -v xvfb-run >/dev/null; then
    exec xvfb-run -a -s "-screen 0 1364x1024x24 +extension GLX -nolisten tcp" "$@"
fi
# Alternate backend for systems configured with a local Xorg dummy video driver.
work=$(mktemp -d)
server=""
cleanup() {
    if [ -n "$server" ]; then
        kill "$server" 2>/dev/null || :
        wait "$server" 2>/dev/null || :
    fi
    rm -f "$work/auth" "$work/Xorg.log" "$work/Xorg.log.old" "$work/output"
    rmdir "$work" || :
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM
export XAUTHORITY="$work/auth"
number=$((100 + $$ % 5000))
export DISPLAY=:$number
if [ "${ILLUSTRATED_XORG_TCP:-0}" = 1 ]; then
    export DISPLAY=127.0.0.1:$number
fi
touch "$XAUTHORITY"
xauth -f "$XAUTHORITY" add "$DISPLAY" . "$(mcookie)"
if [ "${ILLUSTRATED_XORG_TCP:-0}" = 1 ]; then
    Xorg ":$number" -noreset -auth "$XAUTHORITY" -nolisten local -nolisten unix -listen tcp -nolisten inet6 \
        -logfile "$work/Xorg.log" >"$work/output" 2>&1 &
else
    Xorg ":$number" -noreset -auth "$XAUTHORITY" -nolisten tcp -logfile "$work/Xorg.log" >"$work/output" 2>&1 &
fi
server=$!
for attempt in $(seq 1 40); do
    if xdpyinfo >/dev/null 2>&1; then
        "$@"
        exit $?
    fi
    kill -0 "$server" 2>/dev/null || break
    sleep .25
done
cat "$work/output" >&2
echo "Xorg did not start. Install Xvfb or set DISPLAY to an existing X display." >&2
exit 1
