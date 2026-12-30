// Extra golden retriever art. Inject after DOG_SYMBOLS (reuses some #gd-* gradients).
const EXTRA_SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<linearGradient id="gx-pup" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEBC0"/><stop offset=".6" stop-color="#FFDE9F"/><stop offset="1" stop-color="#F9CC84"/></linearGradient>
<linearGradient id="gx-pear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8CB82"/><stop offset="1" stop-color="#E5A654"/></linearGradient>
<linearGradient id="gx-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FA8F5"/><stop offset="1" stop-color="#6C74D6"/></linearGradient>
<linearGradient id="gx-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E6E4F3"/></linearGradient>
<linearGradient id="gx-pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9CC2"/><stop offset="1" stop-color="#F0609A"/></linearGradient>
<linearGradient id="gx-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD9CB"/><stop offset="1" stop-color="#36AFA6"/></linearGradient>
<linearGradient id="gx-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7B74"/><stop offset="1" stop-color="#DE4450"/></linearGradient>
<linearGradient id="gx-wiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6BEA"/><stop offset="1" stop-color="#5F3DB8"/></linearGradient>
<linearGradient id="gx-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE680"/><stop offset="1" stop-color="#F8B32E"/></linearGradient>
<linearGradient id="gx-lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D2A45"/><stop offset="1" stop-color="#5A5490"/></linearGradient>
<radialGradient id="gx-glass"><stop offset=".6" stop-color="#CFF1FF" stop-opacity="0"/><stop offset=".88" stop-color="#BDEBFF" stop-opacity=".14"/><stop offset="1" stop-color="#9ED9FA" stop-opacity=".42"/></radialGradient>
<linearGradient id="gx-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6BB8F7"/><stop offset="1" stop-color="#3B87DB"/></linearGradient>
<linearGradient id="gx-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EDB7F"/><stop offset="1" stop-color="#4DAF63"/></linearGradient>
<linearGradient id="gx-fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B4A"/><stop offset="1" stop-color="#FF9F2E"/></linearGradient>
<linearGradient id="gx-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDB876"/><stop offset="1" stop-color="#D39450"/></linearGradient>
<path id="gx-brim" d="M22 28C36 19 64 19 78 28" fill="none" stroke-linecap="round"/>
<path id="gx-dome" d="M21 28C21 11 33 3 50 3C67 3 79 11 79 28C64 19 36 19 21 28Z"/>
<path id="gx-star" d="M0-5L1.6-1.8L5-1.4L2.5 1L3.1 4.5L0 2.8L-3.1 4.5L-2.5 1L-5-1.4L-1.6-1.8Z" stroke-linejoin="round"/>
<g id="gx-fl"><g fill="var(--p,#fff)"><circle cy="-4" r="3.1"/><circle cx="3.8" cy="-1.2" r="3.1"/><circle cx="2.4" cy="3.2" r="3.1"/><circle cx="-2.4" cy="3.2" r="3.1"/><circle cx="-3.8" cy="-1.2" r="3.1"/></g><circle r="2.4" fill="#FFC83D"/></g>
<path id="gx-leaf" d="M0 0C2-6 8-7 11-5C10 0 5 3 0 0Z" fill="#6CC070"/>
<path id="gx-ker" d="M17 79C27 86 38 90.5 50 90.5C62 90.5 73 86 83 79C86 83 85 87 81 89.5C70 94 60 99.5 50 99.5C40 99.5 30 94 19 89.5C15 87 14 83 17 79Z"/>
<clipPath id="gx-kc"><use href="#gx-ker"/></clipPath>
<g id="gx-knot"><path d="M83 84C89 80 95 80 97 83C97 87 91 89 84 87ZM82 86C87 88 92 93 91 97C87 99 81 94 80 88Z"/><circle cx="82" cy="85" r="4.6"/></g>
<path id="gx-kd" d="M17 79C27 86 38 90.5 50 90.5C62 90.5 73 86 83 79M79 83.5C81 82 84 82.5 85.5 84.5" fill="none" stroke-width="1.6" stroke-linecap="round"/>
</defs>
<symbol id="dog-puppy" viewBox="0 0 100 100">
<path d="M50 14C27 13 13 31 12 55C11 80 28 94 50 94C72 94 89 80 88 55C87 31 73 13 50 14Z" fill="url(#gx-pup)"/>
<path d="M14 66C19 85 33 94 50 94C67 94 81 85 86 66C79 82 66 89 50 89C34 89 21 82 14 66Z" fill="#EDB566" opacity=".45"/>
<g id="gx-pe"><path d="M28 21C18 17 9 25 6 37C3 48 3 57 8 60C10 65 16 65 18 61C22 60 23 56 23 51C24 41 28 34 35 27Z" fill="url(#gx-pear)"/><path d="M12 40C10 47 10 52 11 56M18 42C16 48 16 52 17 56" fill="none" stroke="#C98838" stroke-width="1.8" stroke-linecap="round" opacity=".5"/><path d="M13 30C16 25 20 23 25 24" fill="none" stroke="#FFE3AE" stroke-width="2.6" stroke-linecap="round" opacity=".8"/></g><use href="#gx-pe" transform="matrix(-1 0 0 1 100 0)"/>
<path d="M39 19C39 11 44 6 50 5C48 8 49 9 50 10C53 7 57 7 60 9C57 10 57 11 57 12C60 13 62 15 62 19C55 23 46 23 39 19Z" fill="#FFEBC0"/><path d="M46 17C46 13 47 11 49 10M53 17C53 14 54 13 56 12" fill="none" stroke="#EDBE74" stroke-width="1.5" stroke-linecap="round"/>
<path d="M50 34C46 42 43 52 40 62H60C57 52 54 42 50 34Z" fill="url(#gd-blaze)"/>
<g fill="#FFF8E4"><ellipse cx="34" cy="41" rx="4.5" ry="2.5" transform="rotate(-14 34 41)"/><ellipse cx="66" cy="41" rx="4.5" ry="2.5" transform="rotate(14 66 41)"/></g>
<ellipse cx="21" cy="70" rx="6.5" ry="4.3" fill="#FF8F86" opacity=".55"/><ellipse cx="79" cy="70" rx="6.5" ry="4.3" fill="#FF8F86" opacity=".55"/>
<path d="M45.5 79C45.5 90 54.5 90 54.5 79Z" fill="url(#gd-tongue)"/>
<path d="M50 61C43 60 39 64 37 69C33 73 34 80 40 82C44 83 48 82 50 80C52 82 56 83 60 82C66 80 67 73 63 69C61 64 57 60 50 61Z" fill="url(#gd-muz)"/>
<path d="M50 63.5C55 63.5 57.5 65 57.5 67.5C57.5 71 53 73.5 50 73.5C47 73.5 42.5 71 42.5 67.5C42.5 65 45 63.5 50 63.5Z" fill="url(#gd-nose)"/><ellipse cx="48" cy="66.3" rx="3" ry="1.2" fill="#fff" opacity=".7"/>
<path d="M50 73V77C48.5 81 43 81 40.5 78M50 77C51.5 81 57 81 59.5 78" fill="none" stroke="#5A3328" stroke-width="2" stroke-linecap="round"/>
<g class="blink"><g id="gx-pey"><ellipse cx="32" cy="57" rx="8.3" ry="9.3" fill="url(#gd-eye)"/><circle cx="35" cy="53" r="3.3" fill="#fff"/><circle cx="29" cy="61.3" r="1.8" fill="#fff" opacity=".85"/></g><use href="#gx-pey" x="36"/></g></symbol>

