#!/usr/bin/env python3
"""Make the Tragaki variant of Aura domu: heating cards shown on the Climate tab.
Usage: python3 tools/patch_aura.py path/to/aura-domu.js www/aura-tragaki/aura-domu-tragaki.js
Original card: https://github.com/krystianokris/aura-domu (MIT licence, (c) krystianokris)."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()

def sub(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f'patch failed ({n}x): {old[:70]}')
    s = s.replace(old, new)

# 1) heating body lives inside the Climate section
sub('<div id="climate-body"></div></section>',
    '<div id="climate-body"></div><div id="heating-body" class="merged-heating"></div></section>')
sub('<p class="intro" id="heating-intro"></p><div id="heating-body"></div></section>',
    '<p class="intro" id="heating-intro"></p></section>')
# 2) Climate renders heating too; the Heating tab just goes to Climate
sub("if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }",
    "if (page === 'heating') { this.navigate('climate'); }")
sub("if (page === 'climate') this.renderClimate(named);",
    "if (page === 'climate') { this.renderClimate(named); if (this.heatCfg()) this.renderHeating(); }")
# 3) own element name, so it never clashes with the Marketplace copy
sub("if (!customElements.get('aura-domu')) {", "if (!customElements.get('aura-domu-tragaki')) {")
sub("customElements.define('aura-domu',AuraDomu);", "customElements.define('aura-domu-tragaki',AuraDomu);")
sub("window.customCards.push({type:'aura-domu',name:'Aura domu',", "window.customCards.push({type:'aura-domu-tragaki',name:'Aura domu (Tragaki)',")
# 4) spacing between the climate blocks and the heating block
sub("@keyframes orbit{to{transform:rotate(360deg)}}", "@keyframes orbit{to{transform:rotate(360deg)}}\n.merged-heating{display:block;margin-top:34px}")
s = "/* Aura domu – Tragaki variant (heating on the Climate tab). Original: github.com/krystianokris/aura-domu (MIT). */\n" + s
open(dst, 'w', encoding='utf-8').write(s)
print('ok', dst)
