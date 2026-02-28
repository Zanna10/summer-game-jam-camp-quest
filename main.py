@namespace
class SpriteKind:
    White = SpriteKind.create()
    NPC = SpriteKind.create()
    Feather = SpriteKind.create()
    Fire = SpriteKind.create()
    SpiderWeb = SpriteKind.create()
    mudPatch = SpriteKind.create()
    Hole1 = SpriteKind.create()
    NPC2 = SpriteKind.create()

def on_on_overlap(sprite, otherSprite):
    global talkedToOwlOnce, Feather2, Spiderweb, Fire1, Mud_patch, Hole, Owl2
    if hasFeather == False and talkedToOwlOnce == 0:
        otherSprite.say_text("Hoo.. I am the keeper of the first totem.", 5000, True)
        pause(5000)
        otherSprite.say_text("But I've lost something precious... my magical feather",
            5000,
            True)
        pause(5000)
        otherSprite.say_text("Bring it back to me, and I shall give you the forest totem.",
            5000,
            True)
        pause(5000)
        otherSprite.say_text("Make sure to avoid the webs, fire, mud, and holes.",
            5000,
            True)
        pause(5000)
        talkedToOwlOnce = 1
        tiles.place_on_tile(sprite, tiles.get_tile_location(25, 14))
        Feather2 = sprites.create(img("""
                .........................
                .................fff.....
                ...............ffee4f....
                .............ffee44ef....
                ............f4e44eeef....
                ...........f44eeeeef.....
                .........ffd4e44eeef.....
                ........fddde4444ff......
                .......fdddedd44f........
                .....fffddeddddf.........
                ....feffdeddddf..........
                ...fefefedddff...........
                ...fefeeffff.............
                ...efefee................
                ..ef.f.fff...............
                ..f......................
                """),
            SpriteKind.Feather)
        tiles.place_on_random_tile(Feather2, sprites.castle.rock1)
        Spiderweb = sprites.create(img("""
                f 1 1 1 f 1 1 1 f 1 1 f f f 1 f
                1 f 1 f 1 1 1 1 f 1 1 1 1 1 f 1
                1 1 f 1 1 1 f 1 1 1 1 1 1 f 1 1
                1 f 1 f 1 f 1 1 f 1 f 1 f 1 1 1
                f 1 1 1 f 1 1 1 1 1 1 f 1 1 1 1
                f 1 1 1 1 f 1 1 f 1 f 1 f 1 1 1
                1 f 1 f 1 1 f f 1 f 1 1 1 f 1 1
                1 1 f 1 1 1 1 f f 1 f 1 1 1 1 f
                1 f 1 f f f 1 f f 1 1 f f 1 f 1
                f 1 1 1 1 1 f 1 1 f 1 1 1 1 1 f
                1 1 f 1 1 f 1 f 1 1 f 1 1 1 f 1
                1 1 1 1 f 1 1 f f 1 1 f 1 f 1 1
                1 1 1 f 1 1 1 f 1 1 f 1 f 1 1 1
                1 1 f 1 1 f 1 1 1 f 1 1 1 f 1 1
                1 f 1 1 1 1 1 f 1 1 1 1 1 1 f 1
                f 1 1 1 1 1 1 f 1 1 1 1 1 1 1 f
                """),
            SpriteKind.SpiderWeb)
        tiles.place_on_random_tile(Spiderweb, assets.tile("""
            myTile16
            """))
        Fire1 = sprites.create(img("""
                . . . . . 2 . . . 2 . . . . . .
                . . . . 2 . . . 2 2 2 . . . . .
                . . e 2 . 2 . 2 2 4 2 2 e . . .
                . . 2 4 2 . . 2 4 5 5 4 2 e . .
                . e 2 5 2 . e 4 5 5 5 2 4 2 e .
                e 2 4 5 4 2 4 5 5 5 5 5 2 4 2 .
                2 2 5 5 5 4 5 5 5 5 5 5 4 4 4 .
                e 2 2 5 4 5 5 5 5 5 5 4 4 4 4 .
                e 4 4 5 5 5 5 5 5 5 5 4 4 4 e .
                . e 4 5 4 5 5 5 5 5 4 4 4 e . .
                . . e 4 5 4 5 5 5 4 4 4 e . . .
                . . e 4 4 4 5 5 4 4 4 e . . . .
                . . . e 4 4 4 4 4 4 e . . . . .
                . . . . e e e e e e . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                """),
            SpriteKind.Fire)
        tiles.place_on_random_tile(Fire1, assets.tile("""
            myTile15
            """))
        Mud_patch = sprites.create(img("""
                e e e e e e f e e e e e e e e e
                e f f e 4 e f e e e e e f e e e
                e e f e f f f e e 4 e e e e f f
                e e e e e e e e e e f 4 e e f e
                e e e e e e e 4 e e e e 4 e e e
                e e 4 e 4 e e e e 4 e e e e e e
                e e e e e e e e e e e f e e e e
                e e f e e f f e e e e e e e e e
                e e e e e e e e 4 e e e e f f e
                e e 4 e e e e e 4 4 e e e f f e
                e f e 4 4 e f e e 4 4 4 e f f e
                e f f e e e e e e e f 4 e e f e
                e e f e e e e e e e e e e f f e
                e e e e e e 4 f e e e e e e e e
                e e e e e e e f f e 4 e e e e e
                e e e e e e e e e e e e e e e e
                """),
            SpriteKind.mudPatch)
        tiles.place_on_random_tile(Mud_patch, assets.tile("""
            myTile18
            """))
        Hole = sprites.create(img("""
                . . . . . . . . . . . . . . . .
                . . . . . b b b b . . . . . . .
                . . . b b c c c c b b . . . . .
                . b b c c f f f f c c b b . . .
                . b c f f f f f f f f c b . . .
                . b c f f f f f f f f c b . . .
                . b f f f f f f f f f f b . . .
                . b f f f f f f f f f f b . . .
                . . b f f f f f f f f b . . . .
                . . b f f f f f f f f b . . . .
                . . . b b f f f f b b . . . . .
                . . . . . b b b b . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                """),
            SpriteKind.Hole1)
        tiles.place_on_random_tile(Hole, assets.tile("""
            myTile17
            """))
        sprites.destroy(otherSprite)
        Owl2 = sprites.create(img("""
                ...fffffffffffffff.......
                ...feeeeffffffeeef.......
                ...feeeeeffffeeeef.......
                ...ffeeeeefeeeeeff.......
                ...ffeeeeeeeeeeeff.......
                ...fee111fef111e.f.......
                .....e1f1fef1f1e.........
                .....e111fef111e.........
                .....eeff555feee.........
                .......eef5fee...........
                ...ffffeeefe4fffff.......
                ...feeeeeee444eeeff......
                .ffeee44e444e4feeeff.....
                .feeeef444e444ffeeef.....
                .feeef4e4444ee4ffeeff....
                .eeeefee4ee4444feeeef....
                .eeeeff44444444feeeef....
                .eeeeef44444444feeeef....
                .eeeeef4e44ee44feeeef....
                .feeeef44444444feeeef....
                ..fffeeee444eeeefffff....
                ....ffffeeeefffff........
                .....555fef55............
                ...5555.....555..........
                .........................
                """),
            SpriteKind.NPC2)
        tiles.place_on_random_tile(Owl2, assets.tile("""
            myTile6
            """))
