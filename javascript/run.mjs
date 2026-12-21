// Scrapes an Instagram profile with profile stats + engagement rate and prints summary JSON.
// Usage: npm install apify-client && APIFY_TOKEN=your_token node javascript/run.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('miskic/instagram-posts-scraper').call({
    username: ['natgeo'],
    resultsLimit: 12,
    includeProfile: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
const profile = items.find((row) => row.rowType === 'profile');
const posts = items.filter((row) => row.rowType === 'post');

if (profile) {
    console.log('Profile:', JSON.stringify({
        username: profile.ownerUsername,
        followers: profile.followersCount,
        isProfessional: profile.isProfessional,
        engagementRate: profile.engagementRate,
    }));
}
for (const post of posts.slice(0, 5)) {
    console.log(JSON.stringify({
        type: post.type,
        takenAt: post.takenAt,
        likes: post.likes,
        plays: post.plays,
        url: post.url,
    }));
}
console.log(`${posts.length} posts fetched`);