<symbol id="acc-nightcap" viewBox="0 0 100 100">
<path d="M21 28C20 9 36 0 54 2C74 4 88 14 91 35C92 40 85 41 83 37C81 29 78 25 74 22C64 19 36 19 21 28Z" fill="url(#gx-night)"/>
<path d="M66 8C76 13 84 23 86 35" fill="none" stroke="#5860C0" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
<g fill="#FFE58A"><use href="#gx-star" transform="translate(36 14)scale(.8)"/><use href="#gx-star" transform="translate(56 10)scale(.7)"/><use href="#gx-star" transform="translate(79 23)scale(.65)"/></g>
<use href="#gx-brim" stroke="#D5D3EC" stroke-width="9.5" y="1"/><use href="#gx-brim" stroke="#fff" stroke-width="8"/>
<circle cx="88" cy="40" r="7" fill="#DAD8EF"/><circle cx="87.3" cy="39.2" r="6" fill="#fff"/></symbol>

<symbol id="acc-party" viewBox="0 0 100 100">
<path d="M24 27L45 5Q50 1 55 5L76 27C62 20 38 20 24 27Z" fill="url(#gx-pink)"/>
<path d="M35.5 15L41 9.3C48 11 58 17 63.5 22.5C59 21.6 54 21.2 49 21.2C45 18.5 40 16.5 35.5 15Z" fill="#FFE27A"/>
<g fill="#fff"><circle cx="54" cy="11.5" r="1.7"/><circle cx="34" cy="20" r="1.7"/><circle cx="62" cy="16" r="1.5"/></g>
<path d="M24 28C38 20.5 62 20.5 76 28" fill="none" stroke="#4CC9D9" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 5.3"/><path d="M24 28C38 20.5 62 20.5 76 28" fill="none" stroke="#7FE3EC" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="50" cy="6.3" r="6" fill="#FFC93C"/><circle cx="48.5" cy="5" r="3.4" fill="#FFE27A"/></symbol>

