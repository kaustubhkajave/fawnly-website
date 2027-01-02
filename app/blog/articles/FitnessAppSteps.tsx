import { PhoneMockup } from "../../components/PhoneMockup";
import { blogPostsBySlug } from "../../content/blogPosts";
import { ArticleShell, DownloadCallout } from "../shared";

const post = blogPostsBySlug["fitness-app-not-tracking-steps-without-apple-watch"];

export function FitnessAppStepsArticle() {
  return (
    <ArticleShell
      post={post}
      crumb="Fitness app without a watch"
      minutes={5}
      deck="Your iPhone counts steps on its own, but Apple’s Fitness app can still look empty when you don’t wear a watch. Usually it’s one setting, or the Move ring measuring something other than steps."
      answer={<><strong>The Fitness app can track steps without an Apple Watch.</strong> First open the Health app and look at Steps. If today’s steps are there, your iPhone is counting, and the problem is only in how Fitness shows them. If they’re missing, go to Settings → Privacy &amp; Security → Motion &amp; Fitness and turn on Fitness Tracking.</>}
    >
      <div className="prose blog-prose">
        <h2 id="what-you-get">What the Fitness app shows with only an iPhone</h2>
        <p>Since iOS 16, you can use the Fitness app without owning an Apple Watch. It just shows less:</p>
        <ul>
          <li><strong>Step Count and Step Distance:</strong> yes, from your iPhone’s motion sensors.</li>
          <li><strong>The red Move ring:</strong> yes, as an estimate of the active calories you’ve burned.</li>
          <li><strong>The green Exercise ring and blue Stand ring:</strong> no. Those need an Apple Watch.</li>
          <li><strong>Trends:</strong> only after 180 days of activity.</li>
        </ul>
        <p>Apple describes each part in its guide to <a href="https://support.apple.com/guide/iphone/see-your-activity-summary-iph4c34a8a95/ios">the Fitness activity summary</a>.</p>

        <h2 id="move-ring">Why the Move ring barely moves when you’ve walked a lot</h2>
        <p>The Move ring counts <strong>active calories, not steps</strong>. Without a watch, your iPhone estimates those calories from your steps, distance, and flights climbed. A few thousand easy steps may fill only a small part of the ring, especially if the Move goal is set high.</p>
        <p>So a nearly empty ring doesn’t mean your steps are lost. To check, scroll down on the Summary tab to Step Count.</p>

        <h2 id="fixes">Six fixes to try, in order</h2>
        <h3>1. Check Steps in the Health app</h3>
        <p>Open Health and search for “Steps.” This tells you which problem you have. If Health is empty too, go to fix 2. If Health has your steps, skip to fix 3.</p>

        <h3>2. Turn on Fitness Tracking</h3>
        <p>Go to <strong>Settings → Privacy &amp; Security → Motion &amp; Fitness</strong>. Turn on Fitness Tracking, and allow Health and any other apps listed there that you want to use motion data. Then walk for a few minutes with your phone in your pocket and check again.</p>

        <h3>3. Look for Step Count on the Summary tab</h3>
        <p>Recent versions of the Fitness app let you choose which cards appear. If you can’t find Step Count, scroll to the end of the Summary tab, look for the option to edit your summary, and add it.</p>

        <h3>4. Fill in your Health Details</h3>
        <p>Calorie estimates depend on your body measurements. In Fitness, tap your picture or initials, then <strong>Health Details</strong>, and check your age, sex, height, and weight.</p>

        <h3>5. Check for an old Apple Watch</h3>
        <p>Several people in Apple’s forums describe <a href="https://discussions.apple.com/thread/256251028">Fitness showing watch data but not phone steps</a> when a watch is paired but not worn, or after they stopped using one. In Health, open Steps, tap <strong>Data Sources &amp; Access</strong>, and make sure your iPhone is listed and turned on. If you’ve given up the watch for good, unpair it in the Watch app.</p>

        <h3>6. Restart and update</h3>
        <p>Restart your iPhone, then install any update under <strong>Settings → General → Software Update</strong>. If Health is still missing steps afterwards, work through our longer list of <a href="/blog/iphone-not-counting-steps/">fixes for an iPhone that isn’t counting steps</a>.</p>
      </div>

      <DownloadCallout post={post} eyebrow="No watch needed" title="Want steps, not rings?" body="Fawnly puts today’s step count and your own step goal front and center, read straight from Apple Health. It works with just an iPhone. Free, with no account and no ads." />

      <div className="prose blog-prose">
        <h2 id="move-goal">Set a Move goal that suits an iPhone</h2>
        <p>If you like the ring, give it a goal you can reach without a watch. In Fitness, tap the Activity rings, then <strong>Edit Goal</strong> next to Move. You can change it for today only or for every day. Apple has the full steps in <a href="https://support.apple.com/guide/iphone/adjust-your-activity-ring-goals-iph9a08e004e/ios">Adjust your Activity ring goals</a>.</p>

        <h2 id="steps-instead">If you’d rather follow steps</h2>
        <p>Apple’s rings were designed around the watch. If steps are the number you care about, it’s easier to use something that starts there. The Health app has the full record, and you can pin Steps to the top of its Summary.</p>
        <p><a href="/">Fawnly</a> is our own app, made for exactly this. It reads the same Apple Health steps and shows them as one large number with a step goal you choose. Its free widgets keep the count on your <a href="/blog/how-to-show-step-count-on-iphone-home-screen/">Home Screen</a> or <a href="/blog/how-to-show-steps-on-iphone-lock-screen/">Lock Screen</a>. Because it reads from Health, it can’t show steps your iPhone never recorded, so do fix 2 first if Health is empty.</p>
      </div>

      <figure className="blog-app-figure">
        <div className="post-cover"><PhoneMockup src={post.image} alt={post.imageAlt} /></div>
        <figcaption>Fawnly’s Home screen: today’s steps and a step goal, with no watch involved.</figcaption>
      </figure>

      <div className="prose blog-prose">
        <h2>Frequently asked questions</h2>
        <h3>Does Apple Fitness track steps without a watch?</h3>
        <p>Yes. The Fitness app on iPhone shows Step Count and Step Distance using the phone’s motion sensors, as long as you carry it.</p>

        <h3>Can I close the Exercise and Stand rings with only an iPhone?</h3>
        <p>No. Without an Apple Watch, the Fitness app shows only the Move ring.</p>

        <h3>Why does Health show steps when Fitness doesn’t?</h3>
        <p>Health is where your iPhone stores the steps. Fitness is a separate view that puts active calories first. Look for the Step Count card, then try fixes 3 and 5.</p>

        <h3>Do I need to start a workout for steps to count?</h3>
        <p>No. Your iPhone counts steps in the background whenever it’s with you.</p>
      </div>
    </ArticleShell>
  );
}
