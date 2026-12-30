// Original golden retriever art. Inject once: document.body.insertAdjacentHTML('afterbegin', DOG_SYMBOLS)
const DOG_SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<linearGradient id="gd-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD58A"/><stop offset=".55" stop-color="#FBC56F"/><stop offset="1" stop-color="#F6B95A"/></linearGradient>
<linearGradient id="gd-ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDAA50"/><stop offset="1" stop-color="#D4822F"/></linearGradient>
<linearGradient id="gd-muz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#FFE8C2"/></linearGradient>
<linearGradient id="gd-blaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0CF" stop-opacity="0"/><stop offset=".6" stop-color="#FFF3DA"/></linearGradient>
<linearGradient id="gd-nose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3B32"/><stop offset="1" stop-color="#2B1916"/></linearGradient>
<radialGradient id="gd-eye" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#7A4526"/><stop offset=".6" stop-color="#36201A"/><stop offset="1" stop-color="#24130F"/></radialGradient>
<linearGradient id="gd-tongue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0697F"/><stop offset="1" stop-color="#FF9DAB"/></linearGradient>
<linearGradient id="gd-bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBEF"/><stop offset="1" stop-color="#FFEBC6"/></linearGradient>
<radialGradient id="gd-ball" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#EEFB8A"/><stop offset=".6" stop-color="#CFE94E"/><stop offset="1" stop-color="#A6CB32"/></radialGradient>
<g id="gd-earL">
<path d="M29 19C19 17 11 24 8 36C5 47 2 55 4 64C5 69 8 70 9 69C9 75 13 79 16 76C18 81 24 81 25 76C29 75 31 69 30 62C29 52 34 42 37 30Z" fill="url(#gd-ear)"/>
<path d="M13 41C10 50 9 57 10 63M20 42C17 53 16 61 18 70M26 46C24 55 23 61 25 68" fill="none" stroke="#B5661F" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
<path d="M14 29C17 24 22 22 27 23" fill="none" stroke="#FFCB7D" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
</g>
<g id="gd-head">
<path d="M50 12C32 11 22 21 21 36C20 44 19 49 17 55L21 56C18 61 18 64 18 67L23 67C22 72 24 75 25 77L30 76C34 88 41 95 50 95C59 95 66 88 70 76L75 77C76 75 78 72 77 67L82 67C82 64 82 61 79 56L83 55C81 49 80 44 79 36C78 21 68 11 50 12Z" fill="url(#gd-face)" transform="matrix(1.1 0 0 1 -5 0)"/>
<path d="M30 76C34 88 41 95 50 95C59 95 66 88 70 76C64 86 58 89 50 89C42 89 36 86 30 76Z" fill="#E59F42" opacity=".5" transform="matrix(1.1 0 0 1 -5 0)"/>
<path d="M27 66C27 70 29 73 31 75M32 74C33 78 35 81 38 83M73 66C73 70 71 73 69 75M68 74C67 78 65 81 62 83" fill="none" stroke="#E59F42" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
<use href="#gd-earL" transform="matrix(.76 0 0 .9 0 5)"/><use href="#gd-earL" transform="matrix(-.76 0 0 .9 100 5)"/>
<path d="M38 17C39 9 45 4 51 4C49 6 49 7 50 8C53 5 58 5 60 7C57 8 57 9 57 10C61 10 63 13 63 17C56 22 45 22 38 17Z" fill="#FFD58A"/>
<path d="M45 15C45 11 47 9 49 8M53 15C53 12 54 11 56 10" fill="none" stroke="#EBA94E" stroke-width="1.5" stroke-linecap="round"/>
<path d="M50 32C46 38 44 45 40 55H60C56 45 54 38 50 32Z" fill="url(#gd-blaze)"/>
<ellipse cx="27.5" cy="61" rx="5.5" ry="3.8" fill="#FF8F86" opacity=".6"/><ellipse cx="72.5" cy="61" rx="5.5" ry="3.8" fill="#FF8F86" opacity=".6"/>
</g>
<g id="gd-brow" fill="#FFF0CC"><ellipse cx="36" cy="33" rx="5" ry="2.7" transform="rotate(-14 36 33)"/><ellipse cx="64" cy="33" rx="5" ry="2.7" transform="rotate(14 64 33)"/></g>
<path id="gd-chops" d="M50 50C42 49 38 54 35 60C30 65 30 74 36 78C41 81 47 80 50 77C53 80 59 81 64 78C70 74 70 65 65 60C62 54 58 49 50 50Z" fill="url(#gd-muz)"/>
<g id="gd-snout">
<g fill="#DDA868"><circle cx="38" cy="69" r=".9"/><circle cx="41.5" cy="72.5" r=".9"/><circle cx="62" cy="69" r=".9"/><circle cx="58.5" cy="72.5" r=".9"/></g>
<path d="M50 53C56 53 60 54.5 60 58C60 62.5 54 67 50 67C46 67 40 62.5 40 58C40 54.5 44 53 50 53Z" fill="url(#gd-nose)"/>
<ellipse cx="47" cy="56.5" rx="4" ry="1.6" fill="#fff" opacity=".7"/>
</g>
<g id="gd-open">
<path d="M40 75C41 86 45 90 50 90C55 90 59 86 60 75C56 78 53 78 50 76C47 78 44 78 40 75Z" fill="#6B2A2C"/>
<path d="M43.5 80C45 77.5 55 77.5 56.5 80C57 88 56 94 50 94C44 94 43 88 43.5 80Z" fill="url(#gd-tongue)"/>
<path d="M50 81V88" stroke="#E0566F" stroke-width="1.5" stroke-linecap="round"/>
</g>
<path id="gd-lip" d="M50 66V73C48 78 40 79 36 74M50 73C52 78 60 79 64 74" fill="none" stroke="#5A3328" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<g id="gd-eyeL" transform="translate(-4.2 -5.6) scale(1.12)"><ellipse cx="35" cy="47" rx="6.3" ry="7.3" fill="url(#gd-eye)"/><circle cx="37.2" cy="44" r="2.5" fill="#fff"/><circle cx="32.8" cy="50.3" r="1.3" fill="#fff" opacity=".85"/></g>
</defs>
<symbol id="dog-happy" viewBox="0 0 100 100"><use href="#gd-head"/><use href="#gd-brow"/><use href="#gd-open"/><use href="#gd-chops"/><use href="#gd-snout"/><use href="#gd-lip"/><g class="blink"><use href="#gd-eyeL"/><use href="#gd-eyeL" x="30"/></g></symbol>
<symbol id="dog-sad" viewBox="0 0 100 100"><use href="#gd-head"/>
<path d="M29 36C33 35 37 33 40 29M71 36C67 35 63 33 60 29" fill="none" stroke="#B9691F" stroke-width="3" stroke-linecap="round"/>
<use href="#gd-chops"/><use href="#gd-snout"/>
<path d="M50 66V72M42 78C44 71.5 56 71.5 58 78" fill="none" stroke="#5A3328" stroke-width="2.3" stroke-linecap="round"/>
<use href="#gd-eyeL"/><use href="#gd-eyeL" x="30"/>
<path d="M28.5 51C31 49 39 49 41.5 51C40 56.8 30 56.8 28.5 51ZM58.5 51C61 49 69 49 71.5 51C70 56.8 60 56.8 58.5 51Z" fill="#9EDDFA" opacity=".85"/>
<path d="M30 55C33 60 34 62 34 64.5A4 4 0 0 1 26 64.5C26 62 27 60 30 55Z" fill="#7CCBF5"/><circle cx="28.7" cy="64" r="1.2" fill="#fff"/></symbol>
<symbol id="dog-wink" viewBox="0 0 100 100"><use href="#gd-head"/><use href="#gd-brow"/><use href="#gd-open"/><use href="#gd-chops"/><use href="#gd-snout"/><use href="#gd-lip"/><use href="#gd-eyeL"/>
<path d="M58.5 49C61 43 69 43 71.5 49" fill="none" stroke="#36201A" stroke-width="3.2" stroke-linecap="round"/></symbol>
<symbol id="dog-sleep" viewBox="0 0 100 100"><use href="#gd-head"/><use href="#gd-brow"/><use href="#gd-chops"/><use href="#gd-snout"/><use href="#gd-lip"/>
<path d="M28.5 46C31 52 39 52 41.5 46M58.5 46C61 52 69 52 71.5 46" fill="none" stroke="#36201A" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="paw" viewBox="0 0 100 100"><g fill="currentColor"><path d="M50 48C62 48 78 65 78 78C78 88 69 92 61 89C54 86.5 46 86.5 39 89C31 92 22 88 22 78C22 65 38 48 50 48Z"/><ellipse cx="37" cy="25" rx="10" ry="14" transform="rotate(-8 37 25)"/><ellipse cx="63" cy="25" rx="10" ry="14" transform="rotate(8 63 25)"/><ellipse cx="16" cy="47" rx="9" ry="12.5" transform="rotate(-24 16 47)"/><ellipse cx="84" cy="47" rx="9" ry="12.5" transform="rotate(24 84 47)"/></g></symbol>
<symbol id="bone" viewBox="0 0 100 100"><g transform="rotate(-35 50 50)">
<path d="M26 40H74C70 28 82 21 89 28C93 32 92 38 89 42C97 42 100 50 96 56C91 64 78 63 74 56C70 58 30 58 26 56C22 63 9 64 4 56C0 50 3 42 11 42C8 38 7 32 11 28C18 21 30 28 26 40Z" transform="translate(0 7)" fill="#E3B877"/>
<path d="M26 40H74C70 28 82 21 89 28C93 32 92 38 89 42C97 42 100 50 96 56C91 64 78 63 74 56C70 58 30 58 26 56C22 63 9 64 4 56C0 50 3 42 11 42C8 38 7 32 11 28C18 21 30 28 26 40Z" transform="translate(0 3)" fill="url(#gd-bone)"/>
<path d="M32 48H58M65 48H67" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></symbol>
<symbol id="ball" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="url(#gd-ball)"/><path d="M50 95A45 45 0 0 0 95 50C88 70 70 84 38 93.5Q44 95 50 95Z" fill="#8DB526" opacity=".35"/>
<path d="M19 17.5C40 32 40 68 19 82.5M81 17.5C60 32 60 68 81 82.5" fill="none" stroke="#fff" stroke-width="6"/><ellipse cx="47" cy="17" rx="10" ry="4.5" fill="#fff" opacity=".5"/></symbol>
</svg>`;
