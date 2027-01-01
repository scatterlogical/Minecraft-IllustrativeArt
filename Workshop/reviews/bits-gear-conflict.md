# Bits 'n' Bobs gigantic cogwheel

The model is unchanged. I found a conflict between two admitted partners that a change to the
giant's tooth count alone could not address.

The giant's three blockstate variants and its item all select gigantic_cogwheel/cogwheel.
GiganticCogwheelBlock requests entity rendering. GiganticCogwheelRenderer loads the same partial
and GiganticCogwheelVisual calls the same generator. They swap the two wood sprites. The model
uses slightly_less_gigantic_cogwheel.obj, whose 32 teeth have 11.25 degree spacing. Its metal
texture cannot change those teeth.

I checked GiganticCogwheelBlockEntity, the KineticBlockEntity and FlangedCogwheelRotation mixins,
Create's RotationPropagator and both rendering paths. The connection requires matching axes,
three blocks along one of four directions in the shaft plane and a non-large ICogWheel.
Custom propagation returns -5 or -0.2 before the standard pair logic. Neither large gears nor
other gigantic gears qualify. A feature tag changing chain placement does not change this rule.
The flanged pair exclusion needs two flanged gears. The giant is not one.

Create 6.0.10 and BnB's replacement material models agree for both shafted and shaftless gears.
I measured eight teeth at radius 9 and sixteen at radius 15, in sixteenths of a block. Their
pitch is 45 and 22.5 degrees. Small and giant renderer offsets are 22.5 on even parity and zero
on odd parity. A standard large cog uses 11.25 on odd parity. I checked phase through full turns
at -1 for adjacent small pairs, -2 for diagonal large to small pairs and -5 for the hypothetical
40 to 8 correction. All three pitch calculations meet at opposite phases.

The problem is the actual geometry. I sliced the OBJ and the partner models at the shaft midpoint
and measured the facing radii every 0.05 degrees for one giant revolution. I used each of the four
directions and both parities. Changing the common shaft axis permutes this plane.

- The giant's 32 tip centres reach 39.943 to 39.960. Against the ordinary eight-tooth cog the
  facing radii exceed the 48-unit spacing in 1,358 of 7,200 samples per case, by up to 1.099.
- Both small flanged variants qualify. Their central bars form an almost continuous octagon.
  The radius goes from 7 on a cardinal to 7.577 at 22.5 degrees. The stock pair misses contact
  on the centreline by at least 0.462. At the intended 40-tooth tip phase the ordinary partner
  offers a valley at radius 6.494. The flanged one instead presents a corner at 7.577.
  Extending the giant far enough to engage that profile would put a tip into the corner.

The test samples the centreline only. The admission rule also permits kinetic
machines and add-ons implementing ICogWheel. I did not verify every such model in the client.
The two contradictory registered partners suffice to withhold a shared geometry override.
No blockstate, item model, OBJ or gameplay change is included.

Run `python Workshop/reviews/check_bits_cogs.py ASSETS` with the extracted Create and BnB assets,
NumPy and Pillow. The model measurements come from the assets. The ratios and parity rules are
the inspected code's constants.
