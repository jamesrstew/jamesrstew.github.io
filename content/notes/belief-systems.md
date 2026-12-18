---
title: Belief Systems
date: 2026-12-18
description: What I learned in the year I spent building a prediction markets company, and why I shut it down.
topic: building startups
---

When Taylor and I got married, a friend gave us several bottles of wine. He’d put a tag on each bottle telling us when to open it. One was for our fifth anniversary. One was for when we had our first child. And one was for when I opened my coffee shop.

I roast my own coffee and at the time it looked reasonably likely that I’d open a coffee shop. At least likely enough to warrant a bottle of wine.

We finally drank it the night we held a little funeral for my prediction markets company.

There were two of us in attendance. We had steak, opened the bottle and said some nice things about Belief Systems. I was surprised by how sad I was for the next few days, considering it was my idea to shut it down.

I’d been looking forward to opening that bottle for a long time.

---

About six weeks after our son Dex was born, I got laid off from Eigen Labs. I was furious. I gave Taylor what I imagine was a fairly exhausting speech about the quality of management at the startups I’d worked for and concluded by announcing that I was going to start my own company.

Then I went out and interviewed for a bunch of jobs.

I’d worked at three startups since leaving BlackRock. Typically I joined right after a big round of financing. The founders had spent months getting very good at explaining why the company was going to be worth a fortune, and now they were using a version of the same pitch to recruit me.

One reason I liked working at small companies was how much influence I had over what we built. I’d confused this a little with how much influence I had over what happened to me.

There were generally a handful of decisions that would determine the fate of the company, and in practice one guy got to make most of them. I’d gotten pretty tired of watching that guy make what I thought were bad decisions and then having to go home and explain the consequences to my wife.

I wanted to be the guy. If I screwed it up, at least I’d get to know exactly how.

I’ve listened to an embarrassing number of episodes of the Founders podcast. I have friends who’ve gone through Y Combinator and friends who invest in startups. For years I’d been in fairly close proximity to people doing something I badly wanted to do, and I’d wondered if I had it in me to do it myself.

The job search went better than any I’d had in my life. I took a job at SoFi that fall. Around the same time, I finally had an idea for a company that held my attention for more than a few weeks.

I remember being back in Tucson for a friend’s wedding and getting very excited about the idea of putting a bunch of bets in a vault.

---

At BlackRock I’d gotten to see up close what a good business it was to put a bunch of securities in a basket and make the basket easy to buy. I’d since spent several years working in crypto. Polymarket ran on a blockchain. Why couldn’t I put a basket of prediction market contracts in an on-chain vault and let people buy a piece of it?

Suppose you thought the world was getting considerably more dangerous and the markets hadn’t caught up yet. You might have no particular insight into which of half a dozen conflicts was going to escalate. You could buy a little exposure to all of them.

I got fairly far into building this. At one point Belief Systems had a system for taking deposits, issuing shares, handling redemptions and reconciling the books of a fund whose sole investor was me.

To run the fund I had to come up with rules for what went in the basket. I got increasingly interested in this part of the problem.

A contract on whether two countries will sign a ceasefire by Friday has a useful life of, at most, a few more days. Come Monday a portfolio manager might still be quite interested in what the market thinks about the likelihood of peace. And he might like to know how much that’s changed since last month, when an entirely different set of contracts was trading.

It occurred to me that the portfolio manager might be perfectly happy to pay for an index that tracked this and have no interest whatsoever in putting money in my vault.

Eventually I retired the fund and kept the indices.

![Line chart of the Belief Global Conflict Risk index from April to December 2026, falling sharply in May and marked with diamonds where the basket changed](/img/belief-systems/conflict-index.webp)

*CONFLICT, our global conflict index. The cliff in May is the ceasefire. Each diamond is a day we swapped out contracts that had run their course, so the line could keep going after the markets underneath it ended.*

I’d started looking at other financial markets for ideas about what to build. Equities had the S&P 500. Options prices gave us the VIX. In the bond market there were entire companies whose business was to tell you how likely you were to get paid back. What would the equivalents be for prediction markets?