<symbol id="acc-beanie" viewBox="0 0 100 100">
<use href="#gx-dome" fill="url(#gx-teal)" transform="translate(0 2)"/>
<path d="M30 20C31 14 35 10 40 8M40 18.5C40 13 42 10 45 7.5M50 18V8M60 18.5C60 13 58 10 55 7.5M70 20C69 14 65 10 60 8" fill="none" stroke="#2A958E" stroke-width="2" stroke-linecap="round" opacity=".55"/>
<use href="#gx-brim" stroke="#2A958E" stroke-width="10.5" y="1"/><use href="#gx-brim" stroke="#FFF3DC" stroke-width="9"/>
<path d="M27 22.5L29 28.5M34 19.5L35.5 25.5M42 17.7L42.5 24M50 17V23.5M58 17.7L57.5 24M66 19.5L64.5 25.5M73 22.5L71 28.5" stroke="#E5CDA2" stroke-width="2" stroke-linecap="round"/>
<circle cx="50" cy="6.5" r="6.5" fill="#F2DDB4"/><circle cx="49" cy="5.8" r="5" fill="#FFF8E8"/></symbol>

<symbol id="acc-flower" viewBox="0 0 100 100">
<path d="M20 29C34 17 66 17 80 29" fill="none" stroke="#58AE62" stroke-width="3.5" stroke-linecap="round"/>
<use href="#gx-leaf" transform="translate(27 21)rotate(-40)"/><use href="#gx-leaf" transform="translate(73 21)scale(-1 1)rotate(-40)"/><use href="#gx-leaf" transform="translate(42 17)rotate(-70)"/><use href="#gx-leaf" transform="translate(58 17)scale(-1 1)rotate(-70)"/>
<use href="#gx-fl" style="--p:#C9A5FA" transform="translate(21 28)scale(.95)"/><use href="#gx-fl" style="--p:#C9A5FA" transform="translate(79 28)scale(.95)"/>
<use href="#gx-fl" transform="translate(34 21)scale(1.15)"/><use href="#gx-fl" transform="translate(66 21)scale(1.15)"/>
<use href="#gx-fl" style="--p:#FF8DB4" transform="translate(50 18)scale(1.5)"/></symbol>

