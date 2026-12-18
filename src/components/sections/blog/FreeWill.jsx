import React from 'react';

// Originally published as an X Article (x.com/seifos), Oct 21, 2026.
const img = (name) => `/assets/blog/free-will/${name}`;

const Figure = ({ src, alt, caption }) => (
  <figure className="my-8">
    <img src={src} alt={alt} className="w-full h-auto border border-gray-200" loading="lazy" />
    {caption && <figcaption className="text-xs text-gray-500 mt-2 leading-relaxed">{caption}</figcaption>}
  </figure>
);

const Section = ({ title, children }) => (
  <div className="mb-12">
    <h2 className="text-3xl font-light text-black mb-6">{title}</h2>
    <div className="space-y-4 text-gray-700 leading-relaxed">{children}</div>
  </div>
);

export const FreeWill = () => {
  return (
    <>
      <section className="min-h-screen bg-white text-gray-700 pt-24 pb-32 px-8 md:px-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-black mb-4">What If Free Will Is Just Bad Optimization?</h1>
            <p className="text-sm text-gray-500 mb-4">October 21, 2026 · originally on <a href="https://x.com/seifos" target="_blank" rel="noreferrer">X</a></p>
            <p className="text-lg text-gray-600 leading-relaxed">A 150-year-old objection to the perfect life.</p>
          </div>

          <Figure src={img('cover.webp')} alt="A man resting his chin on his hand across a table from a pale, translucent AI figure in the same pose" />

          {/* Intro */}
          <div className="mb-12 space-y-4 text-gray-700 leading-relaxed">
            <p>
              Instead of studying for midterms, I'm deciding to try my hand at writing an essay. Maybe out of boredom, maybe out of wanting to actually use and engage my brain for the first time in a while without outsourcing some of my thinking to AI, but mostly to explore a concept that has been on my mind for about a year, since I read Notes from Underground by Dostoevsky.
            </p>
            <p>(And also to test out X Articles and use my subscription to its fullest.)</p>
          </div>

          <Section title="The Underground Man">
            <p className="text-sm text-gray-500">What if acting against our own interests is the only way to prove we're free?</p>
            <p>
              For anyone who hasn't read Notes from Underground, a little background will help. Its unnamed narrator, usually called the Underground Man, is isolated, bitter, and painfully self-conscious. The first part presents his arguments about human nature; the second recounts humiliating encounters from his past.
            </p>
            <p>
              What makes him interesting is that he recognizes and admits his own destructive behavior. The man suspects he has liver disease, yet refuses to seek medical help. Why? Simply out of spite and stubbornness. It's his attempt at lashing out at a society that has humiliated and degraded him for so long. He knows that he's only hurting himself, but insists that acting against his own best interests is proof of his complex consciousness and free will.
            </p>
            <p>
              He turns this contradiction into a broader objection: why assume that people will always choose what benefits them once they understand their interests? Someone might deliberately choose something foolish or harmful because choosing for themselves matters more to them than the benefit.
            </p>
            <blockquote className="border-l border-gray-300 pl-4 italic">
              <p>
                "But I repeat for the hundredth time, there is one case, one only, when man may consciously, purposely, desire what is injurious to himself, what is stupid, very stupid—simply in order to have the right to desire for himself even what is very stupid and not to be bound by an obligation to desire only what is sensible."
              </p>
              <p className="text-sm text-gray-500 not-italic">
                — Fyodor Dostoevsky, <a href="https://www.gutenberg.org/files/600/600-h/600-h.htm" target="_blank" rel="noreferrer">Notes from Underground, Part I, Chapter VIII</a>, translated by Constance Garnett.
              </p>
            </blockquote>
            <p>
              In his view, even a perfectly organized life could become intolerable if it left someone feeling like a predictable mechanism. They might wreck it simply to assert that they could.
            </p>
            <p>
              His own misery makes this argument uncomfortable. We can recognize the desire for freedom without being convinced that his rebellion has made him free.
            </p>
            <p>And this is where I think his argument becomes particularly interesting today.</p>
          </Section>

          <Section title="The Modern Connection — AI and the Optimized Life">
            <Figure
              src={img('circuit.webp')}
              alt="Drawing of a human head wired by circuitry to three brains and three bodies"
              caption="When everything can be optimized, what happens to the person making the decisions?"
            />
            <p>So now you're probably wondering why an AI engineer is writing an essay about deliberate self-sabotage and irrationality.</p>
            <p>
              Today, we have personal assistants that can plug into practically our entire digital ecosystem, gathering data from hundreds of sources, not only planning and recommending the best course of action, but increasingly acting on our behalf, often more efficiently than we could ourselves.
            </p>
            <p>
              You connect your WHOOP to assess your sleep score and heart rate patterns rather than just checking how your body feels when you wake up. You integrate Granola to record your meetings at work, plan your day in Notion, use Wispr Flow to dictate your thoughts, and send all of this data to your Obsidian graph so your agent can access it easily.
            </p>
            <p>You've engineered nearly every process in your day to be as efficient as possible.</p>
            <p>
              But we still have a long way to go. Your agent makes mistakes, hallucinates, sometimes misses a routine you've set, and most importantly, there are still plenty of things you're better at than it is.
            </p>
            <p>So let's imagine a (not so) distant theoretical future.</p>
            <p>In this future, AI assistants have come a long way. They no longer make mistakes. Ever.</p>
            <p>
              They plug into every piece of software, hardware, and even biological interface you could imagine interacting with on a day-to-day basis. Your agent can read your brain and treats your thoughts as raw data. It knows everything about you, has no intentions of making a profit, and has one goal and one goal only.
            </p>
            <p>To perfectly optimize your life.</p>
            <p>
              This agent knows you better than you know yourself. It makes a perfect career plan for you, one that you'll thrive in based on your skills and interests. It tells you whether the girl you swiped right on is your soulmate before you've even spoken a word to her. It knows which decisions will make you happier, healthier, wealthier, and more fulfilled.
            </p>
            <p>Every choice you have, it can make for you. And it is never wrong.</p>
            <p>At first, this sounds amazing. Why wouldn't you want something that could consistently make your life better?</p>
            <p>But suppose you disagree with it.</p>
            <p>
              You want to pursue a career it knows you'll be less successful in. You want to date someone it knows isn't right for you. You want to spend years building something it knows will fail.
            </p>
            <p>The assistant explains its reasoning, and you understand it. You know it's right.</p>
            <p>Would you still want the freedom to make the worse decision?</p>
            <p>And perhaps more importantly, if the assistant is always right, how long before you stop considering your own decisions at all?</p>
          </Section>

          <Section title="The Freedom to Disagree">
            <Figure
              src={img('drawing-hands.webp')}
              alt="M. C. Escher's Drawing Hands: two hands drawing each other"
              caption="If the right choice is already known, is there still a choice to make?"
            />
            <p>
              Imagine spending weeks trying to make a decision. You've thought through every possible outcome and settled on choice A.
            </p>
            <p>
              You share the situation with your parents, and they tell you B is better. Your partner agrees. So do your friends and coworkers. Even your professor can logically demonstrate why B is the better choice.
            </p>
            <p>You understand their reasoning. You know B is more likely to produce the outcome you want.</p>
            <p>But something about abandoning your original choice bothers you.</p>
            <p>Are you being irrational? Or is there something about making the decision yourself that their reasoning fails to account for?</p>
            <p>This is the tension that Dostoevsky's Underground Man forces us to confront.</p>
            <p>
              In his case, refusing medical treatment is clearly harmful. But his objection isn't really about medicine. It's about the assumption that once someone knows what's best for them, there's no longer any reason for them to choose otherwise.
            </p>
            <p>I don't think choosing the worse outcome automatically makes someone more free.</p>
            <p>
              In fact, if I reject the assistant's recommendation simply because it came from the assistant, my decision is still being driven by it. My rebellion is just another reaction to its influence.
            </p>
            <p>
              That's what makes the Underground Man's rebellion so difficult to defend. He can prove that he's willing to hurt himself, but has he proved that he's free?
            </p>
            <p>
              Equally, following a recommendation doesn't necessarily mean surrendering my freedom. I can consider its reasoning and decide that it's good. I can also choose to delegate a decision because I simply don't care enough about it to make it myself.
            </p>
            <p>And perhaps that's where the distinction lies.</p>
            <p>Not between making the right and wrong choice, or even between making a decision yourself and delegating it.</p>
            <p>But between exercising your own judgment and gradually losing the habit of doing so.</p>
          </Section>

          <Section title="When Advice Becomes Authority">
            <Figure
              src={img('mechanism.webp')}
              alt="Engraved portrait whose head opens into clockwork gears"
              caption="The machine doesn't need to take control. We might willingly hand it over."
            />
            <p>So what is the point of all this?</p>
            <p>
              Let's return to our perfectly optimized assistant. What kind of relationship would you be comfortable having with it? How much authority would you willingly give it over your life?
            </p>
            <p>I think these are questions worth asking now, because we aren't as far from this reality as we might think.</p>
            <p>
              Every day, millions of people use AI to help make decisions. Engineering decisions, career choices, personal problems, and increasingly decisions with consequences far beyond the individual using it.
            </p>
            <p>And I don't think there's anything inherently wrong with that.</p>
            <p>
              Seek knowledge. Ask questions. Delegate your research to AI without feeling guilty. I do all of these things myself, and I don't intend to stop.
            </p>
            <p>
              For a while, I thought the boundary was fairly simple: advice is fine, but action is where you draw the line. Once an AI starts choosing or acting on your behalf, that's when you need to ask whether it's doing something because you want it to, or simply because it's the optimal choice.
            </p>
            <p>But I'm not sure that distinction holds up.</p>
            <p>You can willingly delegate an action without losing your autonomy. And you can accept advice without ever really thinking about it.</p>
            <p>What troubles me is the possibility that, after enough correct recommendations, I've stopped considering them at all.</p>
            <p>The assistant's reliability could make asking what I actually want feel unnecessary.</p>
            <p>
              And I already catch myself moving in that direction. Sometimes I'll ask AI a question I could have figured out myself, not because I'm incapable of answering it, but because it's easier. Other times, I'll accept an answer without giving it much thought, simply because I've come to expect it to be right.
            </p>
            <p>None of these individual moments seems particularly significant. But I wonder what happens when they become the default.</p>
            <p>
              As AI continues to improve, and we move toward systems that could eventually outperform us across nearly every intellectual task (AGI), it becomes harder to justify disagreeing with them.
            </p>
            <p>Not because they force us to agree, but because we might no longer see a reason not to.</p>
            <p>And that's a much stranger problem than simply having a machine make decisions for us.</p>
            <p>If I know that following the assistant will produce a better outcome, what exactly am I preserving by insisting on making the decision myself?</p>
            <p>Maybe the answer is nothing. Maybe voluntarily delegating every decision to something that knows better is itself an exercise of freedom.</p>
            <p>But I can't quite convince myself of that.</p>
            <p>
              There seems to be something valuable about being able to say, "I understand that this would produce a better outcome, but making this particular decision myself matters to me."
            </p>
            <p>Even if I can't fully explain why.</p>
            <p>
              I'm not convinced Dostoevsky's Underground Man shows us how to live freely. But he does make it harder to assume that a life with better outcomes is necessarily a life we would experience as our own.
            </p>
          </Section>
        </div>
      </section>
    </>
  );
};

export default FreeWill;
