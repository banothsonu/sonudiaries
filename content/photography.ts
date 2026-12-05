// Photography: selected posts from Instagram (@sonudiaries).
// Each post is embedded with Instagram's official embed, so the photo and its
// original caption stay in sync with Instagram.
// To add a post: copy its link from Instagram (… → Copy link) and add an entry.

export type InstagramPost = {
  url: string; // https://www.instagram.com/p/… or /reel/…
  title: string;
  location: string;
  caption: string; // a short note shown under the embed
};

export const instagramPosts: InstagramPost[] = [
  {
    url: "https://www.instagram.com/p/DgHf64LkdIT/",
    title: "Banaras travel diaries",
    location: "Varanasi, Uttar Pradesh",
    caption: "Ghats, Kashi Vishwanath and the evening Ganga Aarti in the spiritual heart of India.",
  },
  {
    url: "https://www.instagram.com/p/Dfmb7DsE3rl/",
    title: "Ganga Aarti at Triveni Ghat",
    location: "Rishikesh, Uttarakhand",
    caption: "Lamps, chants and the river at dusk. Har Har Gange.",
  },
  {
    url: "https://www.instagram.com/p/DeuetGwE-ny/",
    title: "Clouds over the ridge",
    location: "In the mountains",
    caption: "Fog, mountains and that last blue light before night.",
  },
  {
    url: "https://www.instagram.com/reel/DUTqIrtkzuN/",
    title: "The road to Medaram",
    location: "Hyderabad to Medaram, Telangana",
    caption: "When Sammakka Sarakka calls, you don't plan, you just start. Every mile is faith.",
  },
  {
    url: "https://www.instagram.com/p/DRNZleLk7lc/",
    title: "Hoysala stone carvings",
    location: "Karnataka",
    caption: "A star-shaped base and sculpture carved with Shilpa Shastra precision.",
  },
  {
    url: "https://www.instagram.com/reel/DCtx-gBTfS1/",
    title: "Dev Deepawali fireworks",
    location: "Varanasi, Uttar Pradesh",
    caption: "India's biggest fireworks show, lighting up the ghats of Kashi.",
  },
  {
    url: "https://www.instagram.com/reel/DCqUFEDzg3N/",
    title: "Ganga Aarti at Assi Ghat",
    location: "Varanasi, Uttar Pradesh",
    caption: "Blessed to witness the aarti on the night of Dev Deepawali.",
  },
  {
    url: "https://www.instagram.com/p/DEPO8SHNPKG/",
    title: "Banaras · Varanasi · Kashi",
    location: "Varanasi, Uttar Pradesh",
    caption: "City of moksha, city of lights, city of temples: the eternal city.",
  },
  {
    url: "https://www.instagram.com/reel/DBb5-zSPy9u/",
    title: "Monsoon at Harishchandragad",
    location: "Maharashtra",
    caption: "Lost in the monsoon magic: waterfalls, green slopes and a solo trek.",
  },
];