<symbol id="acc-cool" viewBox="0 0 100 100">
<path d="M15 43L24 41M85 43L76 41" stroke="#2D2A45" stroke-width="4" stroke-linecap="round"/>
<path d="M22 38.5C32 36.5 42 37 50 40C58 37 68 36.5 78 38.5C80 39 80 41 79.5 44C78 56 72 59 65 59C57 59 54 54 52.5 46C51.5 44 48.5 44 47.5 46C46 54 43 59 35 59C28 59 22 56 20.5 44C20 41 20 39 22 38.5Z" fill="url(#gx-lens)" stroke="#2D2A45" stroke-width="2" stroke-linejoin="round"/>
<path d="M27 50L34 42M32 53L41 43M58 50L65 42M63 53L72 43" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".5"/></symbol>

<symbol id="acc-chef" viewBox="0 0 100 100">
<path d="M29 24C17 22 17 8 29 8C32 1 42 0 47 3C54-.5 66 1 70 8C83 8 83 22 71 24Z" fill="url(#gx-white)"/>
<path d="M35 9C35 13 37 15 39 16M62 8C63 12 61 15 59 16M50 8V14" fill="none" stroke="#CFCDE4" stroke-width="1.8" stroke-linecap="round"/>
<path d="M28 18C40 13.5 60 13.5 72 18L72.5 28C60 22.5 40 22.5 27.5 28Z" fill="#fff" stroke="#D9D7EA" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M50 23.5C46.5 21 46 17.5 48 17C49 17 50 18 50 18.5C50 18 51 17 52 17C54 17.5 53.5 21 50 23.5Z" fill="#FF7E92"/></symbol>

<symbol id="acc-pirate" viewBox="0 0 100 100">
<path d="M24 28L62 47L85 57" fill="none" stroke="#33283A" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M56 41C61 38 70 38 75 41C76 50 72 57 65.5 57C59 57 55 50 56 41Z" fill="#33283A"/><path d="M60 43C63 41.5 67 41.5 70 42" fill="none" stroke="#7A6B85" stroke-width="2" stroke-linecap="round"/>
<path d="M80 26C87 24 93 27 94 31C90 35 84 33 79 30ZM79 28C85 32 88 39 86 43C81 43 77 37 76 31Z" fill="#CC3947"/>
<path d="M20 30C19 11 33 3 50 3C67 3 81 11 80 30C64 22 36 22 20 30Z" fill="url(#gx-red)"/>
<path d="M20 30C36 22 64 22 80 30" fill="none" stroke="#C23342" stroke-width="3" stroke-linecap="round"/>
<g fill="#fff"><circle cx="31" cy="18" r="2.3"/><circle cx="39" cy="9.5" r="2"/><circle cx="61" cy="9.5" r="2"/><circle cx="69" cy="18" r="2.3"/><path d="M50 10C44.5 10 43 16 46.5 18V20H53.5V18C57 16 55.5 10 50 10Z"/></g><g fill="#C23342"><circle cx="47.8" cy="15" r="1.4"/><circle cx="52.2" cy="15" r="1.4"/></g><circle cx="79" cy="29" r="3.6" fill="#E8505A"/></symbol>

<symbol id="acc-wizard" viewBox="0 0 100 100">
<path d="M29 24C34 15 41 7 50 2C57-1 69 2 72 9C73 12 70 13 68 11C65 9 62 9 61 10C65 14 69 19 71 24C58 20 42 20 29 24Z" fill="url(#gx-wiz)"/>
<path d="M30 20.5C42 16 58 16 70 20.5L71.5 25H28.5Z" fill="#FFC93C"/>
<path d="M10 28C20 19 80 19 90 28C92 31 88 32 84 31C64 25 36 25 16 31C12 32 8 31 10 28Z" fill="#7049CB"/><path d="M14 27.5C28 21.5 72 21.5 86 27.5" fill="none" stroke="#A583F0" stroke-width="1.8" stroke-linecap="round"/>
<g fill="#FFE27A"><use href="#gx-star" transform="translate(50 11)scale(.95)"/><circle cx="42" cy="14.5" r="1.3"/><circle cx="59" cy="15" r="1.3"/></g></symbol>

