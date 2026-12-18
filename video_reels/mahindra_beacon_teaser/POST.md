# Mahindra BEACON teaser (official Mahindra video, uploaded by the user 18 Dec 2026)

Instagram only, Arav (AM) and Dee Emm Mahindra (DEM). No boost. Post only after the user's yes on this batch.
Run in a session on the "Be Carrot Social Posting & Scripts" environment (it has the Meta tokens).

    D=video_reels/mahindra_beacon_teaser
    python scripts/check_reposts.py AM  $D/beacon_teaser_720.mp4
    python scripts/check_reposts.py DEM $D/beacon_teaser_720.mp4
    python scripts/publish_reel.py --video $D/beacon_teaser_720.mp4 --caption-file $D/caption_AM.txt \
        --token-env META_SYSTEM_USER_TOKEN --system-user --ig-user 17841457116100505 --page-id 111768271764481 \
        --cover-file $D/cover.jpg --platforms ig
    python scripts/publish_reel.py --video $D/beacon_teaser_720.mp4 --caption-file $D/caption_DEM.txt \
        --token-env META_PAGE_TOKEN_DEM --ig-user 17841415265612306 --page-id 1143134585858524 \
        --cover-file $D/cover.jpg --platforms ig

Video: the 848x478 teaser scaled to 720 wide and centred on black at 720x1280 (crf 28, 600 KB). Cover: the BEACON badge frame at 14 s.
