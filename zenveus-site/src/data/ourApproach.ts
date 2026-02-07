export interface ApproachMessage {
  type: "normal" | "highlight" | "red";
  text: string;
}

export interface ApproachContent {
  title: string;
  subtitle: string;
  description: string;
  messages: ApproachMessage[];
  image: string;
}

export const ourApproach: ApproachContent = {
  title: "You’ve Arrived—Now Let’s Get Started!",
  subtitle: "We’re on a mission to simplify growth for business owners everywhere—making it faster, easier, and a whole lot more enjoyable!s",
  description:
    "We know the hurdles you’re up against, and we’re ready to help you tackle them. Let’s turn your vision into reality—minus the stress!",
  messages: [
    { type: "normal", text: "Howdy, Pal! 👋🏻" },
    { type: "normal", text: "We get it." },
    { type: "normal", text: "Growing a tech business? It’s like trying to solve a Rubik's Cube blindfolded. 🎲" },
    { type: "normal", text: "You’re stressing over where your next customer will come from." },
    { type: "normal", text: "Sleepless nights, right? 😣" },
    { type: "normal", text: "Feeling like a cat in a room full of rocking chairs." },
    { type: "normal", text: "Your hair? Probably looks like a horror movie! 😱" },
    { type: "normal", text: "And the noise?" },
    { type: "normal", text: "Let’s talk about that! " },
    { type: "highlight", text: "Should you dive into web apps? Build a mobile app? Tackle AWS Cloud? Or perfect that UI design?" },
    { type: "normal", text: "It’s a storm of ideas! Like running in circles on a racetrack! 🌀" },
    { type: "normal", text: "Instead of moving forward, you’re stuck in a maze. It’s overwhelming. It’s exhausting." },
    { type: "normal", text: "But here’s the good news: it doesn’t have to be this way." },
    { type: "normal", text: "You’re here because you want a change." },
    { type: "normal", text: "You want more." },
    { type: "red", text: "More efficiency. 💯" },
    { type: "red", text: "More innovation. 👾" },
    { type: "red", text: "More growth. 🚀" },
    { type: "red", text: "And More Money... 💸😜" },
    { type: "normal", text: "Let’s cut through the chaos. Together, we can simplify the journey." },
    { type: "highlight", text: "Your success starts with a single step." },
    { type: "normal", text: "Let us help you design and develop solutions that truly transform your business." },
    { type: "normal", text: "Ready to turn that stress into success?" },
    { type: "normal", text: "Let’s talk!" },
    { type: "normal", text: "*Cue the confetti!* 🎉" },
    { type: "red", text: "It’s time to make some magic happen!" },
  ],
  image: "/images/ourAproach/approach_illustration.png",
};
  