<symbol id="acc-crown" viewBox="0 0 100 100">
<path d="M28 27L24 10L37 16L50 3L63 16L76 10L72 27C58 21 42 21 28 27Z" fill="url(#gx-gold)" stroke="#F8B32E" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M28.5 26C42 20 58 20 71.5 26" fill="none" stroke="#E8952A" stroke-width="4" stroke-linecap="round"/><path d="M28.5 24.8C42 18.8 58 18.8 71.5 24.8" fill="none" stroke="#FFE27A" stroke-width="2" stroke-linecap="round"/>
<circle cx="24" cy="9.5" r="3.3" fill="#FF7FA5"/><circle cx="50" cy="4" r="3.7" fill="#6CCBF5"/><circle cx="76" cy="9.5" r="3.3" fill="#FF7FA5"/><ellipse cx="50" cy="14" rx="3.2" ry="3.8" fill="#F0567E"/><circle cx="49" cy="12.8" r="1" fill="#fff"/><circle cx="37" cy="19" r="1.8" fill="#fff"/><circle cx="63" cy="19" r="1.8" fill="#fff"/></symbol>

<symbol id="acc-space" viewBox="0 0 100 100">
<circle cx="50" cy="49" r="47" fill="url(#gx-glass)"/><circle cx="50" cy="49" r="46.5" fill="none" stroke="#9CCBEA" stroke-width="4.5"/><circle cx="50" cy="49" r="46.3" fill="none" stroke="#F4FBFF" stroke-width="2.8"/>
<path d="M12 41C15 26 24 16 36 12" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".9"/><circle cx="43.5" cy="10" r="2.2" fill="#fff" opacity=".9"/><path d="M88 60C86 68 82 74 78 78" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<path d="M19 85C36 98 64 98 81 85C86 87 86 92 82 95C78 98 70 99.5 50 99.5S22 98 18 95C14 92 14 87 19 85Z" fill="#C9D3EA"/><path d="M19 85C36 98 64 98 81 85C85 87 85 90 82 92C74 97 62 98 50 98S26 97 18 92C15 90 15 87 19 85Z" fill="#fff"/><path d="M20 92C38 98.5 62 98.5 80 92" fill="none" stroke="#FF9A4D" stroke-width="2.5" stroke-linecap="round"/></symbol>

<symbol id="band-red" viewBox="0 0 100 100"><use href="#gx-knot" fill="#D23B48"/><use href="#gx-ker" fill="url(#gx-red)"/><g fill="#fff"><circle cx="22" cy="86" r="1.9"/><circle cx="32" cy="89.5" r="1.9"/><circle cx="41" cy="94.5" r="1.9"/><circle cx="50" cy="95" r="1.9"/><circle cx="59" cy="94.5" r="1.9"/><circle cx="68" cy="89.5" r="1.9"/><circle cx="92" cy="83.5" r="1.3"/><circle cx="87" cy="94" r="1.3"/></g><circle cx="80.5" cy="85" r="4.3" fill="#F0606A"/><use href="#gx-kd" stroke="#B92F3D" opacity=".5"/></symbol>
<symbol id="band-blue" viewBox="0 0 100 100"><use href="#gx-knot" fill="#3278C8"/><use href="#gx-ker" fill="url(#gx-blue)"/><path d="M20 76L12 94M29 80L22 98M38 84L32 100M47 86L42 102M56 86L52 102M65 84L62 102M74 79L72 98" stroke="#E9F6FF" stroke-width="3" clip-path="url(#gx-kc)"/><circle cx="80.5" cy="85" r="4.3" fill="#62AFF2"/><use href="#gx-kd" stroke="#2461A6" opacity=".5"/></symbol>
<symbol id="band-daisy" viewBox="0 0 100 100"><use href="#gx-knot" fill="#3F9D57"/><use href="#gx-ker" fill="url(#gx-green)"/><use href="#gx-fl" transform="translate(23 86)scale(.48)"/><use href="#gx-fl" transform="translate(36 91.5)scale(.48)"/><use href="#gx-fl" transform="translate(50 95)scale(.52)"/><use href="#gx-fl" transform="translate(64 91.5)scale(.48)"/><circle cx="80.5" cy="85" r="4.3" fill="#7BD07A"/><use href="#gx-kd" stroke="#2F8147" opacity=".5"/></symbol>
<symbol id="band-rainbow" viewBox="0 0 100 100"><use href="#gx-knot" fill="#8C6BE0"/><g clip-path="url(#gx-kc)" fill="none" stroke-width="3"><path d="M10 76H90V100H10Z" fill="#9A7BEA"/><path d="M14 78C27 87 38 91 50 91S73 87 86 78" stroke="#FF6F7D"/><path d="M14 80.5C27 89 38 93 50 93S73 89 86 80.5" stroke="#FFB04A"/><path d="M14 83C27 91 38 95 50 95S73 91 86 83" stroke="#FFE45C"/><path d="M14 85.5C27 93 38 97 50 97S73 93 86 85.5" stroke="#6FD37E"/><path d="M14 88C27 95 38 99 50 99S73 95 86 88" stroke="#5DB8F5"/></g><circle cx="80.5" cy="85" r="4.3" fill="#FF7F8C"/></symbol>

