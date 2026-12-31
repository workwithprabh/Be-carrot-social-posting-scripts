# Pehli chaabi (Mahindra Arav, New Year 2027)

**Posted, 31 Dec 2026, 7:54 pm IST:** Facebook only, at the user's yes ("Post all 4 on Facebook"): https://www.facebook.com/reel/1044928314756756/ . The user uploads to Instagram. Don't post it again.

**Status, 31 Dec 2026:** script approved (user: "Please go ahead with this. I like this story."). Voice recorded, film made. Replaces "Yahi horn chahiye" for New Year (user: "let's do something different").

**User's brief:** thank Gurgaon for believing in us; from one showroom to three showrooms and two service centres; every key handed over became part of our journey; 2027 brings new cars and new roads; "from our family to yours". An emotional version is welcome.

**Object:** the first key. First picture: held in trembling hands. Last picture: the same key on the showroom wall.

1. Pehli chaabi dete waqt, haath kaanp rahe the. Aapke nahi... humare.
2. Ek hi showroom tha. Aur ek hi sawaal. "Gurgaon hum pe bharosa karega?"
3. Phir aap aaye. Koi akele. Koi poore parivaar ke saath.
4. Har chaabi, hamare safar ka hissa bani.
5. Aur woh ek showroom... teen ho gaye. Do service centre bhi.
6. Chaabi humne di. Par darwaaze... aapne khole.
7. Thank you, Gurgaon. Hum pe bharosa karne ke liye.
8. 2027 mein, nayi gaadiyan, naye raaste. Aur hum, aapke saath.
9. Mahindra Arav parivaar se, aapke parivaar ko... Happy New Year!

**End:** only HAPPY NEW YEAR! and the showroom's own board, as the user asked for Dee Emm Mahindra.

**Voice:** ElevenLabs Aarohi `rqIg3iVrlZOAkxCMdelQ`, `eleven_v4`, one take, 41.36 s, 249 credits (10 left until 13 Jan 2027). Text:

```
[softly] पहली चाबी देते वक़्त, हाथ काँप रहे थे। [warmly] आपके नहीं... हमारे।
एक ही showroom था। और एक ही सवाल। "Gurgaon हम पे भरोसा करेगा?"
फिर आप आए। कोई अकेले। कोई पूरे परिवार के साथ।
हर चाबी, हमारे सफ़र का हिस्सा बनी।
और वो एक showroom... तीन हो गए। दो service centre भी।
[softly] चाबी हमने दी। पर दरवाज़े... आपने खोले।
[warmly] Thank you, Gurgaon. हम पे भरोसा करने के लिए।
दो हज़ार सत्ताईस में, नयी गाड़ियाँ, नए रास्ते। और हम, आपके साथ।
महिंद्रा आरव परिवार से, आपके परिवार को... Happy New Year!
```

**Sources:** one showroom to three, two service centres: the user, 31 Dec 2026. It fits `statics/clients.json` (Manesar, Sector 95, Sector 83; service in Sector 81A and Sector 83). The trembling hands are our storytelling: the client should be happy with that line. No price, offer or model.

## Film

`node render.js "film.html?pehli-chaabi" silent.mp4 51.9 30 4`, `python3 pehli-chaabi/sound.py pehli-chaabi/voice.mp3 mix.wav`, `bash pack.sh silent.mp4 mix.wav out.mp4`. Pen and watercolour (`ink.js`, `flat.js`); `world.js` also uses the SUV of `yahi-horn-chahiye`. The map is a drawing, not to scale, with no place names.

## Version 2 (31 Dec 2026)

- User: "in the text we are saying gurgaon but in the audio we are saying gurugram". The first place now says Gurgaon (`गुड़गाँव` in the voice text, never `गुरुग्राम` or "Gurgaon"); the second already did.
- The opening line is a clearer take, about 11 dB louder than before; "Chaabi humne di… aapne khole" is a little louder too.
- Real music and effects from ElevenLabs in `audio/` (user, 31 Dec 2026: "we have taken creator plan for eleven labs, please make a full use of it").
- The Mahindra Arav board is never cut at the edge (0:43 and the 2027 road).
