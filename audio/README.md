# Audio (first pass)

Generated with ElevenLabs on 15 December 2026: original sound effects (`eleven_text_to_sound_v3`) and two original scores (`eleven_music_v2_5`). Nothing here is licensed stock.

- `sfx/` 30 effects: weapons, siege, ships, ambience loops (`*_loop`), battle cues (`cue_*`) and menu sounds (`ui_*`).
- `music/music_menu.mp3` title theme, 2:00, loops. Plays on the start screen.
- `music/music_battle.mp3` battle loop, 2:30. Not used until the battle screen exists.
- `manifest.json` maps each file to its prompt, ElevenLabs generation id and the alternate takes.

Each pick was chosen by measurement (loudness, leading silence, clipping), not by ear. One-shot effects had leading silence trimmed. To swap a take, open the ElevenLabs flow named in the manifest, download the alternate, replace the file and update its `generation_id`.

MP3 plays in every browser and imports into Unity as is (AudioClip; set loops on the AudioSource).
