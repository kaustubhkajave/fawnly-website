import { blogPostsBySlug } from "../../content/blogPosts";
import { ArticleShell, DownloadCallout } from "../shared";

const post = blogPostsBySlug["does-iphone-count-steps-when-dead"];

export function PhoneOffStepsArticle() {
  return (
    <ArticleShell
      post={post}
      crumb="Steps when your iPhone is off"
      minutes={4}
      deck="Your battery ran out halfway through a long walk. Did those steps count? Here’s what’s known, including the old story that says they do."
      answer={<><strong>Don’t rely on it.</strong> Apple doesn’t say that an iPhone counts steps with a dead battery or while it’s switched off. The popular claim that it does comes from one person’s iPhone 5s in 2014. A locked iPhone is different: it keeps counting normally, and so does one in Airplane Mode or without a SIM.</>}
    >
      <div className="prose blog-prose">
        <h2 id="at-a-glance">When your iPhone counts steps, at a glance</h2>
        <ul>
          <li><strong>Locked, screen off:</strong> yes.</li>
          <li><strong>Airplane Mode, no signal, or no SIM:</strong> yes. Counting uses motion sensors, not a connection.</li>
          <li><strong>Low Power Mode:</strong> yes, though apps and widgets may take longer to show new steps.</li>
          <li><strong>Every app closed:</strong> yes. Your iPhone does the counting, not an app.</li>
          <li><strong>Battery dead:</strong> don’t rely on it.</li>
          <li><strong>Switched off:</strong> don’t rely on it.</li>
          <li><strong>Left at home:</strong> no.</li>
        </ul>

        <h2 id="the-story">Where the “dead iPhone” story comes from</h2>
        <p>In 2014, a student’s iPhone 5s ran out of battery on a trip abroad. After it was charged again, a step-counting app showed steps for the roughly four days the phone had been dead. The story spread quickly, and it’s still repeated as fact.</p>
        <p>One explanation offered at the time was that iPhones shut down before the battery is truly empty, which might leave just enough power for the small motion chip. The writer who suggested it called it speculation.</p>
        <p>Less often mentioned: according to <a href="https://www.cbsnews.com/news/iphone-5s-tracks-steps-taken-even-after-battery-dies">CBS News</a>, the same student later tested whether the chip counted steps while the phone was off, and it didn’t. Apple didn’t respond to the reporter’s questions. We haven’t found anything from Apple since that confirms it for any iPhone.</p>

        <h2 id="test">Want to test yours?</h2>
        <ol>
          <li>Open Health and note today’s Steps.</li>
          <li>Switch your iPhone off and walk 300 steps with it in your pocket.</li>
          <li>Stop walking, switch it on, and unlock it.</li>
          <li>Wait a few minutes without walking around, then check Steps again.</li>
        </ol>
        <p>This tests a phone you’ve switched off. One that shut down with a low battery could behave differently, so your result may not settle both cases.</p>

        <h2 id="add-steps">How to add the steps you missed</h2>
        <p>You can enter them yourself in Apple Health:</p>
        <ol>
          <li>Open <strong>Health</strong> and search for <strong>Steps</strong>.</li>
          <li>Tap <strong>Add Data</strong>.</li>
          <li>Enter the date, the time of your walk, and your best estimate of the steps.</li>
          <li>Save it.</li>
        </ol>
        <p>As a rough guide, a brisk 10-minute walk is often around 1,000 steps, and a mile is about 2,000 to 2,500. Set the time to when the phone was actually dead: Health gives <a href="https://support.apple.com/en-us/108779">manually entered data priority</a> over data from your devices.</p>
      </div>

      <DownloadCallout post={post} eyebrow="Steps at a glance" title="See your count before the battery goes." body="Fawnly’s free widgets show today’s Apple Health steps on your Home Screen and Lock Screen, so you always know where you stand. No account, no ads." />

      <div className="prose blog-prose">
        <h2 id="battery">Make the battery last for a long walk</h2>
        <ul>
          <li><strong>Turn on Low Power Mode</strong> before you leave, not at 5%.</li>
          <li><strong>Only record with GPS when you want the route.</strong> Daily step counting doesn’t need GPS, and GPS uses much more power.</li>
          <li><strong>Lock the screen.</strong> The display is one of the biggest drains.</li>
          <li><strong>Download music and maps first,</strong> so your phone isn’t hunting for a weak signal.</li>
          <li><strong>Pack a small power bank</strong> for all-day walks.</li>
        </ul>
        <p>If you wear an Apple Watch, it counts steps itself and syncs them to your iPhone once the phone is back on.</p>

        <h2>Frequently asked questions</h2>
        <h3>Does my iPhone count steps when it’s locked?</h3>
        <p>Yes. An app may need you to unlock the phone before it can read the newest steps, because iOS protects Health data while your iPhone is locked. The steps themselves are still recorded.</p>

        <h3>Does an iPhone count steps in Airplane Mode?</h3>
        <p>Yes. Step counting happens on the phone with its motion sensors and needs no internet or mobile signal.</p>

        <h3>Will my steps appear after I charge my iPhone?</h3>
        <p>Steps from before the battery died are saved and will still be there. Don’t expect steps from while it was dead.</p>

        <h3>My iPhone was on, but steps are still missing. Why?</h3>
        <p>That’s a different problem, usually a setting. Start with our <a href="/blog/iphone-not-counting-steps/">fixes for an iPhone not counting steps</a>.</p>
      </div>
    </ArticleShell>
  );
}
