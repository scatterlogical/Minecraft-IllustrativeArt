# Let It Walk 1.0.0

Compared the copper, spruce ends and bark, iron, glass and redstone references. Read ModelParts,
LegFootRenderer, SpikeModel, JetEngineModel, ConnectorBlock, KlaxiumCasingModel and the model cuts.
Used the shared Create address map, 47 occupied slots. Checked a joined wall with an inside corner.
Checked all 23 sheets at both sizes. First projections caught loose timber curls on adjacent metal,
a missing red centre on the small plug and disconnected spiral quarters. Clipped each wood region,
resized the plug drawing within its four-pixel source span, restored the red joint base and reversed
the two opposing claw quadrants, allowing for gutters on the smaller assembly.

walk.cjs checks 128 connector selections. Stock bottom_on samples a region identical to bottom.
Lit the four recessed underside pins independently of the side strip. Compared visible north,
east and down states with stock, plus the vessel, lever, plunger pair, desk run, core, pilot,
joint and foot assemblies, including both jet limits. All three claw tops now read as continuous
end grain. The flat quadrant breaks are intentional. All masks matched and no solid samples lost
in 89 models across 19 states. ZIP changes confined to block PNGs. Offline rest poses and selected
movements only. No in-game physics, renderer lighting or full spike animation.

be89dc4a32d46048355ae5069960f864d150125e2523607bb3c4abe0da8fad3f  out/let_it_walk/dist/Illustrated-let_it_walk-128x.zip
1dd9a21b0bb7addde6537727907ae4b17cbc614cd6229eabc617278762ab03da  out/let_it_walk/dist/Illustrated-let_it_walk-64x.zip
