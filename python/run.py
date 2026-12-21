# Scrapes public Instagram Reels for a hashtag with speech-to-text transcripts and saves instagram_reels.csv.
# Usage: pip install "apify-client>=3" && APIFY_TOKEN=your_token python python/run.py
import csv
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("miskic/instagram-posts-scraper").call(run_input={
    "hashtags": ["coffee"],
    "hashtagMediaType": "reels",
    "resultsLimit": 10,
    "includeTranscript": True,
})

posts = [row for row in client.dataset(run.default_dataset_id).iterate_items() if row.get("rowType") == "post"]
fields = [
    "ownerUsername", "type", "takenAt", "likes", "comments", "plays",
    "caption", "transcript", "url",
]
with open("instagram_reels.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
    writer.writeheader()
    writer.writerows(posts)

print(f"Saved {len(posts)} reels to instagram_reels.csv")
