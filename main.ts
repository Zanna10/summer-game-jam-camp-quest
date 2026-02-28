namespace SpriteKind {
    export const White = SpriteKind.create()
    export const NPC = SpriteKind.create()
    export const Feather = SpriteKind.create()
    export const Fire = SpriteKind.create()
    export const SpiderWeb = SpriteKind.create()
    export const mudPatch = SpriteKind.create()
    export const Hole1 = SpriteKind.create()
    export const NPC2 = SpriteKind.create()
    export const forestTotem = SpriteKind.create()
    export const penguinNPC = SpriteKind.create()
    export const Food2 = SpriteKind.create()
    export const Food3 = SpriteKind.create()
    export const Food4 = SpriteKind.create()
    export const penguinNPC2 = SpriteKind.create()
    export const iceTotem = SpriteKind.create()
    export const Candle1 = SpriteKind.create()
    export const Candle2 = SpriteKind.create()
    export const Candle3 = SpriteKind.create()
    export const Candle4 = SpriteKind.create()
    export const turtleNPC = SpriteKind.create()
    export const cardBackKind = SpriteKind.create()
    export const Card = SpriteKind.create()
    export const Blank = SpriteKind.create()
    export const Card1 = SpriteKind.create()
    export const pheonixNPC = SpriteKind.create()
    export const phoenixNPC2 = SpriteKind.create()
    export const lavaTotem = SpriteKind.create()
    export const foxNPC = SpriteKind.create()
    export const Shards = SpriteKind.create()
    export const Gate = SpriteKind.create()
    export const scroll1 = SpriteKind.create()
    export const scroll2 = SpriteKind.create()
    export const scroll3 = SpriteKind.create()
    export const sphinxNPC = SpriteKind.create()
    export const sandTotem = SpriteKind.create()
    export const legendaryTotem = SpriteKind.create()
    export const Shard1 = SpriteKind.create()
    export const Shard2 = SpriteKind.create()
    export const Shard3 = SpriteKind.create()
    export const Shard4 = SpriteKind.create()
    export const NPC3 = SpriteKind.create()
    export const penguinNPC3 = SpriteKind.create()
    export const phoenixNPC3 = SpriteKind.create()
    export const foxNPC2 = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.legendaryTotem, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.UntilDone)
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Feather, function (sprite7, otherSprite3) {
    hasFeather = true
    sprites.destroy(otherSprite3)
    game.showLongText("Feather obtained!", DialogLayout.Top)
    game.showLongText("You found it! Talk to the owl! She will be so happy!", DialogLayout.Full)
    tiles.placeOnTile(sprite7, tiles.getTileLocation(4, 1))
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile15`, function (sprite2, location) {
    scene.cameraShake(4, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile17`, function (sprite6, location4) {
    scene.cameraShake(4, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile18`, function (sprite4, location2) {
    playerSprite.sayText("Eeeeew!", 1000, true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark4, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.floorLight2)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.NPC, function (sprite, otherSprite) {
    if (hasFeather == false && talkedToOwlOnce == 0) {
        otherSprite.sayText("Hoo.. I am Olanna the owl, the keeper of the first totem.", 5000, true)
        pause(5000)
        otherSprite.sayText("But I've lost something precious... my magical feather", 5000, true)
        pause(5000)
        otherSprite.sayText("Bring it back to me, and I shall give you the forest totem.", 5000, true)
        pause(5000)
        otherSprite.sayText("Make sure to avoid the webs, fire, mud, and holes.", 5000, true)
        pause(5000)
        talkedToOwlOnce = 1
        music.stopAllSounds()
        tiles.placeOnTile(sprite, tiles.getTileLocation(22, 1))
        music.play(music.createSong(hex`0078000408040300001c00010a006400f401640000040000000000000000000000000005000004600000000400011d08000c00011d1000140001201400180001221c002000011d24002800011d2c003000011b30003400011b3c004000011d44004800011d4c005000012050005400012258005c00011d60006400011d68006c00011b6c007000011b02001c000c960064006d019001000478002c010000640032000000000a0600053c0000000400011804000800011808000c0001180c00100001181000140001183c004000011840004400011844004800011848004c0001184c005000011809010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800540004000500021011080009000210110c000d000210111000110002101214001500021213180019000214154000410002101144004500021011480049000210114c004d000210125000510002121354005500021415`), music.PlaybackMode.LoopingInBackground)
        Feather2 = sprites.create(img`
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
            `, SpriteKind.Feather)
        tiles.placeOnTile(Feather2, tiles.getTileLocation(26, 14))
        Spiderweb = sprites.create(img`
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
            `, SpriteKind.SpiderWeb)
        tiles.placeOnRandomTile(Spiderweb, assets.tile`myTile16`)
        Fire1 = sprites.create(img`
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
            `, SpriteKind.Fire)
        tiles.placeOnRandomTile(Fire1, assets.tile`myTile15`)
        Mud_patch = sprites.create(img`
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
            `, SpriteKind.mudPatch)
        tiles.placeOnRandomTile(Mud_patch, assets.tile`myTile18`)
        Hole = sprites.create(img`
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
            `, SpriteKind.Hole1)
        tiles.placeOnRandomTile(Hole, assets.tile`myTile17`)
        sprites.destroy(otherSprite)
        Owl2 = sprites.create(img`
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
            `, SpriteKind.NPC2)
        tiles.placeOnTile(Owl2, tiles.getTileLocation(11, 11))
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food4, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.ashes, 100)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    coinCount += 1
    game.showLongText(coinCount, DialogLayout.Top)
    if (coinCount == 4) {
        tiles.setTileAt(tiles.getTileLocation(23, 1), assets.tile`myTile31`)
        game.showLongText("The portal has opened! Make sure you have all the coins to proceed...", DialogLayout.Full)
    }
})
sprites.onDestroyed(SpriteKind.lavaTotem, function (sprite) {
    scene.setBackgroundColor(5)
    tiles.setCurrentTilemap(tilemap`level5`)
    sprites.destroyAllSpritesOfKind(SpriteKind.phoenixNPC2)
    sprites.destroyAllSpritesOfKind(SpriteKind.pheonixNPC)
    sprites.destroy(Candle_1)
    sprites.destroy(Candle_2)
    sprites.destroy(Candle_3)
    sprites.destroy(Candle_4)
    game.setDialogFrame(img`
        ..................................................................
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444114444444444444411444444444444441144444444444444114.
        .4444444444441111444444444444111144444444444411114444444444441111.
        .4444444444441111444444444444111144444444444411114444444444441111.
        .4114444444111111411444444411111141144444441111114114444444111111.
        .1111444411111111111144441111111111114444111111111111444411111111.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444114444444444444411444444444444441144444444444444114444444444.
        .4411111144444444441111114444444444111111444444444411111144444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444444444444444444444444444444444444444444444444444444444444.
        .4444444666444444444444466444444444444446644444444444446664444444.
        .4444446676644444444444666644444444444466664444444444466766444444.
        .4444446777666444444444677644444444444467764444444446667776444444.
        .4444446777676444444664677644444444466467764444444446767776444444.
        .4446646777676444444676677644444444467667764444444446767776466444.
        .4467646777676444444676677646644444467667764664444446767776467644.
        .4467666777776444444676677667644444467667766764444446777776667644.
        .4467666777664444444677777667644444467777766764444444667776667644.
        .4466777777644444444667777677644444466777767764444444467777776644.
        .4446666777644466664466777776446666446677777644666644467776666444.
        .4444446777646667766636777666666776663677766666677666467776444444.
        .4444446777666777777666777666677777766677766667777776667776444444.
        .4666666777667777777766777666777777776677766677777777667776666664.
        .6677766777677777777776777667777777777677766777777777767776677766.
        .6777776777677777777776777667777777777677766777777777767776777776.
        ..................................................................
        `)
    game.setDialogTextColor(5)
    music.play(music.createSong(hex`0078000408020208001c000e050046006603320000040a002d0000006400140001320002010002300000000400011b04000800011d0c00100001201400180001291c002000012420002400012024002800012028002c00011d09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8002a0000000100011308000900011210001100011418001900011320002100010f280029000111300031000111`), music.PlaybackMode.LoopingInBackground)
    game.showLongText("Level 4: The Ember Dunes", DialogLayout.Top)
    game.showLongText("The fox wants to talk to you. Try and find her...", DialogLayout.Full)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(8, 7))
    Fox = sprites.create(img`
        .........................
        .....f........f..........
        ....f1f......f1f.........
        ....f14f.ff.f41f.........
        ....f144f44f441f.........
        ....f11f4444f11f.........
        ....f1f444444f1f.........
        .....f44f44f44f..........
        .....f44dffd44f..........
        ......f441144f...........
        .......f1111f............
        ........ffff.............
        .......f4114f............
        .......f4114f......fff...
        ......f411114f....fddf...
        ......f411114f....fddf...
        ......f441144f...fdddf...
        .....f44411444f..f4df....
        .....f44411444f.f44f.....
        .....f4f41144f4ff44f.....
        .....f4f44144f4f44f......
        .....f4f4f4f4f44fff......
        .....f4fcfcf4fff.........
        .....fffffffff...........
        .........................
        `, SpriteKind.foxNPC)
    tiles.placeOnTile(Fox, tiles.getTileLocation(11, 12))
    shard1 = sprites.create(img`
        5..........5..........5..
        .5.......5.d.5.......5...
        ..5...5....5....5...5....
        ...5.....4.d.4.....5.....
        ....54.4...5...4..5......
        .....5...4.d.4...5..5....
        ...5..5fefe5efef5.4......
        ...4.4f5454d454ef........
        ......5454d5d45de........
        ...54.fe4d555d5ef.4.5....
        .....4e4d55d55dde........
        5d5d5d5d55d1d55d55d5d5d5d
        ....4.f4d55d555de........
        ...5.4ee4d555d45f.4......
        ..d.4.fd54555454e...5....
        ...d..45d5d5d545f4.......
        ....5.5fefe5efef5..5.....
        .....5.....d...4.5.......
        ....5d.4.4.5.4....5......
        ...5..d5...d...5...5.....
        ..5......5.5.5......5....
        .5.........d.........5...
        5..........5..........5..
        ...........d...........5.
        ...........5............5
        `, SpriteKind.Shard1)
    tiles.placeOnTile(shard1, tiles.getTileLocation(1, 1))
    shard2 = sprites.create(img`
        5..........5..........5..
        .5.......5.d.5.......5...
        ..5...5....5....5...5....
        ...5.....4.d.4.....5.....
        ....54.4...5...4..5......
        .....5...4.d.4...5..5....
        ...5..5fefe5efef5.4......
        ...4.4f5454d454ef........
        ......5454d5d45de........
        ...54.fe4d555d5ef.4.5....
        .....4e4d55d55dde........
        5d5d5d5d55d1d55d55d5d5d5d
        ....4.f4d55d555de........
        ...5.4ee4d555d45f.4......
        ..d.4.fd54555454e...5....
        ...d..45d5d5d545f4.......
        ....5.5fefe5efef5..5.....
        .....5.....d...4.5.......
        ....5d.4.4.5.4....5......
        ...5..d5...d...5...5.....
        ..5......5.5.5......5....
        .5.........d.........5...
        5..........5..........5..
        ...........d...........5.
        ...........5............5
        `, SpriteKind.Shard2)
    tiles.placeOnTile(shard2, tiles.getTileLocation(14, 1))
    shard3 = sprites.create(img`
        5..........5..........5..
        .5.......5.d.5.......5...
        ..5...5....5....5...5....
        ...5.....4.d.4.....5.....
        ....54.4...5...4..5......
        .....5...4.d.4...5..5....
        ...5..5fefe5efef5.4......
        ...4.4f5454d454ef........
        ......5454d5d45de........
        ...54.fe4d555d5ef.4.5....
        .....4e4d55d55dde........
        5d5d5d5d55d1d55d55d5d5d5d
        ....4.f4d55d555de........
        ...5.4ee4d555d45f.4......
        ..d.4.fd54555454e...5....
        ...d..45d5d5d545f4.......
        ....5.5fefe5efef5..5.....
        .....5.....d...4.5.......
        ....5d.4.4.5.4....5......
        ...5..d5...d...5...5.....
        ..5......5.5.5......5....
        .5.........d.........5...
        5..........5..........5..
        ...........d...........5.
        ...........5............5
        `, SpriteKind.Shard3)
    tiles.placeOnTile(shard3, tiles.getTileLocation(1, 14))
    shard4 = sprites.create(img`
        5..........5..........5..
        .5.......5.d.5.......5...
        ..5...5....5....5...5....
        ...5.....4.d.4.....5.....
        ....54.4...5...4..5......
        .....5...4.d.4...5..5....
        ...5..5fefe5efef5.4......
        ...4.4f5454d454ef........
        ......5454d5d45de........
        ...54.fe4d555d5ef.4.5....
        .....4e4d55d55dde........
        5d5d5d5d55d1d55d55d5d5d5d
        ....4.f4d55d555de........
        ...5.4ee4d555d45f.4......
        ..d.4.fd54555454e...5....
        ...d..45d5d5d545f4.......
        ....5.5fefe5efef5..5.....
        .....5.....d...4.5.......
        ....5d.4.4.5.4....5......
        ...5..d5...d...5...5.....
        ..5......5.5.5......5....
        .5.........d.........5...
        5..........5..........5..
        ...........d...........5.
        ...........5............5
        `, SpriteKind.Shard4)
    tiles.placeOnTile(shard4, tiles.getTileLocation(14, 14))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.penguinNPC2, function (sprite, otherSprite) {
    otherSprite.sayText("My Gem! You found it!", 2000, true)
    pause(2000)
    otherSprite.sayText("As a thank you, here is an ice totem!", 2000, true)
    pause(2000)
    sprites.destroy(otherSprite)
    Ice_totem = sprites.create(img`
        ......fffffffffffff......
        .....f99bbbdd9d9bbdf.....
        ....f99b9bbbbb9b99bbf....
        ....f99fffbdbbbfffbbf....
        ....f9bf55fbbbf55fbdf....
        ....f99bffbdbbbffbdbf....
        ....f9bbbbfffffbbbd9f....
        ....f99bbbbfffbbbbb9f....
        ....fbbbbfffffffbb99f....
        ....fbbbbf9d9ddfbb99f....
        .....fbdbddbbbbbb9df.....
        ......fffffffffffff......
        .....f999b9bbbbbbbbf.....
        ....f99ddbbbdbbbbbdbf....
        ....f9bdffbdddbffbddf....
        ....f9dbbdfbdbfddfddf....
        ....f9bbbbdfffdbbddbf....
        ....fbbbbbbbbbbbbb9bf....
        .....ffbbfffffffbfff.....
        ......fbbbbfffbbbbf......
        ......fddffdddffddf......
        .....fffffffffffffff.....
        ....fd9d9ddddddbb999f....
        ....f99d99ddd9bb99bbf....
        ....fffffffffffffffff....
        `, SpriteKind.iceTotem)
    music.stopAllSounds()
    tiles.placeOnTile(Ice_totem, tiles.getTileLocation(15, 12))
    Ice_totem.startEffect(effects.spray, 500)
    music.play(music.stringPlayable("E D G F B A C5 B ", 120), music.PlaybackMode.UntilDone)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile16`, function (sprite5, location3) {
    scene.cameraShake(4, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile24`, function (sprite, location) {
    game.showLongText("Gem obtained!", DialogLayout.Top)
    game.showLongText(" Now you need to go back and talk to Penka", DialogLayout.Full)
    playerSprite.ay = 0
    controller.moveSprite(playerSprite, 100, 100)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(14, 12))
    tiles.setCurrentTilemap(tilemap`level1`)
    music.stopAllSounds()
    music.play(music.createSong(hex`006e000408020203001c0001dc00690000045e01000400000000000000000000056400010400033f0000000400021d2a04000800022027100014000320242718001c00012a1c002000031b202528002c00031d2024300034000120340038000220253c004000012509010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8004f0004000500010e0800090004101316040c000d000206081400150002101220002100031112062400250002060a280029000211132c002d00020f1630003100010934003500031012143c003d00021315`), music.PlaybackMode.LoopingInBackground)
    Penguin2 = sprites.create(img`
        .........fffffff.........
        ........fffffffff........
        .......ff11fff11ff.......
        ......ff1111f1111ff......
        ......ff11f111f11ff......
        ......ff11f111f11ff......
        ......ff114444411ff......
        .......f111444111f.......
        ......fff1114111ff.......
        .....fffff11111ffff......
        ....fffff1111111fffff....
        ...fffff111111111fffff...
        ..fffff11111111111fffff..
        .fffff1111111111111fffff.
        ffffff1111111111111ffffff
        ffffff1111111111111ffffff
        fff.fff11111111111fff.fff
        ff..ffff111111111ffff..ff
        f...fffff1111111fffff...f
        .....fffff11111fffff.....
        ......fffffffffffff......
        ........fffffffff........
        ......f4444ff44444f......
        ....ff44444ff444444ff....
        ...f4444444..44444444f...
        `, SpriteKind.penguinNPC2)
    tiles.placeOnTile(Penguin2, tiles.getTileLocation(15, 12))
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (playerSprite.tileKindAt(TileDirection.Bottom, assets.tile`myTile34`) || playerSprite.tileKindAt(TileDirection.Bottom, assets.tile`myTile33`) || playerSprite.tileKindAt(TileDirection.Bottom, assets.tile`myTile24`)) {
        playerSprite.vy = -150
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Shard4, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    sunShardsCollected += 1
    if (sunShardsCollected == 4) {
        game.showLongText("You've collected all the sun shards! The ancient gate is ready to be opened...", DialogLayout.Full)
        Ancient_gate = sprites.create(img`
            .........................
            .........................
            ..f...................f..
            .fef.................fef.
            feeef...............feeef
            .fef.................fef.
            ffffff....ff.ff....ffffff
            feeeef..ffff.ffff..feeeef
            ffffff.fff4f.f4fff.ffffff
            feeef.ff4f4f.f4f4ff.feeef
            feeefff44f4f.f4f44fffeeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4fec4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeeffffffff.ffffffffeeef
            ffffff.............ffffff
            `, SpriteKind.Gate)
        tiles.placeOnTile(Ancient_gate, tiles.getTileLocation(14, 1))
    }
})
sprites.onDestroyed(SpriteKind.forestTotem, function (sprite) {
    scene.setBackgroundColor(9)
    tiles.setCurrentTilemap(tilemap`level8`)
    game.setDialogFrame(img`
        886666666666666666666688
        866999999999999999999668
        669991111111111111199966
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        699911111111111111119996
        669991111111111111199966
        866999999999999999999668
        886666666666666666666688
        `)
    game.setDialogTextColor(8)
    game.showLongText("Level 2: The Ice Valley", DialogLayout.Top)
    game.showLongText("The penguin wants you. Let' see what she has in stock for you...", DialogLayout.Full)
    Penguin = sprites.create(img`
        .........fffffff.........
        ........fffffffff........
        .......fffffffffff.......
        ......fff1fffff1fff......
        ......ff1fffffff1ff......
        ......fffff444fffff......
        .......ffff444ffff.......
        ......fff1114111fff......
        .....fff111111111fff.....
        ....ffff111111111ffff....
        ....fff11111111111fff....
        ...ffff11111111111ffff...
        ...ffff11111111111ffff...
        ...ffff11111111111ffff...
        ....fff11111111111fff....
        ....fff11111111111fff....
        .....ff1111111111fff.....
        .....fff11111111ffff.....
        ......fff1111111fff......
        .......ff1111111ff.......
        ........f1111111f........
        ........ff11f11ff........
        .......4444f.f4444.......
        .........................
        .........................
        `, SpriteKind.penguinNPC)
    tiles.placeOnTile(Penguin, tiles.getTileLocation(15, 12))
    Coin_1 = sprites.create(img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `, SpriteKind.Food)
    tiles.placeOnTile(Coin_1, tiles.getTileLocation(22, 5))
    animation.runImageAnimation(
    Coin_1,
    [img`
        . . b b b b . . 
        . b 5 5 5 5 b . 
        b 5 d 3 3 d 5 b 
        b 5 3 5 5 1 5 b 
        c 5 3 5 5 1 d c 
        c d d 1 1 d d c 
        . f d d d d f . 
        . . f f f f . . 
        `,img`
        . . b b b . . . 
        . b 5 5 5 b . . 
        b 5 d 3 d 5 b . 
        b 5 3 5 1 5 b . 
        c 5 3 5 1 d c . 
        c 5 d 1 d d c . 
        . f d d d f . . 
        . . f f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . . b 1 1 b . . 
        . . b 5 5 b . . 
        . . b d d b . . 
        . . c d d c . . 
        . . c 3 3 c . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 1 d 5 b . 
        . b 5 1 3 5 b . 
        . c d 1 3 5 c . 
        . c d d 1 5 c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b b . . 
        . . b 5 5 5 b . 
        . b 5 d 3 d 5 b 
        . b 5 1 5 3 5 b 
        . c d 1 5 3 5 c 
        . c d d 1 d 5 c 
        . . f d d d f . 
        . . . f f f . . 
        `],
    2000,
    true
    )
    Coin_2 = sprites.create(img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `, SpriteKind.Food2)
    tiles.placeOnTile(Coin_2, tiles.getTileLocation(19, 10))
    animation.runImageAnimation(
    Coin_2,
    [img`
        . . b b b b . . 
        . b 5 5 5 5 b . 
        b 5 d 3 3 d 5 b 
        b 5 3 5 5 1 5 b 
        c 5 3 5 5 1 d c 
        c d d 1 1 d d c 
        . f d d d d f . 
        . . f f f f . . 
        `,img`
        . . b b b . . . 
        . b 5 5 5 b . . 
        b 5 d 3 d 5 b . 
        b 5 3 5 1 5 b . 
        c 5 3 5 1 d c . 
        c 5 d 1 d d c . 
        . f d d d f . . 
        . . f f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . . b 1 1 b . . 
        . . b 5 5 b . . 
        . . b d d b . . 
        . . c d d c . . 
        . . c 3 3 c . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 1 d 5 b . 
        . b 5 1 3 5 b . 
        . c d 1 3 5 c . 
        . c d d 1 5 c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b b . . 
        . . b 5 5 5 b . 
        . b 5 d 3 d 5 b 
        . b 5 1 5 3 5 b 
        . c d 1 5 3 5 c 
        . c d d 1 d 5 c 
        . . f d d d f . 
        . . . f f f . . 
        `],
    2000,
    true
    )
    Coin_3 = sprites.create(img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `, SpriteKind.Food3)
    tiles.placeOnTile(Coin_3, tiles.getTileLocation(10, 5))
    animation.runImageAnimation(
    Coin_3,
    [img`
        . . b b b b . . 
        . b 5 5 5 5 b . 
        b 5 d 3 3 d 5 b 
        b 5 3 5 5 1 5 b 
        c 5 3 5 5 1 d c 
        c d d 1 1 d d c 
        . f d d d d f . 
        . . f f f f . . 
        `,img`
        . . b b b . . . 
        . b 5 5 5 b . . 
        b 5 d 3 d 5 b . 
        b 5 3 5 1 5 b . 
        c 5 3 5 1 d c . 
        c 5 d 1 d d c . 
        . f d d d f . . 
        . . f f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . . b 1 1 b . . 
        . . b 5 5 b . . 
        . . b d d b . . 
        . . c d d c . . 
        . . c 3 3 c . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 1 d 5 b . 
        . b 5 1 3 5 b . 
        . c d 1 3 5 c . 
        . c d d 1 5 c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b b . . 
        . . b 5 5 5 b . 
        . b 5 d 3 d 5 b 
        . b 5 1 5 3 5 b 
        . c d 1 5 3 5 c 
        . c d d 1 d 5 c 
        . . f d d d f . 
        . . . f f f . . 
        `],
    2000,
    true
    )
    Coin_4 = sprites.create(img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `, SpriteKind.Food4)
    tiles.placeOnTile(Coin_4, tiles.getTileLocation(5, 5))
    animation.runImageAnimation(
    Coin_4,
    [img`
        . . b b b b . . 
        . b 5 5 5 5 b . 
        b 5 d 3 3 d 5 b 
        b 5 3 5 5 1 5 b 
        c 5 3 5 5 1 d c 
        c d d 1 1 d d c 
        . f d d d d f . 
        . . f f f f . . 
        `,img`
        . . b b b . . . 
        . b 5 5 5 b . . 
        b 5 d 3 d 5 b . 
        b 5 3 5 1 5 b . 
        c 5 3 5 1 d c . 
        c 5 d 1 d d c . 
        . f d d d f . . 
        . . f f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 d 1 5 b . 
        . b 5 3 1 5 b . 
        . c 5 3 1 d c . 
        . c 5 1 d d c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . . b 1 1 b . . 
        . . b 5 5 b . . 
        . . b d d b . . 
        . . c d d c . . 
        . . c 3 3 c . . 
        . . . f f . . . 
        `,img`
        . . . b b . . . 
        . . b 5 5 b . . 
        . b 5 1 d 5 b . 
        . b 5 1 3 5 b . 
        . c d 1 3 5 c . 
        . c d d 1 5 c . 
        . . f d d f . . 
        . . . f f . . . 
        `,img`
        . . . b b b . . 
        . . b 5 5 5 b . 
        . b 5 d 3 d 5 b 
        . b 5 1 5 3 5 b 
        . c d 1 5 3 5 c 
        . c d d 1 d 5 c 
        . . f d d d f . 
        . . . f f f . . 
        `],
    2000,
    true
    )
    music.play(music.createSong(hex`006e000408020203001c0001dc00690000045e01000400000000000000000000056400010400033f0000000400021d2a04000800022027100014000320242718001c00012a1c002000031b202528002c00031d2024300034000120340038000220253c004000012509010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8004f0004000500010e0800090004101316040c000d000206081400150002101220002100031112062400250002060a280029000211132c002d00020f1630003100010934003500031012143c003d00021315`), music.PlaybackMode.LoopingInBackground)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark0, function (sprite, location) {
    scene.cameraShake(4, 500)
    game.showLongText("Wrong way!", DialogLayout.Top)
    tiles.placeOnTile(sprite, tiles.getTileLocation(6, 2))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Candle1, function (sprite, otherSprite) {
    if (flameStep == 0) {
        flameStep = 1
        otherSprite.setImage(img`
            . . . . . . . . f . . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . f 4 f . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . f f f f f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f f f f f . . . . . 
            `)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    } else {
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.UntilDone)
        game.showLongText("The flame fizzled...", DialogLayout.Full)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food3, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.ashes, 100)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    coinCount += 1
    game.showLongText(coinCount, DialogLayout.Top)
    if (coinCount == 4) {
        tiles.setTileAt(tiles.getTileLocation(23, 1), assets.tile`myTile31`)
        game.showLongText("The portal has opened! Make sure you have all the coins to proceed...", DialogLayout.Full)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.scroll1, function (sprite, otherSprite) {
    if (clue1Shown == false) {
        game.showLongText("Clue 1: The password begins with the first letter of an animal in the feline family that can be used as a pet", DialogLayout.Full)
        clue1Shown = true
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile33`, function (sprite, location) {
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(0, 8))
    scene.cameraShake(4, 500)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.forestTotem, function (sprite, otherSprite) {
    game.showLongText("You recieved: Forest Totem!", DialogLayout.Top)
    game.showLongText("A glowing light leads you to a new path...", DialogLayout.Full)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sandTotem, function (sprite, otherSprite) {
    game.showLongText("You've recieved: Sand Totem!", DialogLayout.Top)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Gate, function (sprite, otherSprite) {
    Ancient_gate.setImage(img`
        .........................
        .........................
        ..f...................f..
        .fef.................fef.
        feeef...............feeef
        ffef.................feff
        4ffffff...........ffffff4
        44ffeef...........feeff44
        44f4ff.............ff4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4f4f...........f4f4f44
        44f4ff............f4f4f44
        44f4f..............ff4f44
        44ff................f4f44
        ff...................ffff
        `)
    game.showLongText("You've gome through the ancient gate and you've entered a myserious place...", DialogLayout.Full)
    tiles.setCurrentTilemap(tilemap`level6`)
    music.stopAllSounds()
    music.play(music.createSong(hex`0078000408040300001c00010a006400f401640000040000000000000000000000000005000004600000000400011d08000c00011d1000140001201400180001221c002000011d24002800011d2c003000011b30003400011b3c004000011d44004800011d4c005000012050005400012258005c00011d60006400011d68006c00011b6c007000011b02001c000c960064006d019001000478002c010000640032000000000a0600053c0000000400011804000800011808000c0001180c00100001181000140001183c004000011840004400011844004800011848004c0001184c005000011809010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800540004000500021011080009000210110c000d000210111000110002101214001500021213180019000214154000410002101144004500021011480049000210114c004d000210125000510002121354005500021415`), music.PlaybackMode.LoopingInBackground)
    sprites.destroy(otherSprite)
    Scroll_1 = sprites.create(img`
        . . . . f f f f f f f f . . . . 
        . . . f d d d d d d d d f . . . 
        . f f e f d 4 4 4 4 4 4 d f . . 
        f e e e f d f f f f f 4 d f . . 
        f e e f d 4 4 4 4 4 4 4 d f . . 
        . f e f d 4 4 4 4 4 4 d f . . . 
        . . f d f f f f 4 f 4 d f . . . 
        . . f d 4 4 4 4 4 4 4 f . . . . 
        . f d 4 4 4 4 4 4 4 d f . . . . 
        f d d f f 4 f f f 4 d f . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        . f d f f f 4 f f 4 d f . . . . 
        . f d 4 4 4 4 4 4 4 d d f . . . 
        . . f d d d d d d d 2 d f . . . 
        . . . f f f f f f f f 2 f f . . 
        `, SpriteKind.scroll1)
    tiles.placeOnTile(Scroll_1, tiles.getTileLocation(1, 1))
    Scroll_2 = sprites.create(img`
        . . . . f f f f f f f f . . . . 
        . . . f d d d d d d d d f . . . 
        . f f e f d 4 4 4 4 4 4 d f . . 
        f e e e f d f f f f f 4 d f . . 
        f e e f d 4 4 4 4 4 4 4 d f . . 
        . f e f d 4 4 4 4 4 4 d f . . . 
        . . f d f f f f 4 f 4 d f . . . 
        . . f d 4 4 4 4 4 4 4 f . . . . 
        . f d 4 4 4 4 4 4 4 d f . . . . 
        f d d f f 4 f f f 4 d f . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        . f d f f f 4 f f 4 d f . . . . 
        . f d 4 4 4 4 4 4 4 d d f . . . 
        . . f d d d d d d d 2 d f . . . 
        . . . f f f f f f f f 2 f f . . 
        `, SpriteKind.scroll2)
    tiles.placeOnTile(Scroll_2, tiles.getTileLocation(14, 1))
    Scroll_3 = sprites.create(img`
        . . . . f f f f f f f f . . . . 
        . . . f d d d d d d d d f . . . 
        . f f e f d 4 4 4 4 4 4 d f . . 
        f e e e f d f f f f f 4 d f . . 
        f e e f d 4 4 4 4 4 4 4 d f . . 
        . f e f d 4 4 4 4 4 4 d f . . . 
        . . f d f f f f 4 f 4 d f . . . 
        . . f d 4 4 4 4 4 4 4 f . . . . 
        . f d 4 4 4 4 4 4 4 d f . . . . 
        f d d f f 4 f f f 4 d f . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        f d 4 4 4 4 4 4 4 4 f . . . . . 
        . f d f f f 4 f f 4 d f . . . . 
        . f d 4 4 4 4 4 4 4 d d f . . . 
        . . f d d d d d d d 2 d f . . . 
        . . . f f f f f f f f 2 f f . . 
        `, SpriteKind.scroll3)
    tiles.placeOnTile(Scroll_3, tiles.getTileLocation(7, 14))
    Sphinx = sprites.create(img`
        .........ffbfff..........
        .......ffbbfbbbff........
        ......fbbbfbfbbbff.......
        .....fbfbbbfbbbfbbf......
        .....fbbfffffffbbbf......
        ....fffffbbbbbffffff.....
        ...fbbbbfbbfbbfbbbbbf....
        ..fbffffbbbbbbbfffffff...
        ..fbbbfbffbbfffbfbbbff...
        ..ffffffbbbbfbbfffffff...
        ..fbbbbfbbbbfbbfbbbbbf...
        ..ffffffbbbbbbbfffffff...
        ..fbbbbfbbfffbbfbbbf.....
        ..fbbbbbfbbbbbfbbbf......
        ...fffffffbfbffffff......
        ....fbbfbfbbbfbbfbbf.....
        .....fbfbbfbfbbbfbbf.....
        ....fbfbfbfbfbbfbbbbf....
        ....fbfbfbbfbbbfbfbbf....
        ....fbfbbfbbbbfbbfbbf....
        ....fbbfffbbbbfffbbbf....
        ....fbbbbbffffbbbbbbf....
        ...ffbbbbffffffbbbbbf....
        .ffffbbbffffffffbbbbff...
        ffffffffffffffffffffffff.
        fbbbbbbbbbbbbbbbbbbbbbbbf
        fbbbbbbbbbbbbbbbbbbbbbbbf
        fbbbbbbbbbbbbbbbbbbbbbbbf
        fbbbbbbbbbbbbbbbbbbbbbbbf
        fbbbbbbbbbbbbbbbbbbbbbbbf
        `, SpriteKind.sphinxNPC)
    tiles.placeOnTile(Sphinx, tiles.getTileLocation(7, 2))
    game.showLongText("Find the 3 scrolls to find out the password. When you do that, go to the sphinx statue to get the las totem...", DialogLayout.Full)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.pheonixNPC, function (sprite, otherSprite) {
    otherSprite.sayText("Ages ago, I used to protect the Flame Core, a powerful ember that kept the light burning bright.", 5000, true)
    pause(5000)
    otherSprite.sayText("But during a fierce storm, the flames flickered and the Flame Core disappeared...", 5000, true)
    pause(5000)
    otherSprite.sayText("If you want a gift...", 2000, true)
    pause(2000)
    otherSprite.sayText("Can you make it to the end of this path and get my Flame Core?", 5000, true)
    pause(5000)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.turtleNPC, function (sprite, otherSprite) {
    if (talkedToTurtle == 0) {
        talkedToTurtle = 1
        otherSprite.sayText("Welcome, seeker of flames...", 2000, true)
        pause(2000)
        otherSprite.sayText("Within this sacred ground lies the Phoenix's Flame Core.", 5000, true)
        pause(5000)
        otherSprite.sayText("To earn it, light the 4 flame braziers in the correct order.", 5000, true)
        pause(5000)
        otherSprite.sayText("Only the wise and patient may proceed.", 2000, true)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.lavaTotem, function (sprite, otherSprite) {
    game.showLongText("You've recieved: Lava Totem!", DialogLayout.Top)
    game.showLongText("Another biome needs to be seen...", DialogLayout.Full)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.NPC2, function (sprite3, otherSprite2) {
    if (hasFeather == true && talkedToOwlOnce == 1 && inventoryTotems == 0) {
        otherSprite2.sayText("You found it! My feather!", 2000, true)
        pause(2000)
        otherSprite2.sayText("As I promised, here is the forest totem...", 2000, true)
        pause(2000)
        sprites.destroy(otherSprite2)
        music.stopAllSounds()
        hasFeather = false
        talkedToOwlOnce = 2
        inventoryTotems = 1
        Forest_totem = sprites.create(img`
            ......fffffffffffff......
            .....f77bbbdd7d7bbdf.....
            ....f77b7bbbbb7b77bbf....
            ....f77fffbdbbbfffbbf....
            ....f7bf55fbbbf55fbdf....
            ....fd7bffbdbbbffbdbf....
            ....fdbbbbfffffbbbd7f....
            ....fd7bbbbfffbbbbb7f....
            ....fbbbbfffffffbb77f....
            ....fbbbbf7d7ddfbb77f....
            .....fbdbddbbbbbb7df.....
            ......fffffffffffff......
            .....f777b7bbbbbbbbf.....
            ....f77ddbbbdbbbbbdbf....
            ....f7bdffbdddbffbddf....
            ....f7dbbdfbdbfddfddf....
            ....f7bbbbdfffdbbddbf....
            ....fbbbbbbbbbbbbb7bf....
            .....ffbbfffffffbfff.....
            ......fbbbbfffbbbbf......
            ......fddffdddffddf......
            .....fffffffffffffff.....
            ....fd7d7ddddddbb777f....
            ....f77d77ddd7bb77bbf....
            ....fffffffffffffffff....
            `, SpriteKind.forestTotem)
        tiles.placeOnTile(Forest_totem, tiles.getTileLocation(11, 11))
        Forest_totem.startEffect(effects.spray, 500)
        music.play(music.stringPlayable("E D G F B A C5 B ", 120), music.PlaybackMode.UntilDone)
    } else if (talkedToOwlOnce == 1 && hasFeather == false && inventoryTotems == 0) {
        otherSprite2.sayText("Hoo... My feather is still missing...", 2000, true)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile37`, function (sprite, location) {
    scene.cameraShake(4, 500)
    music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.UntilDone)
    game.showLongText("A new trial begins inside the Phoenix Shrine...", DialogLayout.Full)
    scene.setBackgroundColor(11)
    tiles.setCurrentTilemap(tilemap`level4`)
    music.stopAllSounds()
    music.play(music.createSong(hex`0078000408040300001c00010a006400f401640000040000000000000000000000000005000004600000000400011d08000c00011d1000140001201400180001221c002000011d24002800011d2c003000011b30003400011b3c004000011d44004800011d4c005000012050005400012258005c00011d60006400011d68006c00011b6c007000011b02001c000c960064006d019001000478002c010000640032000000000a0600053c0000000400011804000800011808000c0001180c00100001181000140001183c004000011840004400011844004800011848004c0001184c005000011809010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800540004000500021011080009000210110c000d000210111000110002101214001500021213180019000214154000410002101144004500021011480049000210114c004d000210125000510002121354005500021415`), music.PlaybackMode.LoopingInBackground)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(6, 2))
    Pheonix = sprites.create(img`
        ..........ffff...........
        .........f222fff.........
        .......ffffff224f........
        ......f4422f44f24f.......
        .....f55f4424f244f.......
        ....fbb514424f24ffff.....
        ....fff54422f.f4f........
        ....f..fff2f...f.........
        .........f2f.............
        .......ff222f............
        ......ff5525ffff.........
        .....f2f5555f424f........
        .....f2f4554f2424f.......
        .....f2f445f24242f.......
        .....f22f44f22224f.......
        .....f22fffff2222f.......
        ......f22f22f2224f.......
        ......f22f22f224f........
        .......ff2ff2224f........
        ........f222222ff........
        ........f22222222f.......
        .....5efeffeeeeeee5......
        .....5eeee44eeeeee5......
        ........f24422222f.......
        .........................
        `, SpriteKind.pheonixNPC)
    tiles.placeOnTile(Pheonix, tiles.getTileLocation(14, 6))
    game.showLongText("This is the Hidden Path. Try your luck and get through. While you are going through, when you get to the glowing square, the phoenix will be there. Talk too her...", DialogLayout.Full)
    sprites.destroy(Turtle)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Candle4, function (sprite, otherSprite) {
    if (flameStep == 3) {
        flameStep = 4
        otherSprite.setImage(img`
            . . . . . . . . f . . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . f 4 f . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . f f f f f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f f f f f . . . . . 
            `)
        tiles.setTileAt(tiles.getTileLocation(18, 5), assets.tile`myTile37`)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
        game.showLongText("It's time to go in the pheonix's shrine. Try to find it...", DialogLayout.Full)
        music.stopAllSounds()
    } else {
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.UntilDone)
        game.showLongText("The flame fizzled...", DialogLayout.Full)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.foxNPC, function (sprite, otherSprite) {
    otherSprite.sayText("Ah, traveller! You're here at last...", 2000, true)
    pause(2000)
    otherSprite.sayText("\"I've been guarding the entrance to the sacred puzzle chamber.", 5000, true)
    pause(5000)
    otherSprite.sayText("But a problem has arisen... the ancient sun shards have scattered!", 5000, true)
    pause(5000)
    otherSprite.sayText("Please find all 4 sun shards scattered across the dunes.", 5000, true)
    pause(5000)
    otherSprite.sayText("Only then will the gate to the final challenge open.", 5000, true)
    pause(5000)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.iceTotem, function (sprite, otherSprite) {
    game.showLongText("You recieved: Ice Totem!", DialogLayout.Full)
    game.showLongText("Penka's telling you to proceed...", DialogLayout.Full)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Shard1, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    sunShardsCollected += 1
    if (sunShardsCollected == 4) {
        game.showLongText("You've collected all the sun shards! The ancient gate is ready to be opened...", DialogLayout.Full)
        Ancient_gate = sprites.create(img`
            .........................
            .........................
            ..f...................f..
            .fef.................fef.
            feeef...............feeef
            .fef.................fef.
            ffffff....ff.ff....ffffff
            feeeef..ffff.ffff..feeeef
            ffffff.fff4f.f4fff.ffffff
            feeef.ff4f4f.f4f4ff.feeef
            feeefff44f4f.f4f44fffeeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4fec4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeeffffffff.ffffffffeeef
            ffffff.............ffffff
            `, SpriteKind.Gate)
        tiles.placeOnTile(Ancient_gate, tiles.getTileLocation(14, 1))
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Candle2, function (sprite, otherSprite) {
    if (flameStep == 1) {
        flameStep = 2
        otherSprite.setImage(img`
            . . . . . . . . f . . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . f 4 f . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . f f f f f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f f f f f . . . . . 
            `)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    } else {
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.UntilDone)
        game.showLongText("The flame fizzled...", DialogLayout.Full)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Shard3, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    sunShardsCollected += 1
    if (sunShardsCollected == 4) {
        game.showLongText("You've collected all the sun shards! The ancient gate is ready to be opened...", DialogLayout.Full)
        Ancient_gate = sprites.create(img`
            .........................
            .........................
            ..f...................f..
            .fef.................fef.
            feeef...............feeef
            .fef.................fef.
            ffffff....ff.ff....ffffff
            feeeef..ffff.ffff..feeeef
            ffffff.fff4f.f4fff.ffffff
            feeef.ff4f4f.f4f4ff.feeef
            feeefff44f4f.f4f44fffeeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4fec4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeeffffffff.ffffffffeeef
            ffffff.............ffffff
            `, SpriteKind.Gate)
        tiles.placeOnTile(Ancient_gate, tiles.getTileLocation(14, 1))
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Candle3, function (sprite, otherSprite) {
    if (flameStep == 2) {
        flameStep = 3
        otherSprite.setImage(img`
            . . . . . . . . f . . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . f 4 f . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . f f f f f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f e e e f . . . . . 
            . . . . . . f f f f f . . . . . 
            `)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    } else {
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.UntilDone)
        game.showLongText("The flame fizzled...", DialogLayout.Full)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Shard2, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    sunShardsCollected += 1
    if (sunShardsCollected == 4) {
        game.showLongText("You've collected all the sun shards! The ancient gate is ready to be opened...", DialogLayout.Full)
        Ancient_gate = sprites.create(img`
            .........................
            .........................
            ..f...................f..
            .fef.................fef.
            feeef...............feeef
            .fef.................fef.
            ffffff....ff.ff....ffffff
            feeeef..ffff.ffff..feeeef
            ffffff.fff4f.f4fff.ffffff
            feeef.ff4f4f.f4f4ff.feeef
            feeefff44f4f.f4f44fffeeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4fec4f44f4feeef
            feeef4f44f4fff4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeef4f44f4f.f4f44f4feeef
            feeeffffffff.ffffffffeeef
            ffffff.............ffffff
            `, SpriteKind.Gate)
        tiles.placeOnTile(Ancient_gate, tiles.getTileLocation(14, 1))
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.penguinNPC, function (sprite, otherSprite) {
    if (hasGem == false && talkedToPenguin == 0) {
        otherSprite.sayText("W-w-welcome! I'm Penka the penguin...", 2000, true)
        pause(2000)
        otherSprite.sayText("Last night, I was guarding the magical ice gem...", 5000, true)
        pause(5000)
        otherSprite.sayText("But a blizzard came so strong, it blew the gem deep into the icy caves!", 5000, true)
        pause(5000)
        otherSprite.sayText("Only those who collect 4 golden coins can unlock the portal to find it.", 5000, true)
        talkedToPenguin = 1
        sprites.destroy(Mud_patch)
        sprites.destroy(Spiderweb)
        sprites.destroy(Fire1)
        sprites.destroy(Hole)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.ashes, 100)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    coinCount += 1
    game.showLongText(coinCount, DialogLayout.Top)
    if (coinCount == 4) {
        tiles.setTileAt(tiles.getTileLocation(23, 1), assets.tile`myTile31`)
        game.showLongText("The portal has opened! Make sure you have all the coins to proceed...", DialogLayout.Full)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile31`, function (sprite, location) {
    if (coinCount == 4) {
        game.showLongText("Time to enter the frozen challenge...", DialogLayout.Full)
        tiles.setCurrentTilemap(tilemap`level9`)
        music.stopAllSounds()
        music.play(music.createSong(hex`0078000408040300001c00010a006400f401640000040000000000000000000000000005000004600000000400011d08000c00011d1000140001201400180001221c002000011d24002800011d2c003000011b30003400011b3c004000011d44004800011d4c005000012050005400012258005c00011d60006400011d68006c00011b6c007000011b02001c000c960064006d019001000478002c010000640032000000000a0600053c0000000400011804000800011808000c0001180c00100001181000140001183c004000011840004400011844004800011848004c0001184c005000011809010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800540004000500021011080009000210110c000d000210111000110002101214001500021213180019000214154000410002101144004500021011480049000210114c004d000210125000510002121354005500021415`), music.PlaybackMode.LoopingInBackground)
        tiles.placeOnTile(playerSprite, tiles.getTileLocation(0, 8))
        playerSprite.ay = 300
        controller.moveSprite(playerSprite, 100, 0)
    }
})
sprites.onDestroyed(SpriteKind.iceTotem, function (sprite) {
    scene.setBackgroundColor(2)
    tiles.setCurrentTilemap(tilemap`level3`)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(9, 1))
    music.play(music.createSong(hex`0078000408030109010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c800910000000100020304080009000203050c000d00010410001100020306140015000105180019000203041c001d00010620002100020304280029000203052c002d00010430003100020306340035000105380039000203043c003d00010640004100020304440045000203054800490001044c004d00020306500051000105540055000203045800590001065c005d00020304`), music.PlaybackMode.LoopingInBackground)
    sprites.destroy(Penguin)
    sprites.destroy(Penguin2)
    game.setDialogFrame(img`
        ..................................................................
        ............fff........fff.............fff..............ffff......
        ...........fddbf......fbdbf...........fbdbf............fbddf......
        ...........fddbbf.....fdddffff........fdddffff...fff..ffddbff.....
        ...........fddddffffffbdddbddbffffffffbdddbddbffffddffddddddf.....
        ...fff....fdddddfddddddddbbddddddddddddddbbddddddfdddddbccddf.....
        .fffddf..fddffffddddddddddbbddddddddddddddbbdddddffbddbbddff......
        .fdbddfffddfffdddfffffbdddbddbffffffffbdddbddbfff2fddccbddf.......
        .fdddcddddff2ffff22222fbdbfddf22222222fbdbfddf2222fffcddddf.......
        .fbddcddddf222222222222fffffff222222222fffffff2222222fdddddf......
        ..ffdbbbddf222222222222222222222222222222222222222222fffffddf.....
        ...fddbcddf2222222222222222222222222222222222222222222222ffddfff..
        ....fddccff22222222222222222222222222222222222222222222222ffddddf.
        ....fdddf222222222222222222222222222222222222222222222222fffddddf.
        ...fddbdf222222222222222222222222222222222222222222222222fdfddbbf.
        ...fddfff222222222222222222222222222222222222222222222222fdfddbf..
        ...ffff22222222222222222222222222222222222222222222222222fddfff...
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222224222222222222222222222222222222222222fddf....
        ...fbddbff222222222222222222222222222222222224222222222222fddf....
        ...fdddddf222222222222222222222222222222222222222222222222fddf....
        ...fddbddf22222222222222222222222222222222222222222222222fbddbff..
        ..ffbbbbff2222222222222222222222222222222222222222222222fbdddddbf.
        .fbddbddbf2222222222222222222222222222222222222222222222fdddddddf.
        .fdddddddf2222222222222222222222222222222222222222222222fbddbddbf.
        .fbdddddbf2222222222222222222222222222222222222222222222ffbbbbff..
        ..ffbddbf22222222222222222222222222222222222222222222222fddbddf...
        ....fddf222222222222222222222222222222222222222222222222fdddddf...
        ....fddf222222222222222222222222222222222222224222222222ffbddbf...
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ...fbddbff222222222222222222222222222222222222222222222222fddf....
        ...fdddddf222222222422222222222222222222222222222222222222fddf....
        ...fddbddf22222222222222222222222222222222222222222222222fbddbff..
        ..ffbbbbff2222222222222222222222224222222222222222222222fbdddddbf.
        .fbddbddbf2222222222222222222222222222222222222222222222fdddddddf.
        .fdddddddf2222222222222222222222222222222222222222222222fbddbddbf.
        .fbdddddbf2222222222222222222222222222222222222222222222ffbbbbff..
        ..ffbddbf22222222222222222222222222222222222222222222222fddbddf...
        ....fddf222222222222222222222222222222222222222222222222fdddddf...
        ....fddf222222222222222222222222222222222222222222222222ffbddbf...
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ....fddf22222222222222222222222222222222222222222222222222fddf....
        ...fffddf22222222222222222222222222222222222222222222222222ffff...
        ..fbddfdf222222222222222222222222222222222222222222222222fffddf...
        .fbbddfdf222222222222222222222222222222222222222222222222fdbddf...
        .fddddfff222222222222222222222222222222222222222222222222fdddf....
        .fddddff22222222222222222222222222222222222222222222222ffccddf....
        ..fffddff2222222222222222222222222222222222222222222222fddcbddf...
        .....fddfffff222222222222222222222222222222222222222222fddbbbdff..
        ......fdddddf2222222fffffff222222222fffffff222222222222fddddcddbf.
        .......fddddcfff2222fddfbdbf22222222fddfbdbf22222ffff2ffddddcdddf.
        .......fddbccddf2fffbddbdddbffffffffbddbdddbfffffdddfffddfffddbdf.
        ......ffddbbddbffdddddbbddddddddddddddbbddddddddddffffddf..fddfff.
        .....fddccbdddddfddddddbbddddddddddddddbbddddddddfdddddf....fff...
        .....fddddddffddffffbddbdddbffffffffbddbdddbffffffddddf...........
        .....ffbddff..fff...ffffdddf........ffffdddf.....fbbddf...........
        ......fddbf............fbdbf...........fbdbf......fbddf...........
        ......ffff..............fff.............fff........fff............
        ..................................................................
        `)
    game.setDialogTextColor(4)
    game.showLongText("Level 3: The Lava Fields", DialogLayout.Top)
    game.showLongText("The turtle needs you...", DialogLayout.Full)
    Turtle = sprites.create(img`
        .........................
        .........................
        ........fff..............
        ......ff6f6ff............
        .....f666666ff...........
        ....f666f666f7f..........
        ...f666fdf6fdf7ff........
        ..fdf6fddf6fddf6f........
        .fdddf6fff66ff666ffff....
        .fddf66666666666f7777f...
        .f6f66ff6666ff6f771f77f..
        f6f66fddf66fddf777ff777f.
        6f6666fddf6fdf777777777f.
        fffff66ff666f77f7777fff..
        ..f77f66666ff777ffff77f..
        .f7777fffff7f7777f..ff...
        f7777f777777ff7777f......
        f777f.fffffff.f7777f.....
        .fff...........fffff.....
        .........................
        .........................
        .........................
        .........................
        .........................
        .........................
        `, SpriteKind.turtleNPC)
    tiles.placeOnTile(Turtle, tiles.getTileLocation(9, 6))
    Candle_1 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . . . f . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . f f f f f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f f f f f . . . . . 
        `, SpriteKind.Candle1)
    tiles.placeOnTile(Candle_1, tiles.getTileLocation(1, 1))
    Candle_2 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . . . f . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . f f f f f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f f f f f . . . . . 
        `, SpriteKind.Candle2)
    tiles.placeOnTile(Candle_2, tiles.getTileLocation(18, 1))
    Candle_3 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . . . f . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . f f f f f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f f f f f . . . . . 
        `, SpriteKind.Candle3)
    tiles.placeOnTile(Candle_3, tiles.getTileLocation(1, 10))
    Candle_4 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . . . f . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . f f f f f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f e e e f . . . . . 
        . . . . . . f f f f f . . . . . 
        `, SpriteKind.Candle4)
    tiles.placeOnTile(Candle_4, tiles.getTileLocation(18, 10))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.scroll2, function (sprite, otherSprite) {
    if (clue2Shown == false) {
        game.showLongText("Clue 2: The middle letter in the password is the start of the name of a part of speech used for description", DialogLayout.Full)
        clue2Shown = true
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    game.showLongText("Flame Core obtained!", DialogLayout.Top)
    game.showLongText("Go back to the phoenix and talk to her!", DialogLayout.Full)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(11, 6))
    Phoenix2 = sprites.create(img`
        .......fffff.............
        ......f22222ff...........
        .....ffffff244f..........
        ....f4422f42f24f.........
        ...f55f442f22f4f.........
        ..fbb51442f24ffff........
        ..fff5422f.f4f...........
        ..f..ff2f...f4...........
        ......f2f...2............
        ....ff222f...............
        ....f5525fff.............
        ...ff5555f42f............
        ..f2f4555f242f...........
        ..f2f4454f4242f..........
        ..f2f4444f2424f..........
        ..f22f44f22242f..........
        ...f2f44f22224f..........
        ...f2ffff22222f..........
        ...f22f22f224f...........
        ...f22f22f224f...........
        ....f2222f224f...........
        ....fff222ffff...........
        ......f2222222f..........
        ..5eefeffeeeeee5.........
        ..5eeee44eeeeef5.........
        `, SpriteKind.phoenixNPC2)
    tiles.placeOnTile(Phoenix2, tiles.getTileLocation(12, 6))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.phoenixNPC2, function (sprite, otherSprite) {
    otherSprite.sayText("Well done, brave camper!", 2000, true)
    pause(2000)
    otherSprite.sayText("The flame core has been returned...", 2000, true)
    pause(2000)
    otherSprite.sayText("I will now give you something special...", 2000, true)
    pause(2000)
    sprites.destroy(otherSprite)
    Lava_totem = sprites.create(img`
        ......fffffffffffff......
        .....f22bbb44242bb4f.....
        ....f22b2bbbbb2b22bbf....
        ....f22fffb4bbbfffbbf....
        ....f2bf55fbbbf55fbdf....
        ....f22bffb4bbbffbdbf....
        ....f2bbbbfffffbbbd2f....
        ....f22bbbbfffbbbbb2f....
        ....fbbbbfffffffbb22f....
        ....fbbbbf2d2ddfbb22f....
        .....fb4b44bbbbbb2df.....
        ......fffffffffffff......
        .....f222b2bbbbbbbbf.....
        ....f2244bbbdbbbbbdbf....
        ....f2b4ffbdddbffbddf....
        ....f24bbdfbdbfddfddf....
        ....f2bbbbdfffdbbddbf....
        ....fbbbbbbbbbbbbb2bf....
        .....ffbbfffffffbfff.....
        ......fbbbbfffbbbbf......
        ......fddffdddffddf......
        .....fffffffffffffff.....
        ....f4242444444bb222f....
        ....f224224442bb22bbf....
        ....fffffffffffffffff....
        `, SpriteKind.lavaTotem)
    music.stopAllSounds()
    tiles.placeOnTile(Lava_totem, tiles.getTileLocation(12, 6))
    Lava_totem.startEffect(effects.spray, 500)
    music.play(music.stringPlayable("E D G F B A C5 B ", 120), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.scroll3, function (sprite, otherSprite) {
    if (clue3Shown == false) {
        game.showLongText("The last letter of the password is the first letter of the name of the country with the largest population in Africa", DialogLayout.Full)
        clue3Shown = true
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sphinxNPC, function (sprite, otherSprite) {
    if (passwordSolved == false) {
        if ((clue1Shown && clue2Shown && clue3Shown) == true) {
            playerAnswer = game.askForString("Enter the password:")
        }
        if (playerAnswer == "Can" || playerAnswer == "CAN" || playerAnswer == "can") {
            game.showLongText("Correct! The last totem now belongs to you!", DialogLayout.Top)
            tiles.setCurrentTilemap(tilemap`level6`)
            Sand_totem = sprites.create(img`
                ......fffffffffffff......
                .....f55bbb44545bb4f.....
                ....f55b5bbbbb5b55bbf....
                ....f55fffb4bbbfffbbf....
                ....f5bf55fbbbf55fbdf....
                ....f55bffb4bbbffbdbf....
                ....f5bbbbfffffbbbd5f....
                ....f55bbbbfffbbbbb5f....
                ....fbbbbfffffffbb55f....
                ....fbbbbf5d5ddfbb55f....
                .....fb4b44bbbbbb5df.....
                ......fffffffffffff......
                .....f555b5bbbbbbbbf.....
                ....f5544bbbdbbbbbdbf....
                ....f5b4ffbdddbffbddf....
                ....f54bbdfbdbfddfddf....
                ....f5bbbbdfffdbbddbf....
                ....fbbbbbbbbbbbbb5bf....
                .....ffbbfffffffbfff.....
                ......fbbbbfffbbbbf......
                ......fddffdddffddf......
                .....fffffffffffffff.....
                ....f4545444444bb555f....
                ....f554554445bb55bbf....
                ....fffffffffffffffff....
                `, SpriteKind.sandTotem)
            tiles.placeOnTile(Sand_totem, tiles.getTileLocation(7, 7))
            Sand_totem.startEffect(effects.spray, 500)
            music.play(music.stringPlayable("E D G F B A C5 B ", 120), music.PlaybackMode.UntilDone)
        } else {
            game.showLongText("Wrong! Try again...", DialogLayout.Top)
            playerAnswer = game.askForString("Enter the password:")
        }
    }
})
sprites.onDestroyed(SpriteKind.sandTotem, function (sprite) {
    scene.setBackgroundColor(15)
    tiles.setCurrentTilemap(tilemap`level7`)
    music.stopAllSounds()
    sprites.destroyAllSpritesOfKind(SpriteKind.scroll1)
    sprites.destroyAllSpritesOfKind(SpriteKind.scroll2)
    sprites.destroyAllSpritesOfKind(SpriteKind.scroll3)
    sprites.destroyAllSpritesOfKind(SpriteKind.foxNPC)
    sprites.destroyAllSpritesOfKind(SpriteKind.sphinxNPC)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(7, 9))
    controller.moveSprite(playerSprite, 0, 0)
    game.showLongText("In this game, you've recieved:", DialogLayout.Top)
    game.showLongText("Forest totem", DialogLayout.Top)
    tiles.placeOnTile(Forest_totem, tiles.getTileLocation(2, 4))
    game.showLongText("Ice totem", DialogLayout.Top)
    tiles.placeOnTile(Ice_totem, tiles.getTileLocation(3, 4))
    game.showLongText("Lava totem", DialogLayout.Top)
    tiles.placeOnTile(Lava_totem, tiles.getTileLocation(4, 4))
    game.showLongText("And sand totem!", DialogLayout.Top)
    tiles.placeOnTile(Sand_totem, tiles.getTileLocation(5, 4))
    game.showLongText("And now, the animals want to see you in the camp!", DialogLayout.Top)
    scene.setBackgroundColor(7)
    tiles.setCurrentTilemap(tilemap`level12`)
    tiles.placeOnTile(playerSprite, tiles.getTileLocation(11, 7))
    controller.moveSprite(playerSprite, 100, 100)
    Owl_3 = sprites.create(img`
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
        `, SpriteKind.NPC3)
    Penguin3 = sprites.create(img`
        .........fffffff.........
        ........fffffffff........
        .......ff11fff11ff.......
        ......ff1111f1111ff......
        ......ff11f111f11ff......
        ......ff11f111f11ff......
        ......ff114444411ff......
        .......f111444111f.......
        ......fff1114111ff.......
        .....fffff11111ffff......
        ....fffff1111111fffff....
        ...fffff111111111fffff...
        ..fffff11111111111fffff..
        .fffff1111111111111fffff.
        ffffff1111111111111ffffff
        ffffff1111111111111ffffff
        fff.fff11111111111fff.fff
        ff..ffff111111111ffff..ff
        f...fffff1111111fffff...f
        .....fffff11111fffff.....
        ......fffffffffffff......
        ........fffffffff........
        ......f4444ff44444f......
        ....ff44444ff444444ff....
        ...f4444444..44444444f...
        `, SpriteKind.penguinNPC3)
    Phoenix_3 = sprites.create(img`
        ..........ffff...........
        .........f222fff.........
        .......ffffff224f........
        ......f4422f44f24f.......
        .....f55f4424f244f.......
        ....fbb514424f24ffff.....
        ....fff54422f.f4f........
        ....f..fff2f...f.........
        .........f2f.............
        .......ff222f............
        ......ff5525ffff.........
        .....f2f5555f424f........
        .....f2f4554f2424f.......
        .....f2f445f24242f.......
        .....f22f44f22224f.......
        .....f22fffff2222f.......
        ......f22f22f2224f.......
        ......f22f22f224f........
        .......ff2ff2224f........
        ........f222222ff........
        ........f22222222f.......
        .....5efeffeeeeeee5......
        .....5eeee44eeeeee5......
        ........f24422222f.......
        .........................
        `, SpriteKind.phoenixNPC3)
    Fox2 = sprites.create(img`
        .........................
        .....f........f..........
        ....f1f......f1f.........
        ....f14f.ff.f41f.........
        ....f144f44f441f.........
        ....f11f4444f11f.........
        ....f1f444444f1f.........
        .....f44f44f44f..........
        .....f44dffd44f..........
        ......f441144f...........
        .......f1111f............
        ........ffff.............
        .......f4114f............
        .......f4114f......fff...
        ......f411114f....fddf...
        ......f411114f....fddf...
        ......f441144f...fdddf...
        .....f44411444f..f4df....
        .....f44411444f.f44f.....
        .....f4f41144f4ff44f.....
        .....f4f44144f4f44f......
        .....f4f4f4f4f44fff......
        .....f4fcfcf4fff.........
        ....3fffffffff...........
        .........................
        `, SpriteKind.foxNPC2)
    tiles.placeOnTile(Owl_3, tiles.getTileLocation(14, 5))
    tiles.placeOnTile(Penguin3, tiles.getTileLocation(14, 6))
    tiles.placeOnTile(Phoenix_3, tiles.getTileLocation(14, 7))
    tiles.placeOnTile(Fox2, tiles.getTileLocation(14, 8))
    Owl_3.sayText("You helped me find my feather!", 2000, true)
    pause(2000)
    Penguin3.sayText("You helped me find my gem!", 2000, true)
    pause(2000)
    Phoenix_3.sayText("You helped me find my flame core!", 5000, true)
    pause(5000)
    Fox2.sayText("You helped me open the ancient gate!", 5000, true)
    pause(5000)
    Owl_3.sayText("And for that, we will give you...", 2000, true)
    pause(2000)
    Owl_3.sayText("The legendary totem!", 2000, true)
    pause(2000)
    Legendary_totem = sprites.create(img`
        . . . . . e e e e e e . . . . . 
        . . . . e 5 5 5 5 5 5 e . . . . 
        . . . . e 5 1 1 d d 5 e . . . . 
        . . . . e 4 4 d 5 4 4 e . . . . 
        . . . . e 1 7 5 5 1 7 e . . . . 
        . . . . e 7 6 1 d 7 6 e . . . . 
        . . . . e 4 5 d 5 d 4 e . . . . 
        . 4 4 4 4 e 4 5 5 4 e 4 4 4 4 . 
        . 4 d 5 e 5 5 4 4 d 4 e 5 d e . 
        . . e e 4 d 1 d 5 5 d 4 e e . . 
        . . . . e 5 5 4 4 4 4 e . . . . 
        . . . . e e e e e e e e . . . . 
        . . . . . e d 4 4 4 e . . . . . 
        . . . . . e d 4 4 4 e . . . . . 
        . . . . . e d 4 4 d e . . . . . 
        . . . . . . e e e e . . . . . . 
        `, SpriteKind.legendaryTotem)
    tiles.placeOnTile(Legendary_totem, tiles.getTileLocation(11, 7))
    music.play(music.stringPlayable("E D G F B A C5 B ", 120), music.PlaybackMode.UntilDone)
    game.showLongText("Take it!", DialogLayout.Top)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food2, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.ashes, 100)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    coinCount += 1
    game.showLongText(coinCount, DialogLayout.Top)
    if (coinCount == 4) {
        tiles.setTileAt(tiles.getTileLocation(23, 1), assets.tile`myTile31`)
        game.showLongText("The portal has opened! Make sure you have all the coins to proceed...", DialogLayout.Full)
    }
})
let Legendary_totem: Sprite = null
let Fox2: Sprite = null
let Phoenix_3: Sprite = null
let Penguin3: Sprite = null
let Owl_3: Sprite = null
let Sand_totem: Sprite = null
let playerAnswer = ""
let Lava_totem: Sprite = null
let Phoenix2: Sprite = null
let Turtle: Sprite = null
let Pheonix: Sprite = null
let Forest_totem: Sprite = null
let Sphinx: Sprite = null
let Scroll_3: Sprite = null
let Scroll_2: Sprite = null
let Scroll_1: Sprite = null
let Coin_4: Sprite = null
let Coin_3: Sprite = null
let Coin_2: Sprite = null
let Coin_1: Sprite = null
let Penguin: Sprite = null
let Ancient_gate: Sprite = null
let Penguin2: Sprite = null
let Ice_totem: Sprite = null
let shard4: Sprite = null
let shard3: Sprite = null
let shard2: Sprite = null
let shard1: Sprite = null
let Fox: Sprite = null
let Candle_4: Sprite = null
let Candle_3: Sprite = null
let Candle_2: Sprite = null
let Candle_1: Sprite = null
let Owl2: Sprite = null
let Hole: Sprite = null
let Mud_patch: Sprite = null
let Fire1: Sprite = null
let Spiderweb: Sprite = null
let Feather2: Sprite = null
let passwordSolved = false
let clue3Shown = false
let clue2Shown = false
let clue1Shown = false
let sunShardsCollected = 0
let talkedToTurtle = 0
let flameStep = 0
let hasGem = false
let coinCount = 0
let talkedToPenguin = 0
let talkedToOwlOnce = 0
let inventoryTotems = 0
let hasFeather = false
let playerSprite: Sprite = null
let penguinQuestDone = false
scene.setBackgroundColor(1)
let White2 = sprites.create(img`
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
    `, SpriteKind.White)
White2.sayText("Loading")
pause(2000)
White2.sayText("Loading.")
pause(2000)
White2.sayText("Loading..")
pause(2000)
White2.sayText("Loading...")
pause(2000)
sprites.destroyAllSpritesOfKind(SpriteKind.White)
music.play(music.stringPlayable("C D# F A G F D C ", 100), music.PlaybackMode.LoopingInBackground)
game.setDialogFrame(img`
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
    `)
game.setDialogTextColor(7)
game.showLongText("   Welcome to Camp Quest!  ", DialogLayout.Full)
game.showLongText("Every hundred years, the camp totems fall silent...", DialogLayout.Full)
game.showLongText("This summer, you, a brave camper, has been chosen to awaken them.", DialogLayout.Full)
game.showLongText("Your mission: Find the 4 ancient totems scattered across the land.", DialogLayout.Full)
game.showLongText("Solve puzzles, help forest spirits, and restore the balance.", DialogLayout.Full)
game.showLongText("The forest is waiting...", DialogLayout.Full)
game.showLongText("Press the up, down, left, and right buttons to move.", DialogLayout.Full)
music.stopAllSounds()
tiles.setCurrentTilemap(tilemap`level2`)
scene.setBackgroundColor(7)
music.play(music.stringPlayable("A C5 B A F F E D ", 127), music.PlaybackMode.LoopingInBackground)
game.showLongText("Level 1: The Forest Edge", DialogLayout.Top)
playerSprite = sprites.create(img`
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
    `, SpriteKind.Player)
controller.moveSprite(playerSprite)
scene.cameraFollowSprite(playerSprite)
let Owl = sprites.create(img`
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
    `, SpriteKind.NPC)
tiles.placeOnTile(Owl, tiles.getTileLocation(11, 11))
game.showLongText("The owl is waiting for you.... I wonder what she wants", DialogLayout.Full)
hasFeather = false
inventoryTotems = 0
talkedToOwlOnce = 0
talkedToPenguin = 0
coinCount = 0
hasGem = false
flameStep = 0
talkedToTurtle = 0
sunShardsCollected = 0
clue1Shown = false
clue2Shown = false
clue3Shown = false
passwordSolved = false
