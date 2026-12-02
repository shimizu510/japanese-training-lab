# Japanese Training Lab

A diagnostic-led Japanese learning site created by Yuji Shimizu. The current foundation includes a starting assessment, a structured course map, a Hiragana learning page, Unity WebGL training, and a route into DraMap for iOS.

The public website is deployed from `dist/` with GitHub Pages.

## Community boards

The landing page links to `dist/community/`. Share `community/?board=ideas` from TikTok to open the LIVE ideas board directly. The other boards use `chat` and `japanese`. The Japanese board's language guideline is displayed with the writing prompt.

Before publishing the Pages change, deploy the `communityPosts` index in the parent workspace and wait for it to finish building. Deploy the `learningCommunity` HTTPS function from the `functions-comments` codebase to the Firebase project already used by the site.

In the Firestore console, review `learningCommunity/{board}/communityPosts` for posts with `needsReview: true`. Each post's `reports` subcollection records the selected reasons. Set `visible: false` to remove a post from public reads immediately, and set `needsReview: false` after reviewing it. Three distinct reports also hide a post. To restore an incorrectly hidden post, set `visible: true`, `reportCount: 0`, and `needsReview: false`.
