import frontendImage from "./assets/frontend.png";
import reactImage from "./assets/react.svg";
import layersImage from "./assets/hero.png";

export const blogPosts = [
  {
    slug: "reusable-react-components",
    image: reactImage,
    category: "SAMPLE / REACT",
    title: "Building interfaces with reusable pieces",
    summary:
      "A few thoughts on keeping components focused as a project grows.",
    content: [
      "Reusable components are most useful when they remove repeated decisions, not simply repeated lines of markup. A clear purpose and a small set of well-named props make a component easier to reuse and maintain.",
      "Start by identifying a real pattern in the interface. Keep state close to where it is used, make the component responsible for one visual or behavioral concern, and only add configuration when a second use case needs it.",
      "This keeps a component library flexible without turning every component into a collection of special cases.",
    ],
  },
  {
    slug: "polished-portfolio-details",
    image: frontendImage,
    category: "SAMPLE / DESIGN",
    title: "Small details that make a portfolio feel polished",
    summary:
      "Spacing, typography, and interaction choices that bring a page together.",
    content: [
      "A polished page is usually the result of consistent small decisions. Repeating a spacing scale, keeping text widths comfortable, and giving headings a clear hierarchy help visitors understand a page at a glance.",
      "Interactions matter too. Links should look interactive, keyboard focus should be easy to see, and motion should support the experience rather than distract from it.",
      "Reviewing a page at mobile sizes often reveals the details that need the most attention: crowded navigation, overly long lines, and buttons that are difficult to tap.",
    ],
  },
  {
    slug: "full-stack-project-lessons",
    image: layersImage,
    category: "SAMPLE / PROJECT NOTES",
    title: "Lessons from building a full-stack app",
    summary:
      "What to consider when connecting a React interface to APIs and persistent data.",
    content: [
      "A full-stack feature is a chain of responsibilities: the interface collects input, the API validates it, and the database stores it consistently. Thinking through that path before coding helps expose missing states and unclear assumptions.",
      "Useful details include clear loading and error feedback, server-side validation, and authorization checks at the API boundary. These protections keep the experience understandable while preventing the interface from being the only line of defense.",
      "Building one complete flow at a time—from form submission to persisted data—makes it easier to test the integration and refine the design as the application grows.",
    ],
  },
  {
    slug: "debugging-layout-one-step-at-a-time",
    image: frontendImage,
    category: "SAMPLE / CSS",
    title: "Debugging layout one step at a time",
    summary:
      "A calm, repeatable approach to tracking down unexpected spacing and overflow.",
    content: [
      "When a layout looks wrong, change one thing at a time. Inspect the element's box model, check its parent constraints, and temporarily outline nearby elements to see where the extra space appears.",
      "Responsive issues often come from a fixed width or an item that refuses to shrink. Grid and flex children may need min-width: 0, while images usually need max-width: 100% to stay inside their container.",
      "Once the cause is clear, remove temporary debugging styles and test the fix at more than one viewport width.",
    ],
  },
  {
    slug: "designing-clear-loading-states",
    image: layersImage,
    category: "SAMPLE / UI",
    title: "Designing clear loading states",
    summary:
      "Small signals can make waiting feel more predictable and less confusing.",
    content: [
      "A loading state should tell people that their action was received and that work is in progress. For a short wait, a simple inline indicator is often enough; longer operations may benefit from a clear progress message.",
      "Keep the surrounding layout stable when possible. Reserving space for the result avoids jumps, and disabling a repeated-submit action helps prevent accidental duplicates.",
      "A useful loading state is paired with an error state too, so users know what happened if the request cannot complete.",
    ],
  },
  {
    slug: "learning-tools-through-small-experiments",
    image: reactImage,
    category: "SAMPLE / LEARNING",
    title: "Learning a new tool through small experiments",
    summary:
      "Tiny prototypes make unfamiliar APIs easier to explore without risking a whole project.",
    content: [
      "A small experiment gives one question a clear answer. Try a minimal example, change one variable, and observe the result before adding it to a larger application.",
      "Keep notes on the behavior that surprised you and the smallest working configuration. Those notes turn trial and error into a reference you can use later.",
      "Once the core idea is understood, bring it into the project with a narrow change and verify the feature in its real context.",
    ],
  },
  {
    slug: "choosing-meaningful-interface-details",
    image: frontendImage,
    category: "SAMPLE / DESIGN",
    title: "Choosing meaningful interface details",
    summary:
      "A practical reminder to make visual choices support the content and the task.",
    content: [
      "Decorative details work best when they reinforce hierarchy instead of competing with it. Contrast can draw attention to the main action, while consistent spacing helps related information feel connected.",
      "Before adding another effect, check whether the page already communicates what matters. A clear label or a better-aligned element can be more useful than extra animation.",
      "The final check is to try the interface with a keyboard and on a small screen. Good visual polish should not make either experience harder.",
    ],
  },
];
