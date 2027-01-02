import { blogPostsBySlug } from "../../content/blogPosts";
import { ArticleShell, DownloadCallout } from "../shared";

const post = blogPostsBySlug["how-to-show-steps-on-iphone-lock-screen"];

const stages = [
  ["asleep", "Early in the day, the fawn is still asleep.", "Fawnly Lock Screen widgets at 320 steps, with the fawn asleep"],
  ["walking", "As your steps add up, it starts walking toward the flag.", "Fawnly Lock Screen widgets at 3,640 steps, 36% of the goal, with the fawn walking"],
  ["goal", "Meet your goal and it reaches the flag.", "Fawnly Lock Screen widgets at 10,240 steps, with the fawn at the goal flag"],
];

export function LockScreenStepsArticle() {
  return (
    <ArticleShell
      post={post}
      crumb="Lock Screen steps"
      minutes={4}
      deck="The Lock Screen is the easiest place to check your steps: no unlocking, no opening an app. Here’s how to put today’s count there for free, without an Apple Watch."
      answer={<><strong>Add a step widget below the clock.</strong> Install Fawnly and let it read Steps from Apple Health. Then touch and hold your Lock Screen, tap Customize, choose Lock Screen, tap the area below the clock, and pick Fawnly. The widgets are free and need iOS 17 or later.</>}
    >
      <figure className="blog-app-figure">
        <img className="blog-lock" src="/images/lock/walking.webp" width={800} height={420} fetchPriority="high" alt="Fawnly Lock Screen widgets showing 3,640 steps and 36% of the daily goal, with a small fawn walking toward a flag" />
        <figcaption>Fawnly’s wide and round Lock Screen widgets, partway through the day.</figcaption>
      </figure>

      <DownloadCallout post={post} eyebrow="Free Lock Screen widget" title="Your steps, before you even unlock." body="Download Fawnly, connect Apple Health, and add the widget. No account, no ads, and no Plus subscription needed for Lock Screen widgets." />

      <div className="prose blog-prose">
        <h2 id="connect">1. Connect Apple Health</h2>
        <p>Open Fawnly and follow the setup. When iOS asks, allow it to read <strong>Steps</strong>. Check that today’s count appears in the app before you add the widget.</p>

        <h2 id="add">2. Add the widget to your Lock Screen</h2>
        <ol>
          <li><strong>Wake and unlock your iPhone,</strong> but stay on the Lock Screen.</li>
          <li><strong>Touch and hold the Lock Screen</strong> until Customize appears, then tap it.</li>
          <li><strong>Choose Lock Screen,</strong> not Home Screen.</li>
          <li><strong>Tap the widget area below the clock.</strong> If it’s full, remove a widget to make room.</li>
          <li><strong>Find Fawnly</strong> in the list and tap the widget you want.</li>
          <li><strong>Tap Done.</strong></li>
        </ol>
        <p>Apple covers moving and removing widgets in <a href="https://support.apple.com/en-us/118610">its widget guide</a>.</p>

        <h2 id="sizes">3. Pick a size</h2>
        <ul>
          <li><strong>Wide:</strong> your full step count, goal percentage, and a fawn walking toward a flag.</li>
          <li><strong>Round:</strong> a shorter count inside a ring that fills as you near your goal. It leaves room for other widgets.</li>
          <li><strong>Above the clock:</strong> your steps as one short line of text.</li>
        </ul>
        <p>Prefer something plainer? While customizing, tap the widget and choose <strong>Simple</strong> for a ring and bar with no fawn.</p>

        <h2 id="through-the-day">What you’ll see through the day</h2>
      </div>

      {stages.map(([file, caption, alt]) => (
        <figure className="blog-app-figure blog-lock-stage" key={file}>
          <img className="blog-lock" src={`/images/lock/${file}.webp`} width={800} height={420} loading="lazy" decoding="async" alt={alt} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}

      <div className="prose blog-prose">
        <h2 id="fix">If the widget is missing, blank, or behind</h2>
        <h3>Fawnly isn’t in the widget list</h3>
        <p>Open the app once and finish setup, then look again. Fawnly’s widgets need iOS 17 or later; the app itself runs on iOS 16.4, but widgets won’t be offered there.</p>

        <h3>It doesn’t show any steps</h3>
        <p>In Health, tap your profile picture, then <strong>Apps</strong>, then Fawnly, and turn on Steps. If Health has no steps either, see <a href="/blog/iphone-not-counting-steps/">why your iPhone may not be counting steps</a>.</p>

        <h3>The number is a little old</h3>
        <p>That’s normal. iOS decides when widgets refresh, and it protects Health data while your iPhone is locked, so the widget can show its last saved count until you unlock. Opening Fawnly brings it up to date.</p>

        <h2 id="home-or-lock">Lock Screen or Home Screen?</h2>
        <p>The Lock Screen is best for a quick check. The Home Screen has room for more, such as distance and calories. You can use both, and both are free. Here’s how to <a href="/blog/how-to-show-step-count-on-iphone-home-screen/">show your step count on the Home Screen</a>.</p>

        <h2>Frequently asked questions</h2>
        <h3>Do I need an Apple Watch?</h3>
        <p>No. Your <a href="/blog/how-to-track-steps-on-iphone-without-apple-watch/">iPhone counts steps on its own</a> while you carry it.</p>

        <h3>Is the Lock Screen widget really free?</h3>
        <p>Yes. Fawnly Plus is an optional subscription for extras such as more themes and longer history. Lock Screen widgets aren’t part of it.</p>

        <h3>Can other people see my steps?</h3>
        <p>Anyone who can see your Lock Screen can see the widget. If you’d rather keep the count to yourself, use the Home Screen widget, which only appears once the phone is unlocked.</p>

        <h3>Is this the same as a Live Activity?</h3>
        <p>No. A widget stays on your Lock Screen all day. A Live Activity appears only while something is happening, such as when you <a href="/blog/how-to-record-a-walk-on-iphone/">record a walk</a>.</p>
      </div>
    </ArticleShell>
  );
}
