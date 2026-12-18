
export function createAvatar(gender) {
  const girl = gender === 'girl';
  const main = girl ? '#d18bf9' : '#6596fb';
  const dark = girl ? '#8157c8' : '#3656ac';
  // Static trusted strings only: neither user input nor arbitrary markup is interpolated.
  return '<svg viewBox="0 0 180 390" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    +'<ellipse cx="90" cy="382" rx="54" ry="7" fill="#141837" opacity=".4"/>'
    +'<rect x="64" y="249" width="23" height="111" rx="11" fill="#35405f"/>'
    +'<rect x="93" y="249" width="23" height="111" rx="11" fill="#35405f"/>'
    +'<path d="M56 350h33v25H48q-7-13 8-25M97 350h30q16 12 4 25H93z" fill="#f3f5ff"/>'
    +(girl?'<path d="M51 81Q35 28 90 23q55 2 39 63l-9 47H60z" fill="#342b49"/>':'<path d="M54 77Q35 27 90 27q46 0 36 51z" fill="#332b49"/>')
    +'<rect x="80" y="113" width="20" height="31" rx="8" fill="#e1a77d"/>'
    +'<path d="M63 139Q90 126 117 139L134 254Q92 275 45 254z" fill="'+main+'"/>'
    +'<path d="M61 143Q41 140 33 172L24 248q7 13 17 4l29-74z" fill="'+dark+'"/>'
    +'<path d="M119 143q20-2 28 30l9 75q-7 12-18 4l-29-73z" fill="'+dark+'"/>'
    +'<ellipse cx="32" cy="254" rx="10" ry="16" fill="#eeb58b"/>'
    +'<ellipse cx="148" cy="254" rx="10" ry="16" fill="#eeb58b"/>'
    +'<ellipse cx="90" cy="88" rx="42" ry="51" fill="#f1bc94"/>'
    +'<path d="M48 79q-4-55 42-55 42 0 42 57Q119 54 108 57q-23 13-60 22z" fill="#332b49"/>'
    +(girl?'<path d="M50 71Q33 115 45 148q10-12 13-43M129 73q16 45 3 74l-14-35" fill="#332b49"/>':'')
    +'<ellipse cx="74" cy="91" rx="4" ry="5" fill="#2b2838"/>'
    +'<ellipse cx="106" cy="91" rx="4" ry="5" fill="#2b2838"/>'
    +'<path d="M81 113q10 9 19 0" fill="none" stroke="#a96065" stroke-width="3" stroke-linecap="round"/>'
    +'<path d="M80 143l10 14 10-14" fill="none" stroke="#e9eaff" stroke-width="5"/>'
    +'</svg>';
}