<symbol id="i-map" viewBox="0 0 100 100"><path d="M11 26L28 18V74L11 82ZM42 18L58 26V82L42 74ZM72 26L89 18V74L72 82Z" fill="currentColor" stroke="currentColor" stroke-width="7" stroke-linejoin="round" transform="matrix(.98 0 0 1 1 0)"/></symbol>
<symbol id="i-calendar" viewBox="0 0 100 100"><path fill="currentColor" fill-rule="evenodd" d="M24 16H27V12A6 6 0 0 1 39 12V16H61V12A6 6 0 0 1 73 12V16H76A15 15 0 0 1 91 31V77A15 15 0 0 1 76 92H24A15 15 0 0 1 9 77V31A15 15 0 0 1 24 16ZM20 40V76A5 5 0 0 0 25 81H75A5 5 0 0 0 80 76V40Z"/><g fill="currentColor"><circle cx="35" cy="53" r="6.5"/><circle cx="50" cy="53" r="6.5"/><circle cx="65" cy="53" r="6.5"/><circle cx="35" cy="69" r="6.5"/><circle cx="50" cy="69" r="6.5"/></g></symbol>
<symbol id="i-endless" viewBox="0 0 100 100"><path d="M50 50C42 38 35 31 26 31A19 19 0 0 0 26 69C35 69 42 62 50 50C58 38 65 31 74 31A19 19 0 0 1 74 69C65 69 58 62 50 50Z" fill="none" stroke="currentColor" stroke-width="13" stroke-linejoin="round"/></symbol>
<symbol id="i-dogs" viewBox="0 0 100 100"><path fill="currentColor" d="M27 20C15 15 5 27 4 44C3 58 6 67 13 67C19 67 21 60 22 50C23 40 26 32 30 27ZM73 20C85 15 95 27 96 44C97 58 94 67 87 67C81 67 79 60 78 50C77 40 74 32 70 27Z"/><path fill="currentColor" fill-rule="evenodd" d="M50 13C41 13 35 16 33 21C35 26 28 38 27 50C26 58 25 62 25 69C26 83 37 92 50 92S74 83 75 69C75 62 74 58 73 50C72 38 65 26 67 21C65 16 59 13 50 13ZM39 41A5.5 6.5 0 1 0 39 54A5.5 6.5 0 1 0 39 41ZM61 41A5.5 6.5 0 1 0 61 54A5.5 6.5 0 1 0 61 41ZM50 60C43 60 40 62 40 65C40 69 46 73 50 73S60 69 60 65C60 62 57 60 50 60Z"/></symbol>
<symbol id="i-shop" viewBox="0 0 100 100"><path d="M33 36V26A17 17 0 0 1 67 26V36" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path fill="currentColor" fill-rule="evenodd" d="M23 31H77A8 8 0 0 1 85 38L90 80A12 12 0 0 1 78 93H22A12 12 0 0 1 10 80L15 38A8 8 0 0 1 23 31ZM34 48A5 5 0 0 0 29 53C29 66 38 75 50 75S71 66 71 53A5 5 0 0 0 61 53C61 60 57 65 50 65S39 60 39 53A5 5 0 0 0 34 48Z"/></symbol>
<symbol id="i-undo" viewBox="0 0 100 100"><path d="M36 14L14 36L36 58M17 36H60A23 23 0 0 1 60 82H34" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-gear" viewBox="0 0 100 100"><circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" stroke-width="17"/><path d="M50 21V13M50 79V87M21 50H13M79 50H87M29.5 29.5L24 24M70.5 70.5L76 76M29.5 70.5L24 76M70.5 29.5L76 24" stroke="currentColor" stroke-width="15" stroke-linecap="round"/></symbol>
<symbol id="i-lock" viewBox="0 0 100 100"><path d="M31 46V32A19 19 0 0 1 69 32V46" fill="none" stroke="currentColor" stroke-width="12"/><path fill="currentColor" fill-rule="evenodd" d="M27 42H73A12 12 0 0 1 85 54V81A12 12 0 0 1 73 93H27A12 12 0 0 1 15 81V54A12 12 0 0 1 27 42ZM50 54A8 8 0 0 0 45 68V76A5 5 0 0 0 55 76V68A8 8 0 0 0 50 54Z"/></symbol>
<symbol id="i-check" viewBox="0 0 100 100"><path d="M17 53L40 75L83 28" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></symbol>

