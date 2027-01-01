# RFTools Utility 7.0.12

I compared the 59 source and exported sprites at both sizes, the six ten-frame sequences and the 28
distinct block model projections. The inputs included the pinned JAR, McJtyLib 9.0.22, the shared Base
housing and the BDcraft lamp, iron, glass, observer, comparator and redstone references. The 28 states
and 65 model files include four rotations of individual logic tops. The digital overlay uses separate
Java quads. DigitRenderer and RenderHelper explain the rotated source artwork. I kept that orientation
and checked all seven segments for each of the 16 input values against the original slot positions.

TankBakedModel puts a tinted fluid sample at U 0.25 to 0.56 and V 0.19 to 0.495. I cleared that region
and checked it on all nine levels. The blue gauge lights from the bottom. The logic devices and their
input markers turn together. I changed the first clock face because its hands looked like a letter Y
and moved the lightning flashes away from the booster ring. I checked those revisions in projection.

The environmental controller has a translucent window for the billboard, and the fullbright teleporter
uses the sides of a four-block-high box. I kept the three beam colours and compared the joining edges,
pulse and frame order. ScreenRenderer draws a separate live layer. The flat red and blue glow maps
remain solid beam colours per MatterBeamerRenderer. Yellow has no confirmed live use.

Run rfmeters.py with the pinned JAR directory, out and rftoolsutility. The two production ZIPs passed,
including all animation metadata. All 80 other entries matched the previous release at each size. These
were offline tests. The projections omit live module text, transparent blending, moving particles and
fluid overlays. I did not test Minecraft, the shader or the runtime transforms for every facing.
