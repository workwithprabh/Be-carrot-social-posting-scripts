# Ek Dabba Extra (Mahindra Arav, Christmas 2026)

**Status, 24 Dec 2026:** approved and posted (v2, with Sector 95's right number 98734 35712): https://www.instagram.com/reel/DhVrFEQBj9g/ and https://www.facebook.com/reel/1179766324429970/. v1 had the old number 88601 03798; its Facebook post was deleted the same evening. Instagram refused four uploads and one by link, then took a 720p H.264 baseline file (`-profile:v baseline -level 3.1 -crf 30 -maxrate 600k -bufsize 1200k -g 30 -map_metadata -1 -b:a 96k -ar 48000`, 8 MB). That Instagram copy looked blurry to the user; Facebook has 1080p (45 MB), but Instagram refused 1080p at 45, 34 and 20 MB for all three clients, so 1080p goes up from the phone app.

## Script

1. 24 December. Raju ki gaadi mein chaalees gift the. Par dabbe... iktaalees.
2. Har saal woh colony ke bachchon ke gift khud pahunchata tha. Raat aath baje tak. Par is baar, ek dabbe pe naam nahi tha.
3. Har ghar mein bachche chillaate, "Santa aa gaye!" Raju bas muskura deta.
4. Subah uski beti Guddi ne poocha tha, "Papa, Santa hamare ghar kyon nahi aate?" Raju bola tha, "Unki list lambi hai, beta."
5. Aath baj gaye. Chaalees gift pahunch gaye. Ek dabba bacha tha.
6. Dukaan wale bole, "Humne toh chaalees hi diye the."
7. Tab Raju ko yaad aaya. Subah gaadi service ke liye Mahindra Arav gayi thi.
8. Usne phone kiya. Advisor bola, "Sir, ghar jaake kholiye."
9. Raju ne socha, Guddi ke liye hoga. Par andar ek badi si Santa cap thi. Aur Guddi ki drawing.
10. Drawing gaadi ke dashboard pe lagi thi. Advisor ne dekh li thi. Usme Santa... Raju tha.
11. Sabko gift dete dete, Raju khud ko bhool gaya tha.
12. Guddi ne Papa ko cap pehnayi. Boli, "Dekha? Santa toh hamare ghar roz aate hain."
13. Is Christmas, unhe thank you bolna, jo sabke liye gaadi chalaate hain. Mahindra Arav ki taraf se, Merry Christmas!

**End card:** "SUV ki test drive book kijiye", Manesar 88600 86639, Sector 95 98734 35712, "Cartoon car. Asli gaadi alag dikhti hai." No price or offer.

## Sources and rules

- Numbers: `captions/STYLE.md` and the end card of the client's own reels.
- Building and workshop: drawn after the client's reels "Arav Mahindra Nov Reel 5" and "Nov Reel 6" in Drive. Logo: the client's file in Drive, turned white (`logo.png`).
- The story is made up. The SUV has no badge, model name or plate. Raju is parked when he uses the phone; seat belts on.
- User: "Make it around personal vehicle only not around CV" (24 Dec 2026), so no pickup.

## Voice

ElevenLabs Viraj, `eleven_v4`, 79.7 s, 562 credits. `voice.mp3` is the take, `voice-listen.mp3` the same take louder.

## Stills

`node render.js "film.html?ek-dabba-extra/stills" <folder> --at 0.5 1.5 2.5`

## Film

`node render.js "film.html?ek-dabba-extra" silent.mp4 88.3 30 4`, `python3 ek-dabba-extra/sound.py ek-dabba-extra/voice.mp3 mix.wav`, `bash pack.sh silent.mp4 mix.wav out.mp4`.

Clue for the second viewing: in the evening only tape and torn corners are left on the dashboard, because the advisor put the drawing in the box that morning.