<symbol id="star" viewBox="0 0 100 100"><path d="M50 13L61.5 37L88 40.5L68.5 59L73.5 85L50 72.5L26.5 85L31.5 59L12 40.5L38.5 37Z" fill="#EB9B22" stroke="#EB9B22" stroke-width="15" stroke-linejoin="round" transform="translate(0 3)"/><path d="M50 13L61.5 37L88 40.5L68.5 59L73.5 85L50 72.5L26.5 85L31.5 59L12 40.5L38.5 37Z" fill="#FFD24F" stroke="#FFD24F" stroke-width="13" stroke-linejoin="round"/><path d="M20 42L38 39.5L45 25" fill="none" stroke="#FFF8D2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="flame" viewBox="0 0 100 100"><path d="M52 4C56 20 84 34 84 62C84 83 69 96 50 96S16 83 16 62C16 48 23 38 31 30C33 38 36 41 40 42C38 27 42 12 52 4Z" fill="url(#gx-fire)"/><path d="M52 42C56 52 70 57 70 73C70 85 61 92 50 92S30 85 30 73C30 65 34 60 39 55C41 60 43 61 46 61C45 54 47 47 52 42Z" fill="#FFD34D"/><path d="M51 66C53 71 60 74 60 81C60 88 56 91 50 91S40 88 40 81C40 74 48 72 51 66Z" fill="#FFF6CF"/><path d="M26 52C24 56 23 60 23 64" fill="none" stroke="#FFB59B" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="tree" viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="25" ry="5" fill="#2F6B3C" opacity=".2"/><path d="M43 58H57L59 91C59 96 41 96 41 91Z" fill="#B57A45"/><path d="M50 74L61 63" stroke="#B57A45" stroke-width="5" stroke-linecap="round"/><path d="M50 4C36 3 29 12 30 20C18 20 11 30 14 41C7 50 14 64 27 63C32 71 44 72 50 67C56 72 68 71 73 63C86 64 93 50 86 41C89 30 82 20 70 20C71 12 64 3 50 4Z" fill="url(#gx-green)"/><g fill="none" stroke="#C4F2AE" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M37 17C39 12 43 10 48 10M21 35C22 30 25 28 29 27"/></g><path d="M58 32C62 35 66 35 70 32M38 49C42 52 46 52 50 49" fill="none" stroke="#3E9A56" stroke-width="3" stroke-linecap="round" opacity=".6"/></symbol>
<symbol id="bush" viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="43" ry="6" fill="#2F6B3C" opacity=".2"/><path d="M17 87C3 87 1 68 14 64C13 50 27 43 36 48C41 34 62 34 67 48C78 43 89 52 87 65C99 69 97 87 83 87Z" fill="url(#gx-green)"/><path d="M21 62C22 57 26 55 30 55M43 48C46 44 50 43 54 43" fill="none" stroke="#C4F2AE" stroke-width="4" stroke-linecap="round" opacity=".8"/><g fill="#FF8DA6"><circle cx="33" cy="71" r="4"/><circle cx="54" cy="61" r="4"/><circle cx="73" cy="73" r="4"/></g></symbol>
<symbol id="daisy" viewBox="0 0 100 100"><path d="M50 50C52 68 51 82 50 96" fill="none" stroke="#55B064" stroke-width="6" stroke-linecap="round"/><path d="M51 82C54 70 67 65 77 68C75 80 63 87 51 82ZM50 89C46 78 34 74 25 77C27 88 39 93 50 89Z" fill="#6CC070"/><g fill="#E2DCF2" transform="translate(0 2)"><use href="#gx-dp"/></g><g fill="#fff"><g id="gx-dp"><g id="gx-d4"><ellipse cx="50" cy="17" rx="8.5" ry="13"/><ellipse cx="50" cy="57" rx="8.5" ry="13"/><ellipse cx="30" cy="37" rx="13" ry="8.5"/><ellipse cx="70" cy="37" rx="13" ry="8.5"/></g><use href="#gx-d4" transform="rotate(45 50 37)"/></g></g><circle cx="50" cy="37" r="12" fill="#F5AE2B"/><circle cx="50" cy="36" r="11" fill="#FFD04A"/><circle cx="46" cy="32" r="3" fill="#FFF0AE"/></symbol>
<symbol id="doghouse" viewBox="0 0 100 100"><ellipse cx="50" cy="93" rx="44" ry="5" fill="#2F6B3C" opacity=".2"/><path d="M17 42L50 16L83 42V88Q83 93 78 93H22Q17 93 17 88Z" fill="url(#gx-wood)"/><path d="M18 57H82M18 72H82" stroke="#BE7F3F" stroke-width="2" opacity=".55"/><path d="M31 93V69C31 45 69 45 69 69V93Z" fill="#FFE8C2"/><path d="M36 93V70C36 51 64 51 64 70V93Z" fill="#6B4030"/><path d="M36 93C40 84 60 84 64 93Z" fill="#FF9DAB"/><path d="M10 48L50 15L90 48" fill="none" stroke="#C93A47" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 2)"/><path d="M10 47L50 14L90 47" fill="none" stroke="#F4626A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 43L47 14" stroke="#FFA9A6" stroke-width="3" stroke-linecap="round"/><g transform="translate(37.5 27)scale(.25)"><use href="#bone" width="100" height="100"/></g></symbol>
<symbol id="acc-bow" viewBox="0 0 100 100"><g transform="rotate(12 68 18)"><path d="M66 18C54 4 46 6 46 18S54 32 66 19Z" fill="#F4708F"/><path d="M70 18C82 4 90 6 90 18S82 32 70 19Z" fill="#F4708F"/><path d="M66 18C58 14 53 13 49 15M66 19C59 21 54 23 50 23M70 18C78 14 83 13 87 15M70 19C77 21 82 23 86 23" fill="none" stroke="#D24B70" stroke-width="1.8" stroke-linecap="round"/><path d="M49 10C52 8 56 9 59 12M77 12C80 9 84 8 87 10" fill="none" stroke="#FFB3C6" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="68" cy="18.500" rx="5.500" ry="6.500" fill="#E0547A"/><ellipse cx="66.500" cy="16" rx="1.800" ry="2.200" fill="#FFB3C6"/></g></symbol>
</svg>`;
