# Illustrative texture specification

Draw the character in flat, angular shapes. The eye should find a face at a distance and
discover material details up close. Keep the art editable as SVG. Resolution is an export
choice, but the smallest intended render determines which details matter.

## Design a character

1. Pick one job, one recognisable accessory and one asymmetry. For the Aethernaut these
   are flight engineer, forehead goggles and a mechanical left arm. Sketch the back too.
   In third person the winged compass gets more screen time than the goggles.
2. Block in three large value groups. Test the face, jacket and boots before adding trim.
   Place the strongest warm/cool contrast at the face. Repeat one accent on two smaller
   objects. The teal lenses reappear in the watch and gauntlet.
3. Start each material with a midtone plane. Cut a large irregular shadow into one edge
   and a small light plane into the opposite edge. Offset the points. Avoid repeated
   parallel stripes, soft gradients, uniform bevels and random speckle.
4. Ink the edges where objects overlap. Leave internal changes of plane unoutlined.
   Use a dark local colour on seams. Save near-black for the deepest gaps and the eyes.
5. Check the silhouette at about 100 pixels tall. If the character loses their identity,
   enlarge the accessory or simplify its background before adding detail.

## Material recipes

| Material | Palette from shadow to light | Construction |
| --- | --- | --- |
| Oxblood leather | #58232B / #7F3030 / #B54934 | Long wedges pointing from tension points toward a crease. Keep a broad quiet plane. |
| Brass | #874329 / #DF923C / #FFDC79 | Polygonal rim, bright upper arc, narrow counter-reflection and dark inset. |
| Glass | #173346 / #12626A / #159797 / #69EDE0 | Dark upper interior, luminous lower crescent and a sharp ivory reflection. |
| Steel | #221922 / #364251 / #62717B / #B2C0B8 | Offset rectangular plates, deep separations and a thin top edge. |
| Pale cloth | #80729F / #D4D6F7 / #FFFDFF | Cool shadow wedges under hems. Preserve clean white space around gold details. |
| Iridescence | #CA97E5 / #ACDCFF / #FFF3FC | Taper adjacent violet, blue and pearl slivers. Let skin show between marks. |

Use these as starting colours. Rumi uses pale cloth and iridescence where the engineer
uses leather and patina. Keep the same angular treatment across both characters.
For a block or item, apply the same recipe to each visible plane. Establish continuous
edges on adjacent faces before drawing small highlights. For a repeating tile, wrap any
shape crossing a boundary to the opposite edge and inspect a three-by-three repeat.

### Organic block motifs

- Favour irregular, asymmetric shapes over perfectly straight lines and uniform spacing.
  Occasional uneven pentagons and jagged spirals give the pattern character; vary their
  scale, angle and outline rather than repeating a rigid geometric stamp.
- In planks, let chips and indentations continue the dark shading along the lower edge.
  They should read as lost material or changes of plane, not detached random speckles.
- For stone, use loose shadows to imply a shape. Add selected highlights to complete
  the implied form without tracing a full embossed rim around every mark.
- For bark, use irregular material fissures and broad forms rather than evenly spaced
  strands. For log-end spirals, keep the irregular shape and separate the drop shadow
  visibly from the mark instead of outlining it tightly.

## Faces and speech

At the 128-unit design scale the head front is 16 by 16. Reserve the upper third for
hair or headwear. Shape the upper eyelid first, then the whites, iris, pupil and one
hard catchlight. Separate the brows from the eyelids to control the expression.
Offset one corner of the smile. Leave space below for the jaw or beard.

Use one shared drawing with a mouth variant. For speech, hold the corners nearly
stationary, lower the jaw line inside the face, and add a dark opening, a narrow
upper tooth plane and a small tongue facet. Keep the surrounding pixels identical.
Compare exported RGBA values outside the mouth. Flickering goggles, eyes or shadows
mean something else moved. Keep both expressions readable without the outer layer.

## Skin layout

Use a square SVG with viewBox="0 0 128 128". At 512px, one design unit is four pixels.
Use a quarter unit for a one-pixel glint and at least half a unit for important seams.
At 128px or below, inspect thin marks again. A 64px edition may need a separate pass.

| Part | Base origin | Outer origin | Width x height x depth |
| --- | --- | --- | --- |
| Head | 0,0 | 64,0 | 16 x 16 x 16 |
| Torso | 32,32 | 32,64 | 16 x 24 x 8 |
| Right arm | 80,32 | 80,64 | 8 x 24 x 8 |
| Left arm | 64,96 | 96,96 | 8 x 24 x 8 |
| Right leg | 0,32 | 0,64 | 8 x 24 x 8 |
| Left leg | 32,96 | 0,96 | 8 x 24 x 8 |

Left and right belong to the wearer. For Slim use width 6 for both arms, including
the overlays. Keep the origins fixed. Let w be width and d be depth. The side strip
starts d units down, with right, front, left and back starting at horizontal offsets
0, d, d+w and 2d+w. The top and bottom start at offsets d and d+w on the first row.
Clip each face. Fill every base face including the soles. Keep unused areas transparent.
Put projecting details such as goggles, braids and pouches on the outer layer.
Leave padding at joints. A strap drawn across separate moving parts will break in motion.

## Review and handoff

- Render the same angle at 128, 256 and 512 before choosing the delivery size.
  Check the front, both profiles, back, seams and the top of the head.
- Rotate with layers on and off. The renderer uses an elevated orthographic camera
  and sorts faces by centre depth. Inspect the soles in the atlas. Check overlapping
  layers and arm movement in game where depth testing and lighting differ.
- Ship transparent square PNGs for Normal and Talking. Record Classic or Slim.
  Keep the SVGs alongside them. DynamicSkins limits each PNG to 2 MB.
- In multiplayer, confirm that a second client sees both expressions and that silence
  restores Normal. Check outer layers, armour and the low-resolution client profile.
