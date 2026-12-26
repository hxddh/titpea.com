//! World Machine's harbour without its window, for the site's Home page:
//! `keyart FOLDER`, drawn by the game's own code. Copied to `worlds/harbour-art/examples/`
//! of its checkout and run there by world-machine.sh.
use harbour::cast::{spot, thing_named, HIGH, WIDE};
use harbour::play::{Photo, Stage, Timeline};
use harbour_art::{photograph, Season};

fn main() {
    let folder = std::env::args().nth(1).expect("a folder to paint into");
    let placed: Vec<_> = [
        ("telescope", "roof"),
        ("piano", "pub"),
        ("lantern", "pub"),
        ("bench", "bakery"),
        ("tent", "beach"),
        ("bench", "tree"),
        ("seesaw", "pier"),
    ]
    .iter()
    .map(|(thing, at)| (thing_named(thing).unwrap(), spot(at).unwrap()))
    .collect();
    let still = Timeline::still(Stage::morning(&placed, &[]));
    // Wider than the game's own frame: more shore on either side.
    let all = Photo {
        at: 0.0,
        x: WIDE / 2.0,
        y: HIGH / 2.0 - 30.0,
        width: 1800.0,
    };
    photograph(Season::Autumn, &still.at(0.0), &all, 2880, 1620)
        .save_png(format!("{folder}/keyart.png"))
        .unwrap();
}
