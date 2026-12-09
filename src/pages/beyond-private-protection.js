import React from 'react'
import Layout from '../components/Layout'
import Footer from '../components/Footer'

function Saplings2026Page() {
  const content = (
    <div>
      <div className="container">
        <div className="row">
          <div className="col col-12 col-xs-12">
            <div className="custom-content">
              <h1>Beyond Private Protection: A New Vision for Open Source Security</h1>
              <p>
                Can a nonprofit startup, Possum, build a new system for collective
                defense?
              </p>

              <p>By Kari Paul</p>

              <figure>
                <img
                  src="/images/beyond-private-protection/group-photo.jpg"
                  alt="Gallery photo of Wendy Hanamura, Isaac Z. Schlueter, Raymond Cheng, Brian Behlendorf, Peter Wang"
                />
                
              </figure>

              <div className="building-block__text">
                <p>
                  In Oakland, California, a software engineer named <a href="https://izs.me/">Isaac Z. Schlueter</a> is taking a week-long Thanksgiving break from his full-time tech
                  job to focus on his volunteer &ldquo;hobby:&rdquo; maintaining more than
                  400 open source software libraries buried deep inside most JavaScript
                  applications. The creator of the widely used package manager npm,
                  Schlueter likens himself to the &ldquo;Eye of Sauron,&rdquo; ever
                  vigilant for malicious actors lurking in his software domain.
                </p>

                <p>
                  For decades, Schlueter has maintained open source libraries from <a href="https://github.com/isaacs/node-glob">glob</a> to <a href="https://github.com/isaacs/node-tar">node-tar</a>, by himself, on nights and weekends, and largely unpaid for his critical service keeping the software fires at bay. Security reports used to arrive once a week – now they arrive every few hours.
                </p>

                <p>
                  Schlueter put the problem plainly: the cost of creating code has essentially dropped to zero, but the cost of reviewing it, integrating it and deciding what actually needs fixing hasn’t dropped at all. In fact, it’s gone up. AI systems are now generating a flood of “drive-by” security reports. By Schlueter’s estimate, around 60% are either bogus or minor issues inflated into emergencies.
                </p>

                <p>
                  A steady stream of false positives, he said, tends “to create this sort of algorithmic blindness.” The real vulnerabilities get lost in the noise. Maintainers either start rubber-stamping fixes or stop responding altogether, and libraries get abandoned. For volunteers maintaining code on nights and weekends, that is a recipe for burnout, and a less secure commons for everyone.
                </p>
                
                <p>
                  A nonprofit startup hopes to change that.
                </p>

                <blockquote style={{ fontSize: '18px' }}>
                  <p>
                    Open source is the unseen foundation of nearly everything we do online. 
                  </p>
                </blockquote>

                <p>
                  On Wednesday, December 2, <a href="https://getdweb.net/">DWeb</a> gathered some key figures from the open source world to consider a novel solution: a new nonprofit from cyber security specialist and open source contributor <a href="https://www.raymondcheng.net/">Raymond Cheng</a> with a mission to improve open-source supply-chain security. Joining him was the open source maintainer, Schlueter; <a href="https://en.wikipedia.org/wiki/Brian_Behlendorf">Brian Behlendorf</a>, a free and open software pioneer and co-founder of the Apache Software Foundation; and <a href="https://www.anaconda.com/about-us/leadership/peter-wang">Peter Wang</a>, co-founder and Chief AI & Innovation Officer at Anaconda, a company that delivers open source Python packages to millions of people.
                </p>

                <p>
                  At the online meetup, <a href="https://archive.org/details/dweb-meetup-dec-2026-video-1920x-1440/DWebMeetup-Dec2026-video-1920x1440.mp4">Protecting Free + Open Source Software in the Age of AI</a>, Cheng pitched <a href="https://www.prosperous.software/en/possum">Project POSSUM</a> as a means of securing the open source software from AI-driven attacks. 
                </p>

                <p>
                  “What's changing now is that AI has broken some of our assumptions about security – it has completely democratized and accelerated the ability to find and exploit vulnerabilities,” Cheng said. “There needs to be a coordinated, community-oriented response that puts public safety first.”
                </p>

                <br/>
                <h3>The problem: Burnout amongst open source maintainers</h3>

                <p>
                  Open source is the unseen foundation of nearly everything we do online. By some estimates, 98% of commercial codebases contain open source code. Yet much of that infrastructure — from banking apps to hospital systems — is maintained by unpaid developers working nights and weekends. And as recent high-profile incidents like October’s PHP2Shell flaws have shown, AI is making it easier than ever to find and exploit weaknesses in this code, leaving a volunteer workforce already stretched thin to face increasingly large-scale and sophisticated threats.
                </p>

                <p>
                  Cheng sees an opportunity to shift the paradigm. As Open Source underpins so much shared infrastructure, fixing it upstream can secure the whole ecosystem, he said. Security should not just be for companies who can afford it, he said, but for everyone.
                </p>
                <p>
                  “Ultimately, what we're trying to solve here is effectively a market failure,” he said. “Today, if you don't have a seven-figure budget for one of these cybersecurity products, you're fending for yourself.”
                </p>

                <br/>
                <h3>Bottlenecks made worse by AI, and how POSSUM would address them</h3>

                <p>
                  Beyond maintainer burnout, Cheng identified two other bottlenecks exacerbated by AI. The first is that package registries, the repositories from which developers download open source code, were built for a threat model in which developers and the code they pushed were largely trusted. As social engineering campaigns rise and malware slips into the supply chain in more covert ways, registries must be built on the assumption that a developer may be compromised, Cheng said. 
                </p>

                <p>
                  The second is what he called “antiquated industry conventions” around vulnerability disclosure. Traditionally, a researcher who discovered a flaw worked quietly to resolve it over a several-month embargo period, under the assumption that nobody else would find it in the meantime.  Now that LLMs enable anyone to discover vulnerabilities, those embargo periods are far less effective. Case in point: PHP2Shell was leaked before fixes were ready, prompting warnings to take sites offline as teams scrambled overnight to patch.
                </p>

                <p>
                  POSSUM would function as a secure layer between the public registries and the tools developers already use, mirroring major registries while remaining compatible with existing package managers. It would add security features many registries still lack: trusted builds, cooldown periods for new releases, malware scanning, and the ability to push out mitigations quickly without waiting for a full upstream fix. “A half fix today beats a full fix tomorrow,” Cheng said, crediting the line to Behlendorf. He also envisions using AI agents to push updates to packages still in use and building tools that steer AI coding agents towards more secure packages. 
                </p>

                <figure>
                  <img
                    src="/images/beyond-private-protection/securing-economy.png"
                    alt="Table showing different stakeholders in the open source economy"
                  />
                </figure>

                <h3>Who pays to protect the Commons?</h3>

                <p>
                  POSSUM is built as what Cheng calls a “nonprofit startup” that would remain free for individuals, students and smaller companies and would eventually charge larger enterprises as members. For now, he said, the project has secured soft commitments on the order of seven figures from frontier AI labs and is raising more.
                </p>

                <p>
                  This model addresses a longstanding question in open source: Who should pay to maintain infrastructure that so many profit from? Wang, co-founder of Anaconda, compared open source to a forest tended for years by maintainers (“forest elves”), with companies like his running a farm stand at its edge. Now, he said, “we have an actual automated predatory dynamic happening with this forest,” and everyone who has benefited needs to come to its defense.
                </p>

                <p>
                  The catch, Wang said, is that enterprises “don't buy on principle; they buy on need.” Why pay if you can benefit for free? He posited that a collective effort like POSSUM can change that math: once paying in becomes the industry standard, you don't have to win over every company one by one.
                </p>

                <blockquote style={{ fontSize: '18px' }}>
                  <p>
                    “We need these technologists and technical human ecologies more than ever, to spearhead and shine a bright light on what pro-human, convivial AI innovation could look like"
                  </p>
                </blockquote>
                
                <p>
                  Schlueter, who brings in barely $100 a month from donations on Github for his open source work, was more skeptical of the ability to convince companies to pay: “The problem is that corporations don't speak the language of emotions and ethics, corporations speak the language of dollars and cents,” he said. Getting resources out of them has historically taken real pressure, he said. His question for Cheng: where's the stick?
                </p>

                <p>
                  Cheng's answer was the size of the market. According to Gardner, cybersecurity is a $242 billion industry, and even a small slice of that would dwarf what open source gets today. He compared the moment to the birth of public policing: two centuries ago, only wealthy merchants could afford protection. “We need to move from this world where only the wealthy have the capability to pay for a private protection force,” he said, to one with “some kind of collective communal notion of public safety.”
                </p>

                <br/>
                <h3>Building trust and maintaining the ethos of FOSS</h3>

                <p>
                  Open source has always been a collective effort, and Behlendorf, who has spent decades building institutions to support it, said AI is wearing away at its social fabric. Developers used to find a project, ask questions directly, and sometimes work their way up to core maintainer. AI coding agents are more inclined to write code from scratch, meaning fewer newcomers and fewer people doing the “chop wood and carry water” work of triaging security notices and cutting releases.
                </p>

                <p>
                  Funding this work may mean reconsidering some long-held principles, Schlueter said. Many in the community have a rigid aversion to charging for open source software, even as corporations make a tremendous amount of profit from voluntarily maintained resources. Schlueter argued it's time to abandon the “somewhat dogmatic religious idea” of what officially counts as open source, and to consider restricting which kinds of entities can use it for free.
                </p>

                <blockquote style={{ fontSize: '18px' }}>
                  <p>
                    “The only real way to build trust is repeated actions over time.”
                  </p>
                </blockquote>

                <p>
                  “A for-profit company is never going to participate in a gift economy in a reasonable way,” he said. “If we want companies to participate in our open source communities, we have to charge them, because that's how they operate. That's what they're made of.”
                </p>

                <p>
                  Wang agreed on principle, but said in his experience at Anaconda businesses pushed back aggressively over licensing costs they could easily afford. He warned against pushing the FOSS value system on corporations, saying that it’s important to understand and market to their needs rather than mounting an emotional appeal.  Open source runs on a gift culture, Wang said, and the challenge is bringing in corporate money without letting it “destroy the spirit of open source collaboration.”
                </p>

                <p>
                  “We need these technologists and technical human ecologies more than ever, to spearhead and shine a bright light on what pro-human, convivial AI innovation could look like — not extractive, not zero-sum, not spreadsheet-driven,” he said. 
                </p>

                <p>
                  For his part, Cheng stressed that he is building POSSUM to give back to a community he credits with his own success and plans to run it on the values central to FOSS: open source code, transparency and auditability, and keeping maintainers in control. He pointed to the decision to build POSSUM as a nonprofit without venture funding as a safeguard: with no shareholders, its priorities are public safety and empowering maintainers.
                </p>

                <p>
                  “I think it’s fair to say we don’t deserve your trust yet. We should earn it,” Cheng said. “The only real way to build trust is repeated actions over time.”
                </p>
                <br/>

                {/* End content div */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )

  return <Layout content={content} />
}

export default Saplings2026Page