We published indices on subjects ranging from global conflict to the pace of AI progress, first using markets on Polymarket and later Kalshi. We developed a measure of uncertainty called Belief Volatility and a system for assigning letter grades to markets based on their quality. I wrote a weekly newsletter called Base Case about what we were seeing in the data.

![Market Grades graphic: the Le Pen market lands in B+ and the Apple market lands in F, plotted over the distribution of every graded market](/img/belief-systems/market-grades.webp)

*Two markets trading at the same odds. A $1,000 trade cost about $1 over the price in one and about $42 in the other. The letter was shorthand for that.*

My idea of a really good job was to run a small research lab that got to figure this out.

For a while I had exactly that job. I’d get up around five, before Dex woke up, and work on whatever I found most interesting that morning.

Then I’d go to work at the job that paid me.

---

For the first several months practically everything that happened at Belief Systems happened within the four walls of our house.

Then I managed to get a reporter at Risk.net interested in what I was doing. When the piece came out I started hearing from venture capitalists, people in M&A and, to my great delight, people who’d spent their careers in the fairly obscure business of administering financial benchmarks.

One of them was Dan Berry, who lives in the UK.

Dan had spent decades selling the sorts of products I was trying to build. He understood almost immediately what I was up to and had a rather extensive mental inventory of the people who ought to know about it.

I’d get on a call with someone I’d been wanting to meet and discover that Dan had already given them a very favorable account of me. He seemed to take genuine pleasure in telling people about this smart guy he’d found in Oregon. It’s enormously helpful, when you’re a little uneasy about going around telling people how great you are, to have someone doing it for you in another time zone.

Through Dan I met the former CEO of S&P Dow Jones Indices, who became an advisor to Belief Systems. I still get a kick out of that. I’d spent a good deal of time trying to reverse engineer how a company like S&P would approach various problems. Now I could ask the guy who’d run it.

At one point I showed Dan my financial model. I’d worked out that we ought to be able to close about five deals in our first year. He thought that sounded reasonable. I can’t tell you how exciting it was to have someone who’d actually done this for a living look at my plans and think, yeah, we could probably do that.

Dan and I got to the point where I offered him a job running the commercial side of the business. There was something about our working relationship that meant a great deal to me and is a little embarrassing to admit. Here was a grown man who knew vastly more about this industry than I did, and he treated me like I was the CEO.

I’d ask him to do something and he’d go do it.

I could start a company, build a product, get people I admired excited about it and persuade a few of them to come work on it with me. I loved being the guy who got to do that.

<video class="wide" controls preload="none" poster="/img/belief-systems/launch-film-poster.jpg" src="/video/belief-systems-launch-film.mp4"></video>

*Our launch film. We never posted it. I'd planned to recut it for the day we closed our seed round.*

**A few observations**

There are a few things I learned in the year I spent building Belief Systems that I’d like to remember if I ever do this again.

**1. Having a competitor made me work harder.**

As far as I could tell, I’d been the first to market with independent benchmarks for prediction markets. I was quite proud of this. Then a competitor announced they’d raised money from a bunch of investors I admired.

I listened to the founder on a podcast and thought, shit, this guy’s going to eat my lunch.

He was polished. He’d thought of several things I hadn’t. I’d have been quite happy to have any one of the people backing him on my cap table.

Once I’d recovered a bit, I went through what they’d built. There were quite a few things I’d thought of that they hadn’t, either. I came away thinking we were more or less evenly matched.

I got a lot done in the weeks after that podcast.

**2. It was easier than I expected to get a meeting with a venture capitalist.**

My background made sense for the idea, the timing was good and by then I had quite a bit to show people. I’d expected to spend most of these meetings defending the idea. I was surprised by how much time we spent trying to figure out what sort of person I was.

A former Andreessen Horowitz investor told me about a distinction people in venture make between heat and progress. You could be the company everyone wanted to get into, or you could be making so much progress that eventually people would have to pay attention to you.