sprites.on_overlap(SpriteKind.player, SpriteKind.NPC, on_on_overlap)

def on_overlap_tile(sprite2, location):
    scene.camera_shake(4, 500)
    tiles.place_on_tile(playerSprite, tiles.get_tile_location(25, 14))
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile15
        """),
    on_overlap_tile)

def on_on_overlap2(sprite3, otherSprite2):
    global hasFeather, talkedToOwlOnce, inventoryTotems
    if hasFeather == True and talkedToOwlOnce == 1 and inventoryTotems == 0:
        otherSprite2.say_text("You found it! My feather!", 2000, True)
        otherSprite2.say_text("As I promised, here is the forest totem...", 2000, True)
        hasFeather = False
        talkedToOwlOnce = 2
        inventoryTotems = 1
    else:
        otherSprite2.say_text("Hoo... My feather is still missing...", 2000, True)
sprites.on_overlap(SpriteKind.player, SpriteKind.NPC2, on_on_overlap2)

def on_overlap_tile2(sprite4, location2):
    playerSprite.say_text("Eeeeew!", 1000, True)
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile18
        """),
    on_overlap_tile2)

def on_overlap_tile3(sprite5, location3):
    scene.camera_shake(4, 500)
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile16
        """),
    on_overlap_tile3)

def on_overlap_tile4(sprite6, location4):
    game.game_over(False)
    game.reset()
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        myTile17
        """),
    on_overlap_tile4)

def on_on_overlap3(sprite7, otherSprite3):
    global hasFeather
    hasFeather = True
    game.show_long_text("Feather obtained!", DialogLayout.TOP)
    game.show_long_text("You found it! Talk to the owl! She will be so happy!",
        DialogLayout.FULL)
    tiles.place_on_tile(sprite7, tiles.get_tile_location(4, 1))
sprites.on_overlap(SpriteKind.player, SpriteKind.Feather, on_on_overlap3)

Owl2: Sprite = None
Hole: Sprite = None
Mud_patch: Sprite = None
Fire1: Sprite = None
Spiderweb: Sprite = None
Feather2: Sprite = None
talkedToOwlOnce = 0
inventoryTotems = 0
hasFeather = False
playerSprite: Sprite = None
scene.set_background_color(1)
White2 = sprites.create(img("""
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
        """),
    SpriteKind.White)
