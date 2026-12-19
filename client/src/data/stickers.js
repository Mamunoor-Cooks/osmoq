// File names in public/art, grouped for the sticker picker.
const groups = {
  Learning: 'books open_book pencil backpack graduation_cap light_bulb brain puzzle_piece globe abacus telescope microscope test_tube magnet robot school',
  Animals: 'dog_face cat_face lion panda monkey_face elephant owl penguin dolphin tropical_fish octopus butterfly t_rex unicorn',
  Nature: 'sunflower deciduous_tree cactus rainbow sun_with_face cloud snowflake fire volcano ringed_planet glowing_star star',
  Travel: 'rocket airplane automobile bus bicycle helicopter sailboat flying_saucer classical_building cityscape castle',
  Fun: 'trophy sports_medal crown party_popper balloon wrapped_gift birthday_cake pizza red_apple banana soccer_ball basketball guitar drum game_die video_game artist_palette gem_stone red_heart thinking_face smiling_face_with_sunglasses star_struck superhero',
};
export const STICKERS = Object.entries(groups).flatMap(([group, names]) => names.split(' ').map((name) => ({ name, group, label: name.replaceAll('_', ' ') })));
export const STICKER_GROUPS = Object.keys(groups);
