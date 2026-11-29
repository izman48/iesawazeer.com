import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Working with me',
};

export default function WorkingWithMe() {
  return (
    <>
      <h1>How to work with me</h1>
      <p className="muted">
        Notes for anyone who works with me. This is personal and does not
        speak for any employer.
      </p>

      <h2>If you&apos;re sending me something</h2>
      <p>
        Put the ask in the first line. Tell me what you tried and where you
        got stuck. &quot;It&apos;s broken&quot; on its own gives me nothing
        to work with.
      </p>
      <p>
        Send me the rough draft early. A rough draft on day one is more
        useful to me than a polished version a week later that solves the
        wrong problem.
      </p>
      <p>
        Write it down if you can. A message or a PR comment is fine. I can
        search it later, and writing makes you think it through. If I&apos;m
        the one blocking you, ignore this and interrupt me.
      </p>

      <h2>If I&apos;m sending you something</h2>
      <p>
        Most of my questions come before I start, and this is also when I
        experiment. I want us to agree on what I&apos;m building before I
        build it. Once I start, I go quiet until there is something to show.
      </p>
      <p>
        When I hand something over, I&apos;ll say what I want from you. If I
        ask for a review early, I&apos;ll say if it&apos;s a sanity check or
        a full review. If I say nothing, I&apos;ve tested it myself and I
        want the full review.
      </p>
      <p>
        If I&apos;m slow to reply, I&apos;m probably heads-down. Nudge me if
        it&apos;s urgent.
      </p>

      <h2>How I think about the work</h2>
      <p>
        I question the problem a lot. I want to be sure that we solve the
        real problem, and that the solution is the best one for it. The only
        way I know to do that is to break the problem down and keep asking
        questions until I understand it. So bear with me :)
      </p>
      <p>
        I like distractions. When I find something new and interesting, I
        want to work on it, and that can become a lot of different things at
        once. I use a few techniques to stay focused and organised. If you
        see me drift, pull me back.
      </p>
      <p>
        I prefer to finish one part of a system well before I start the next.
        If a claim can be checked, I&apos;ll show the benchmark, test or
        graph.
      </p>

      <h2>Reach me</h2>
      <p>
        <strong>Discord:</strong> <code>izman48</code>. This is the fastest
        way to get my attention.
      </p>
    </>
  );
}