White2.say_text("Loading")
pause(2000)
White2.say_text("Loading.")
pause(2000)
White2.say_text("Loading..")
pause(2000)
White2.say_text("Loading...")
pause(2000)
sprites.destroy_all_sprites_of_kind(SpriteKind.White)
music.play(music.string_playable("C D# F A G F D C ", 100),
    music.PlaybackMode.LOOPING_IN_BACKGROUND)
game.set_dialog_frame(img("""
    8888.....88....888....888...8888.
    867788..8768..86768..8678.887768.
    8767768.877788676768877788677678.
    87767768676778776778776786776778.
    .877876667767877677876778678778..
    .867786686766867676866766687768..
    ..8666868867688686886768686668...
    .88866688888888888888888866688...
    8777768866666666666666668886688..
    86767768666666666666666688677778.
    .8776678666666666666666686776768.
    ..87766866666666666666668766778..
    ..8888886666666666666666866778...
    .86776886666666666666666888888...
    8677776866666666666666668867768..
    87666688666666666666666686777768.
    86777768666666666666666688666678.
    .8677688666666666666666686777768.
    ..88888866666666666666668867768..
    ..8776686666666666666666888888...
    .87766786666666666666666866778...
    8676776866666666666666668766778..
    87777688666666666666666686776768.
    .8866888666666666666666688677778.
    ..88666888888888888888888666888..
    ..8666868676886868867688686668...
    .867786667668676768667686687768..
    .877876877678776778767766678778..
    87767768767787767787767686776778.
    876776887778867676887778.8677678.
    867788.8768..86768..8678..887768.
    8888...888....888....88.....8888.
    .................................
    """))
game.show_long_text("   Welcome to Camp Quest!  ", DialogLayout.FULL)
game.show_long_text("Every hundred years, the forest totems fall silent...",
    DialogLayout.FULL)
game.show_long_text("This summer, a brave camper has been chosen to awaken them.",
    DialogLayout.FULL)
game.show_long_text("Your mission: Find the 4 ancient totems scattered across the land.",
    DialogLayout.FULL)
game.show_long_text("Solve puzzles, help forest spirits, and restore the balance.",
    DialogLayout.FULL)
game.show_long_text("The forest is waiting...", DialogLayout.FULL)
game.show_long_text("Press the up, down, left, and right buttons to move.",
    DialogLayout.FULL)
music.stop_all_sounds()
tiles.set_current_tilemap(tilemap("""
    level2
    """))
scene.set_background_color(7)
game.show_long_text("Level 1: The Forest Edge", DialogLayout.TOP)
playerSprite = sprites.create(img("""
        . . . . . f f f f . . . . . . .
        . . . . f f 4 4 f f . . . . . .
        . . . . f 4 4 4 4 f . . . . . .
        . . . . f 4 f 4 f 4 f . . 2 . .
        . . . . 4 4 4 4 4 4 . . 2 2 . .
        . . . . 4 4 1 1 4 4 . 4 5 2 . .
        . . . . . 4 4 4 4 . . 2 5 5 2 .
        . . . 6 6 6 6 6 6 . . 4 2 4 2 .
        . . 6 6 6 6 6 6 6 6 . . e . . .
        . . 6 6 6 6 6 6 6 6 6 6 e 4 . .
        . . 6 . 6 6 6 6 6 . . e e . . .
        . . 4 . 6 6 6 6 6 . . e . . . .
        . . . . 8 8 . 8 8 . . e . . . .
        . . . . 8 8 . 8 8 . . . . . . .
        . . . 8 8 . . 8 8 . . . . . . .
        . . . f f . . 8 8 f . . . . . .
        """),
    SpriteKind.player)
controller.move_sprite(playerSprite)
scene.camera_follow_sprite(playerSprite)
Owl = sprites.create(img("""
        .......fffffffff.........
        ......feefffffeef........
        .....feeeeefeeeeef.......
        .....feeeeeeeeeeef.......
        ......fe111e111ef........
        ......fe1f1e1f1ef........
        ......fe111e111ef........
        ......feff555ffef........
        .....ffffef5feee.........
        ....ffeeeeefeeffff.......
        ....ffeee4444ee4ef.......
        ...fffe44ee44e44eff......
        ...fef44444ee444fef......
        ..feef44e444444efeffff...
        ..feef44444ee444ffefff...
        ..feeff4e44444ee4feeef...
        ..feeef4444444e44feeef...
        ..feeef44e4444444feeef...
        ..feeeef444444444feeef...
        ..ffffffeee444444ffeef...
        .......ffeeeeeeeeeffff...
        .........fffffeeff.......
        .........555ff555........
        .........55..555.........
        .........................
        """),
    SpriteKind.NPC)
tiles.place_on_random_tile(Owl, assets.tile("""
    myTile6
    """))
game.show_long_text("The owl is waiting for you.... I wonder what she wants",
    DialogLayout.FULL)
hasFeather = False
inventoryTotems = 0
talkedToOwlOnce = 0