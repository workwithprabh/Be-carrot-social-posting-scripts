# Ek Seat (Dee Emm Mahindra, Christmas 2026), dealer version

- **Why:** the client asked for a more dealer-centric film (24 Dec 2026). The first version (Kabir writes to Santa) is in git at the commit "Ek Seat: hand on Kabir's shoulder instead of a raised thumb".
- **Script:** approved by the user, 24 Dec 2026. **Voice:** approved, 24 Dec 2026. **Film:** fourth cut, approved and posted 24 Dec 2026: https://www.instagram.com/reel/DhVoevHJRyL/ and https://www.facebook.com/reel/2073372686671862/
- **New part (user, 24 Dec 2026):** nothing showed Papa understanding before he went for the car. Now he does: three lines (`voice-papa.mp3`, 77 credits, same voice; the user's own idea, "the father understands why he's asking") and three pictures. The user said to go ahead after a rating and a quality check.
- **Story:** made up, not a real customer. Last year Kabir asked Santa for a seat for Dadi; this year he asks Dee Emm Mahindra.
- **Voice take:** ElevenLabs "Viraj - Rich, Confident and Expressive" `3AMU7jXQuQa3oRvRqUmb`, `eleven_v4`, 410 credits, 57.7 s (`voice.mp3`; `voice-listen.mp3` is the same take, louder).
- **Facts:** Scorpio-N and XUV 7XO have 6 or 7 seats (checked for reel DEM-2612-07). Phone 95995 58379 (`captions/STYLE.md`). Six showrooms (`statics/clients.json`). No price, offer or delivery promise.
- **Pictures:** in code only. The cars have no logo, model name or plate, and the end card says it is a cartoon car. The showroom is drawn after the photos on deeemmmahindra.com; the Mahindra logo (user, 24 Dec) is cut from the dealer's own file `statics/review_card/DEM_ice_black.png` into `mark.png` and `word.png`.
- **Make it:** from `story_kit/`: `node render.js "film.html?ek-seat" silent.mp4 89.83`, `python3 ek-seat/sound.py ek-seat/voice.mp3 mix.wav`, `bash pack.sh silent.mp4 mix.wav out.mp4`. The pauses between scenes are in `gaps.js` (film and sound both read it): the user found the 63 s cut abrupt (24 Dec), so scenes now breathe and fade into each other. Same voice take. Keep it under 90 s (Facebook reels through the API).

| Voice | Picture |
|---|---|
| Har bachcha Santa ko chitthi likhta hai. Kabir ne Dee Emm Mahindra ko likhi. | Kabir's hands and the letter, the showroom behind it |
| Papa nayi gaadi dekhne aaye the. Advisor ne poocha, "Family mein kitne log hain?" Papa bole, "Paanch." | Inside the showroom; Kabir stops smiling |
| Kabir ne chupchaap chitthi advisor ko de di. | The adviser reads it |
| Ghar pe Dadi ne hamesha ki tarah kaha, "Tum log jao. Mere ghutne mein dard hai." | Dadi at the door in summer, at Diwali, and now |
| Raat ko Papa ko Dadi ke palang ke neeche ek bag mila. Packed. | Papa's hands pull out the bag |
| Andar Kabir ki ek aur chitthi thi. Pichhle saal ki. | "Dear Santa, Dadi ke liye ek SEAT". Music stops, silence |
| Dadi ne chhupa di thi. Taaki Papa ko bura na lage ki gaadi mein sirf paanch seat hain. | Dadi asleep; the old car leaves without her |
| (no words) | The old car is gone and Dadi stands alone |
| Tab Papa samjhe, Kabir ek seat kyon maang raha tha. | Night: Papa on the edge of Dadi's bed with the letter, she sleeps beside him |
| "Paanch" bolte waqt woh Maa ko bhool gaye the. | The showroom again, pale: Papa says "Paanch", Kabir looks up at him; then Papa turns to Dadi |
| Subah bole, "Maa, aapke bina nayi gaadi nahi aayegi." | Papa holds Dadi's hand and says it himself; Kabir smiles between them; she cries, then smiles |
| Phir poori family Dee Emm Mahindra pahunchi. Advisor ne sabse pehle Dadi ko bithaya. Aur is baar Papa ne sahi gina. "Chhe." | The adviser helps Dadi in; Papa counts to six on Kabir's drawing |
| 25 December. Showroom ke bahar nayi gaadi ki pehli photo. Is baar photo mein Dadi bhi thi. | Kabir brings Dadi into the photo under the Mahindra board |
| Is Christmas, sabko saath le jaana. Dee Emm Mahindra ki taraf se, Merry Christmas! | The trip and the end card; then the letter taped to Dadi's seat |

**End card:** Scorpio-N | XUV 7XO, 6 aur 7 seater SUVs, Test drive book kijiye, 95995 58379, Gurgaon mein 6 showrooms
("Comment SEAT" was dropped because nobody confirmed that the team can reply on Christmas Day.)
