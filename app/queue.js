/* ============================================================
   THE QUEUE
   Claude edits this list during your weekly setup in chat and
   publishes it; the app picks it up the next time you open it.
   Episodes play top to bottom. Your progress is saved on each
   device by episode id, so updating this file keeps your place.
   ============================================================ */
const QUEUE = [
  /* One-off requests. next: true plays it right after the episode in progress. */
  { id: "rfn-sam-emadi", show: "Room for Nuance", title: "The Sam Emadi Interview", minutes: 101, next: true,
    audio: "https://mcdn.podbean.com/mf/web/j8vbiqwwrzdgx7h2/sam_podbeana7k18.mp3" },

  /* Carried over from the laptop player on Dec 2: its unfinished episodes, in order.
     The Oct 23 list is all finished or skipped. "auto: true" means it counts toward
     its show's "keep" limit below, the same as on the laptop. */
  { id: "auto-torfm32beccbfdca54ed1mp3", show: "Pastors Talk", title: "On a Radical Conversion with Mez McConnell (Ep. 347)", minutes: 39, auto: true,
    audio: "https://media.transistor.fm/32beccbf/dca54ed1.mp3" },
  { id: "auto-c4fb4be7bf91a7f5471cemp3", show: "The Tim Ferriss Show", title: "Lucky #888 — My Tour of Designing Luck in China, Japan, and Korea", minutes: 30, auto: true,
    audio: "https://rss.art19.com/episodes/07d7a417-7e0c-4fb4-be7b-f91a7f5471ce.mp3" },
  { id: "auto-tedaneforpodbean9lypwmp3", show: "Room for Nuance", title: "10 Preaching Tips - Dane Ortlund - Feed My Sheep Conference", minutes: 43, auto: true,
    audio: "https://mcdn.podbean.com/mf/web/fdprfuat36a9pvte/Dane_for_Podbean9lypw.mp3" },
  { id: "auto-8c15bfaudio128defaultmp3", show: "Hidden Brain", title: "Music and Your Mind", minutes: 93, auto: true,
    audio: "https://stitcher.simplecastaudio.com/df179a36-a022-41e3-bf7c-b7a4efc6f51e/episodes/6ea5177f-15f6-4533-97c4-0ad4388c15bf/audio/128/default.mp3" }
];

/* ============================================================
   FOLLOWED SHOWS
   Each time you open the player, it checks these shows and adds
   new episodes (released on or after "since") to the end of the queue.
   keep:       most unplayed episodes from this show at once
   maxMinutes: skip episodes longer than this (optional)
   When an episode is taken out of QUEUE above, move "since" past
   its release date so the show check doesn't add it back.
   ============================================================ */
const FOLLOW = [
  { show: "Planet Money", feed: "https://feeds.npr.org/510289/podcast.xml", since: "2026-10-21", keep: 2 },
  { show: "Hidden Brain", feed: "https://feeds.simplecast.com/kwWc0lhf", since: "2026-10-27", keep: 1 },
  { show: "Pastors Talk", feed: "https://feeds.transistor.fm/pastors-talk-a-podcast-by-9marks", since: "2026-10-23", keep: 1 },
  { show: "Room for Nuance", feed: "https://feed.podbean.com/roomfornuancepodcast/feed.xml", since: "2026-10-28", keep: 1 },
  { show: "Not Dead Yet", feed: "https://www.spreaker.com/show/6881632/episodes/feed", since: "2026-10-23", keep: 1 },
  { show: "The Tim Ferriss Show", feed: "https://rss.art19.com/tim-ferriss-show", since: "2026-10-23", keep: 1 }
];

/* ============================================================
   RESUME (optional)
   Starting positions, in seconds, for a device that has no saved
   place yet, e.g. carried over from another device.
   ============================================================ */
const RESUME = {
  "auto-torfm32beccbfdca54ed1mp3": 22   // where the laptop paused Pastors Talk Ep. 347
};