I liked the idea that if I made enough progress I could dispense with the business of trying to impress people. Of course, somebody still had to go around telling them about the progress.

**3. I consistently undersold what I’d built.**

I did mock pitches to prepare for meetings with investors and hedge funds. Repeatedly I’d leave out something we’d done that the person helping me practice thought was one of the most impressive things about the company.

Pitching felt a lot like job interviewing. Afterward I’d conduct a second, considerably less friendly interview with myself about why I’d answered a particular question the way I had.

**4. I should have asked people to commit to buying our data sooner.**

There’s a very pleasant kind of conversation you can have with a sophisticated person about what their industry will look like in five years. Both of you get to be smart for half an hour. It can take quite a few of these conversations to notice that you’re learning very little about what it would take for them to buy something from you on Thursday.

I had hedge funds evaluating our data for free while I worked on getting the commercial rights I needed from the exchanges. On a call with Polymarket I was asked, quite reasonably, whether I had customers signed up and waiting on the license. It would help them get the attention of the people who could get me the license.

I wish I’d pushed harder to find out what those funds would commit to if I got the rights. I had a pretty good incentive to put this off. Given a choice between sending fifty cold emails and launching an index on AI acceleration, I knew exactly how I’d be spending my morning.

**5. AI made it very cheap for me to acquire new responsibilities.**

I happened to start Belief Systems just as AI was getting good enough for someone with my background in product management to write production software. If you’d shown me at the wedding in Tucson what I’d have running a year later, I’d have assumed you were going to introduce me to the engineering team.

Consider what’s involved in publishing a number. Once you’ve figured out how to calculate it, you can get it up on a website pretty quickly. Then you want a chart. Someone wants the history in a CSV. A hedge fund would prefer to get it through an API.

Now you have several ways of delivering the same number. They’d all better agree. And if you discover a mistake in how you calculated it three months ago, you have a surprisingly interesting problem on your hands about what to do with a number someone may already have used to make a decision.

Now do this for a dozen indices. Add a volatility measure and letter grades. Every week, sit down to write a newsletter about what moved.

I loved figuring out how all these things should work. But each time I finished one I acquired a small, permanent interest in whether it was still working. And as people started using what I’d built, they developed the entirely reasonable expectation that it would be working tomorrow too.

![The Market Grades extension card for a Polymarket market, showing a C+ grade with liquidity and integrity explained in plain words](/img/belief-systems/chrome-extension.webp)

*One of my small, permanent interests: a Chrome extension that put our grades right on Polymarket. Click the letter and it tells you why.*

**6. I’m a lot more obsessive than I realized.**

I’d known for some time that I could get absorbed in a problem. In a job interview I’d have called it an ability to focus. What I hadn’t appreciated was how little say I had in when I stopped.

I’ve wondered occasionally whether I’m addicted to AI.

What I found so hard to resist was how close I always was to having something just right.

There used to be a fairly high bar for acting on a small dissatisfaction with a product. Even as the product manager I’d have to convince an engineer it was worth fixing, which often involved explaining what I’d be willing to put off in order to fix it. A surprising number of my opinions about software turned out to be weakly held once I had to do this.

Working alone with AI, I could just fix it.

And usually I’d be right. The new version was better. If you’d asked me at the end of any particular morning whether it had been worth the trouble, I could have shown you why it was.

What I couldn’t have shown you was how many of these little problems I was still turning over in my head at dinner.

---

In September, while I was busy trying to convince people I’d make a good founder, my former boss Alan asked me a question I’d given surprisingly little thought to.

Did I want to do this?

Alan had started and sold several companies. I’d hoped he could introduce me to investors. He was happy to. But first he wanted to know how I’d feel about running a local tree care company, or an ATV dealership, or a coffee shop.

I told him it was funny he should mention the coffee shop.

His experience was that the idea for a company was likely to change several times. The obligation to the people who’d given you money would survive all of them.

