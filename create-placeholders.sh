#!/bin/bash
for i in {1..40}; do
  if [ $i -le 8 ]; then
    cat="t1"
    color1="#ffb3d9"; color2="#ff80b3"
  elif [ $i -le 16 ]; then
    cat="t2"
    color1="#a8d0ff"; color2="#7ab8ff"
  elif [ $i -le 24 ]; then
    cat="t3"
    color1="#a8ffd0"; color2="#7affb3"
  elif [ $i -le 32 ]; then
    cat="t4"
    color1="#d0a8ff"; color2="#b37aff"
  elif [ $i -le 36 ]; then
    cat="m1"
    color1="#ffd0a8"; color2="#ffb37a"
  else
    cat="m2"
    color1="#fff0a8"; color2="#ffe07a"
  fi
  
  num=$((i % 8 + 1))
  
  cat > "/Users/delvanoliveirasilva/kids-catalog/public/images/products/${cat}-${num}.svg" << EOF
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
  <defs>
    <linearGradient id="prodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:0.2" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:0.5" />
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="url(#prodGrad)"/>
  <circle cx="150" cy="150" r="50" fill="${color1}" opacity="0.3"/>
  <text x="150" y="280" text-anchor="middle" font-family="Poppins, sans-serif" font-size="18" fill="${color2}" font-weight="600">${cat^^}-${num}</text>
  <text x="150" y="310" text-anchor="middle" font-family="Quicksand, sans-serif" font-size="14" fill="${color2}" opacity="0.7">Produto ${i}</text>
</svg>
EOF
done
