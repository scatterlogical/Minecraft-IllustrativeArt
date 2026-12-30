# Reconnect the item models substituted by the Scatternauts max remap pack.
for gear in ('bracelet', 'coating', 'elytra', 'knife', 'lining', 'necklace', 'ring', 'saw', 'shears', 'spear',
             'trident'):
    for pattern in ('blueprint', 'template'):
        item(gear + '_' + pattern, pattern, 'blueprint_' + gear)

for gear in ('boots', 'bracelet', 'chestplate', 'elytra', 'fishing_rod', 'helmet', 'leggings', 'necklace',
             'prospector_hammer', 'ring', 'saw', 'shears', 'slingshot', 'trident'):
    part = assembly[gear] if gear != 'leggings' else 'legging_plates'
    item(part, gear + '/main_generic_hc', gear + '/_highlight', 'part_marker')

item('setting', 'part/setting', 'part_marker')
item('coating', 'part/coating_material', 'part/coating_jar', 'part_marker')
item('tip', 'part/tip', 'part/tip_shine', 'part_marker')
item('blueprint_book', 'blueprint_book_cover', 'blueprint_book_pages', 'blueprint_book_deco')
for name in ('azure_repair_kit', 'crimson_repair_kit', 'crude_repair_kit', 'sturdy_repair_kit',
             'very_crude_repair_kit', 'crushed_shulker_shell', 'golden_nether_banana'):
    item(name, name)
for name in ('custom_gem', 'custom_ingot', 'crude_alloy', 'alloy_ingot', 'hybrid_gem', 'sheet_metal', 'super_alloy'):
    base = {'custom_gem': 'hybrid_gem', 'custom_ingot': 'alloy_ingot'}.get(name, name)
    item(name, base, base + '_highlight')