I had a very detailed picture of the company I wanted to run. I could have told you what research we’d be publishing two years out. How attached was I to running whatever company we’d have to become in order to make the investors their money?

Within a week Taylor and I were having long conversations about it. Meanwhile I was pursuing the biggest deal we’d had a shot at.

Dan had gone for coffee with the guy who ran the institutional business at Kalshi. By the end of September we were on a call with him discussing the terms of a partnership. He offered to send over a draft letter of intent. I was going to sing this thing from the rooftops.

Over the next several weeks I kept hearing that the letter was coming. Two days after the last reply I got, Kalshi and S&P Dow Jones Indices announced a deal. Among other things, S&P would be a preferred provider for constructing indices from Kalshi’s event data.

I never got the letter.

That hurt. I’d spent a lot of time explaining to people why the opportunity was big enough to interest a company like S&P, and I was considerably less pleased than I’d have expected to be proved right.

I still thought there was room for us. In November I was on the phone with Polymarket working through how to get a deal done with them.

By then our daughter Reese was a month old.

I’d told Taylor I’d take about six weeks off from Belief Systems when Reese was born. When I started getting back into it, she was upset.

We had some of the hardest conversations we’ve had in our marriage. A lot of what we talked about was resentment. What would happen if I gave up something I’d wanted for most of my adult life and a few years from now I held it against her? What if we agreed I’d give it a shot for a few years and she came to resent me for how much of that time I was gone?

It’s easy to say you’ll give something a couple of years and see how it goes. We’d just taken Dex’s baby clothes out of storage to get ready for Reese. It felt like we’d put them away yesterday.

What happens when you discover that you’re capable of becoming the person you’ve always wanted to be, and then have to decide whether you actually want to be him?

One of the things that made this so hard was that I’d had a taste of it and there were parts I liked even more than I thought I would. I could have spent years running that little research lab.

But a VC I spoke to had wanted to know whether I had that dog in me.

He meant sales. Was I going to be an absolute hound about selling this stuff?

I could imagine getting a lot better at it. I could also imagine spending a great deal of time in New York while Taylor was home in Bend with two babies. Even if I hired Dan, I had a pretty good idea who people would want in the room when it came time to do an important deal.

The more successful I was at raising money, the sooner I’d get to spend most of my time doing the part of the job I liked least.

I spent a fair amount of time trying to come up with a version of the business I could keep doing on the side. I already had quite a bit of evidence about what I was like to live with when I ran that version.

Toward the end I was working another twenty or twenty-five hours a week on top of my job. I could account for those hours pretty well. What I couldn’t tell you was how much of the rest of the week I spent thinking about Belief Systems.

I’d arranged my schedule around the fairly sensible idea that if I got my work done before Dex woke up, it wouldn’t cost him any time with me.

This depended on what happened when he woke up.

If I could get that preoccupied with a small imperfection in a product hardly anyone used, how much of me was going to come home from New York once I had employees and other people’s money and a large customer who might leave?

I decided to wind down Belief Systems.

---

One of the things I wanted to tell Taylor over dinner was how much it meant to me that I’d actually started a business.

I don’t know whether I could have made a living publishing independent benchmarks for prediction markets. I never closed a round of financing. I never found out how many of the people using our data for free would have continued using it once I sent them an invoice.

But Dan Berry had gone out for coffee to tell someone about a company I’d started in my house. I had a lot of things like that to tell Taylor about that night.

I don’t resent her. I’m grateful we had those conversations while the decision was still so easy to make, at least in the narrow sense that I didn’t have to call anybody and ask their permission.

When I got laid off, what I’d wanted most was to be the one who got to decide what happened to my family. I think I’d assumed I knew what I’d do with that authority.

I’m still a little sad about Belief Systems. I miss having a problem I’m that interested in waiting for me when I wake up.

I’d like to be a really good dad to Dex and Reese. I have a better idea now of what that involves.

For one thing, I’d like to be as interested in what Dex is doing when he wakes up as I was in what I was doing five minutes earlier.
