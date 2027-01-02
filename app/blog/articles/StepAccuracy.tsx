import { PhoneMockup } from "../../components/PhoneMockup";
import { blogPostsBySlug } from "../../content/blogPosts";
import { ArticleShell, DownloadCallout } from "../shared";

const post = blogPostsBySlug["how-accurate-is-iphone-step-counter"];

export function StepAccuracyArticle() {
  return (
    <ArticleShell
      post={post}
      crumb="Step accuracy"
      minutes={5}
      deck="An iPhone is a good step counter with one obvious weakness: it only counts the steps it goes along for. Here’s what researchers measured, and a two-minute way to check your own phone."
      answer={<><strong>Accurate enough to follow your habits, but it usually reads a little low.</strong> In a 2019 study of 54 adults, the iPhone’s Health app counted about 12% fewer steps a day than a pedometer worn all day. The gap was smaller for people who kept the phone in a pocket than for those who carried it in a bag.</>}
    >
      <div className="prose blog-prose">
        <h2 id="study">What the research found</h2>
        <p>Researchers in Japan asked 54 healthy adults to go about a normal week with their own iPhone and a pedometer, then compared the two.</p>
        <ul>
          <li><strong>iPhone:</strong> 9,253 steps a day on average.</li>
          <li><strong>Pedometer:</strong> 10,530 steps a day on average.</li>
          <li><strong>Difference:</strong> 1,277 steps, or about 12% fewer on the iPhone.</li>
        </ul>
        <p>That’s an average. For individual people the gap varied a lot, and some iPhones counted more than the pedometer.</p>

        <h3>Where people carried the phone mattered</h3>
        <p>People who kept their iPhone in a pocket came up about 790 steps a day short of the pedometer. People who carried it in a bag came up about 2,100 short.</p>

        <h3>So did how often they carried it</h3>
        <p>Those who almost always had their phone on them were about 930 steps short. Those who seldom did were about 3,000 short, though that group was small and the trend was only borderline.</p>

        <h3>Keep the limits in mind</h3>
        <p>This was a small group of fairly young, active people, and the phones ranged from the iPhone 5s to the iPhone 7. Newer iPhones may do better or worse. The lesson about carrying your phone still holds, because no phone can count a walk it wasn’t on.</p>

        <h2 id="test">Test your own iPhone in two minutes</h2>
        <ol>
          <li><strong>Open Health and note today’s Steps.</strong> Wait a moment so the total is current.</li>
          <li><strong>Put the phone where you normally carry it.</strong></li>
          <li><strong>Walk 200 steps</strong> at your usual pace, counting as you go.</li>
          <li><strong>Stand still for a minute,</strong> then open Health again. New steps can take a little while to appear.</li>
          <li><strong>Compare.</strong> Within 10 steps or so is a good result. Try again with the phone in your hand or bag to see the difference.</li>
        </ol>
        <p>One short walk can mislead you, so repeat it two or three times before drawing a conclusion.</p>
      </div>

      <DownloadCallout post={post} eyebrow="Patterns over perfection" title="One day can be off. Your week tells the truth." body="Fawnly shows your Apple Health steps day by day with your average and best day, so a single low count doesn’t throw you. Free for iPhone, no watch or account needed." />

      <div className="prose blog-prose">
        <h2 id="improve">How to get a more accurate count</h2>
        <ul>
          <li><strong>Use a pocket</strong> rather than a bag when you can.</li>
          <li><strong>Take the phone on short trips.</strong> The kitchen, the printer, and the mailbox add up over a day.</li>
          <li><strong>On a treadmill, keep it on you,</strong> not on the console.</li>
          <li><strong>With a stroller or shopping cart,</strong> keep the phone in your pocket and out of the cart.</li>
          <li><strong>Leave Fitness Tracking on</strong> under Settings → Privacy &amp; Security → Motion &amp; Fitness.</li>
        </ul>

        <h2 id="distance">Is the distance accurate too?</h2>
        <p>Treat distance more loosely than steps. For everyday movement, your iPhone has to estimate how far you went from how you moved, and everyone’s stride is different. If you want the distance of a particular walk, record it with GPS. Our guide to <a href="/blog/how-to-record-a-walk-on-iphone/">recording a walk on iPhone</a> shows how.</p>

        <h2 id="watch">Is an Apple Watch more accurate?</h2>
        <p>Its main advantage is simple: it stays on your wrist, so it catches the steps you take while your phone is on a desk. If you already carry your phone most of the day, you may not gain much. If you use both, Apple Health <a href="https://support.apple.com/en-us/108779">puts your sources in order of priority</a>, so overlapping steps aren’t counted twice.</p>

        <h2 id="does-it-matter">Does a 12% gap matter?</h2>
        <p>For building a walking habit, not much. If your phone reads a bit low, it reads a bit low every day, and you can still see whether this week beat last week. Set your goal from your own average, not from someone else’s number. We explain how in <a href="/blog/how-many-steps-a-day/">how many steps a day you really need</a>.</p>
      </div>

      <figure className="blog-app-figure">
        <div className="post-cover"><PhoneMockup src={post.image} alt={post.imageAlt} /></div>
        <figcaption>Fawnly’s Week history. Averages even out the days when your phone missed a few steps.</figcaption>
      </figure>

      <div className="prose blog-prose">
        <h2>Frequently asked questions</h2>
        <h3>How accurate are Apple Health steps without an Apple Watch?</h3>
        <p>Good enough to follow your own progress. In the study above, iPhones averaged about 12% below a pedometer in everyday use, mostly tied to where and how often people carried them.</p>

        <h3>Why is my iPhone counting too many steps?</h3>
        <p>Repeated movement that feels like walking can sometimes be counted. Also check <strong>Data Sources &amp; Access</strong> under Steps in Health, in case another app is adding its own steps.</p>

        <h3>Do step counter apps count differently from Apple Health?</h3>
        <p>Some do their own counting. Others, including Fawnly, read the total from Apple Health, so they’re as accurate as your iPhone and should match it after a refresh.</p>

        <h3>My count is far too low. What should I do?</h3>
        <p>A big gap is usually a setting rather than accuracy. Try our <a href="/blog/iphone-not-counting-steps/">nine fixes for an iPhone not counting steps</a>.</p>

        <h2 id="sources">Source</h2>
        <ul>
          <li>Amagasa S, et al. <a href="https://doi.org/10.2196/10418">How Well iPhones Measure Steps in Free-Living Conditions: Cross-Sectional Validation Study</a>. <em>JMIR mHealth and uHealth</em>, 2019.</li>
        </ul>
        <p>This article is general information, not medical advice.</p>
      </div>
    </ArticleShell>
  );
}
