---
marp: true
theme: aaif
paginate: false
footer: AAIF Toronto · December 2026
title: Authorization After OAuth: Controlling Tools on Hosted MCP Servers You Don't Own
description: Nick Taylor, Developer Advocate at Pomerium. AAIF Toronto, December 9, 2026.
author: Nick Taylor
url: https://aaif-to26.netlify.app
image: https://aaif-to26.netlify.app/og-title.jpg
---

<!-- _class: lead -->

<!--
Intro: name, pronouns, brief visual description.
On screen: plain white slide, talk title in large bold type, event name in the footer.
I'm Nick Taylor. Developer Advocate at Pomerium.
Title says MCP. First mention: Model Context Protocol.
Same talk as the All Things Open and AGNTCon versions, adapted for AAIF Toronto.
Ask the room. Who's building MCPs? Who's shipped one to production? Who's governing them, if anyone?
Original All Things Open cut was thirty minutes. Confirm the meetup slot length. Leave time for the demo.
-->

# Authorization After OAuth: Controlling Tools on Hosted MCP Servers You Don't Own

**Nick Taylor**
Developer Advocate, Pomerium

---

<!-- _class: birthday -->

<!--
One year. AAIF launched December 9, 2025, under the Linux Foundation. Tonight is the birthday.
MCP, goose and AGENTS.md were the founding projects. Say thanks to the organizers and the community. Quick line, then move on.
Next is the rugby slide.
-->

# Happy 1st birthday, AAIF!

![A birthday cake with lit candles.](images/cake.jpg)

Photo: [David Trinks on Unsplash](https://unsplash.com/photos/a-birthday-cake-with-candles-on-top-of-it-MIuD6x9EU9o)

---

<!-- _class: photos -->

<!--
Left: me, crouched, black jersey, white stripe, polka-dot hair. A bit grainy. Pre-digital print. Leave it.
Right: me in red, ball in hand, mud, running through traffic.
Ask the room. Who's played rugby?
Played for years. Hooker. Front row. The one who hooks the ball in the scrum.
The hair. One line, then move.
Optional callback: tackling in touch rugby is like read-only mode. The rules say you can touch but not tackle. Baked into the format. Drop it if the rugby thread is landing.
Next is the BBC piece. Kelce, the quote, then governance. Do not put OAuth on the pitch.
-->

<div class="split three">
<div>

![Nick Taylor crouched on a rugby field in a black jersey, short hair bleached in blonde spots.](images/nick-rugby-hair.jpg)

</div>
<div>

![Nick Taylor smiling at the camera in a navy headband and grey sweatshirt, on a rugby pitch.](images/nick-rugby-headband.jpg)

</div>
<div>

![Nick Taylor in a red jersey carries the ball through a muddy ruck.](images/nick-rugby-mud.jpg)

</div>
</div>

---

<!--
BBC Sport, 9 October 2026. Tim Durrans. No screenshot. Headline is the title. Quote is Dave Lewis, Hackney prop.
On screen: the headline, Lewis's line, cite bottom right. Link is the BBC URL.
Jason Kelce. Say Kelce, not Kelsey. Retired NFL center. 30-minute club friendly, Old Streetonians against Hackney. He played 8.
Crash course from Joe Marler, former England prop. A couple of pointers from Ilona Maher. She is American. She is not the England prop.
You can't go round the back of a ruck and pick the ball up. He did. Penalty. Wrong rulebook.
If the room needs an easier difference: you can throw the ball forward in American football. In rugby the pass goes lateral or back. Do not say this penalty was a forward pass. A backward pass is legal in football too.
Quote is the turn. Rules, then governance. Every company has its own policies.
Next is Governance. The thesis, then scopes. Not the OAuth count.
-->

# 'Ran through me' & 'good value in pub' - ex-NFL star Kelce tries rugby

"At the very start, he sort of went round the back of a ruck and picked the ball up, which he obviously was then penalised for."

Dave Lewis, Hackney RFC, to BBC Sport

<p class="cite">Durrans, T. (2026, October 9).<br>'Ran through me' &amp; 'good value in pub' -<br>ex-NFL star Kelce tries rugby. BBC Sport.<br><a href="https://www.bbc.com/sport/articles/cm79pdw50y7wo">https://www.bbc.com/sport/articles/cm79pdw50y7wo</a></p>

---

<!-- _class: section center -->

<!--
Governance in general. Who can use which tools, and who decides.
Login is a separate step at the identity provider. OAuth scopes are the authorization half.
Next: how many servers even use OAuth.
-->

# Governance

---

<!--
Title on screen is Governance. The line under it is: a lot of MCP servers still skip OAuth.
OAuth is part of the governance story. Say it here. Do not say it isn't. No slide of its own.
The person logs in at the identity provider. That part is authentication.
The token's scopes are what the client can do. That part is authorization. OAuth 2 is an authorization framework. Zhou's abstract calls OAuth the dominant authorization mechanism for reaching remote services. The next slide, scopes, is that half.
Don't expand the letters. Don't teach grant types.
Reference, APA: Zhou, H., Zhang, X., Zhang, H., Zhang, H., Zhang, M., & Yang, M. (2026, May). A first measurement study on authentication security in real-world remote MCP servers. arXiv. https://arxiv.org/abs/2605.22333
Authors: Huijun Zhou and Xiaohan Zhang, equal contribution. Then Haozhe Zhang, Haoyang Zhang, Mi Zhang, Min Yang. Fudan, except Haoyang Zhang at Central South University.
Sample: 7,973 live remote MCP servers. Title of the paper says remote. Found on FOFA and Shodan, then checked with an MCP handshake. Public internet. Not GitHub repos. Not stdio. Stdio is a local subprocess, so it never shows up in that search.
Stdio stays in the same trust boundary as the host. The spec puts OAuth on the HTTP transport, from the 2025-03-26 revision. A stdio server can still hold a token in the environment for an upstream API. That is not OAuth between the client and the server.
Exact: 2,428 OAuth, 30.45%. 2,312 static token or API key, 29%. 3,233 no authentication, 40.55%.
Slide rounds 40.55 to 41. 30 and 29 are already the nearest percent.
About 70% are not OAuth. That is the 41 plus the 29.
Speak the 41% as no authentication. That is the paper's category: no credential at all. Do not relabel it as no authorization. This is not a count of gateway policy, and it is not enterprise-internal MCP.
If someone asks about source code instead of live servers: Astrix, 15 Oct 2025, 5,200+ public repos. 8.5% OAuth, 53% static API keys or personal access tokens. Different population. Don't mix the two numbers.
Next: the scopes slide. That is where it gets specific.
-->

# Governance

A lot of MCP servers still skip OAuth

<p class="spaced">Of 7,973 live remote servers:</p>

- 30% use OAuth
- 29% use a static token or API key
- 41% have no authentication

<p class="cite">Zhou, H., Zhang, X., Zhang, H., Zhang, H.,<br>Zhang, M., &amp; Yang, M. (2026, May).<br>A first measurement study on authentication security<br>in real-world remote MCP servers. arXiv.<br><a href="https://arxiv.org/abs/2605.22333">https://arxiv.org/abs/2605.22333</a></p>

---

<!--
Scopes. Coarse, and static. Say both here. Pomerium is not on screen yet.
OAuth says what the token can do. Not whether this call should happen.
Say this example out loud. GitHub's repo scope grants full access to public and private repositories, including read and write to code. The github-mcp-server README shows merge_pull_request challenges for repo. The point: merge_pull_request comes with repo, and you can't take it out. Remember this — the demo denies exactly that tool call.
Narrower classic scopes exist. public_repo, repo:status. They don't subtract merge from a token that already has repo.
If you own the catalog, you can split it. Linear shipped a read scope. Atlassian split read and write. Publishing that list is when you ship. Callers still choose a fixed set when the client is configured, or at consent.
Step-up adds scopes. It does not drop merge for one call.
Fine-grained PATs are a different token. Remote OAuth uses the classic scope challenge.
Next: the servers' own controls are deploy-time and the same for every caller.
-->

# Governance

OAuth scopes are coarse and static

- A scope grants broad access, not per-tool control
- You can't remove one action from a scope
- Still set when the client is configured

---

<!--
Title on screen is Governance.
These are all deploy-time controls. Read-only, scopes, a fixed tool list. You set them when you deploy, and they don't change until the next deploy.
Same tools for every caller, on every call. The list does not look at who is calling, and it does not change on this request.
Hosted GitHub: that cut is the client config. You do not deploy GitHub's server. Say deploy for the client setup.
Local server you run: the flags are there when the process starts.
If asked for examples: GitHub has a read-only header or /readonly in the URL. Linear has /mcp/readonly or the read scope. Atlassian has a query parameter. Details are in the appendix slide.
Next: gateways are proliferating because these controls aren't enough.
-->

# Governance

All of these are deploy-time controls.

- Read-only, scopes, or a fixed list of tools.
- Set when deployed. Can't change until the next deploy.
- Same tools for every caller, on every call.

---

<!--
Governance. His read. No count.
MCP gateways are proliferating. The server's own controls aren't enough.
Not a bad thing. Security always mattered. With agents it matters more.
An individual might not care. Someone running MCP for an org does.
Examples if asked. Do not name these on the slide. They validate the space. All of them are gateways.
Octelium: self-hosted, CEL or OPA, method, tool, arguments, identity. octelium.com.
Tyk: per-tool allow and block, tools/list filtered per consumer. They say that set is open source. Upstream OAuth client-credentials is Enterprise. tyk.io.
Obot: open source, per-tool policy for users, groups, and agents. obot.ai.
Permit: per-tool policy, risk level, consent. permit.io.
agentgateway: CEL on tool name and JWT. Their docs say those MCP rules cannot see arguments. Arguments are a separate route policy. agentgateway.dev.
Lunar MCPX: YAML ACLs read at startup. Caller is the x-lunar-consumer-tag header. lunar.dev.
Veto: gateway judges tool name and arguments. Allow, deny, or approval. Also an SDK, so not only a gateway. veto.so.
Not every gateway does this. A gateway can be a front door and have no per-tool policy. Leave comparison-blog names out.
Some gateways are starting to do fine-grained authorization: per tool, per caller, per call. Next, an example of one.
Next: identity-aware proxies.
-->

# MCP Gateways

- MCP gateways are proliferating
- An MCP server's own controls aren't enough
- Some are starting to do fine-grained, per-tool authorization

---

# MCP Gateways

- A gateway can enforce policy between the client and the server
- A central point for managing security posture
- One kind of gateway is an identity-aware proxy

---

<!--
That decision sits in front of the server. Including a server you don't own.
An identity-aware proxy checks every request, not just login. No VPN. Policy at the proxy, not in each app. Audit logs come free because all traffic flows through it.
A hosted agent can't join your VPN. From last year's GitNation talk. ChatGPT and Claude need a URL they can reach.
Next: the IAP diagram, then Pomerium.
-->

# What is an Identity Aware Proxy?

- Checks identity and policy on every request, not just at login
- No VPN, identity over network location
- Policy enforced at the proxy, not in each app
- Audit logs out of the box

---

<!-- _class: diagram -->

<!--
Generic identity-aware proxy. Walk left, middle, right, then down.
Left: you, browser or client, arrow into the proxy.
Top: identity provider points down at the proxy.
Middle: the proxy checks identity and policy.
Right: allow, into internal resources. Resource 1, Resource 2, Resource n.
Down: deny, access denied.
-->

# What is an Identity Aware Proxy (IAP)?

![You on the left reach an identity-aware proxy in the center. An identity provider sits above it. Allow continues right to internal resources. Deny drops to access denied.](images/iap.svg)

---

<!--
Pomerium intro before the diagram.
Open core. Always self-hosted, so all your data flows through your own infrastructure.
Ask the room: who loves implementing OAuth in their apps or MCP servers? Good news. Pomerium handles it.
Nearly there on the latest spec work like CIMD if asked, but don't claim full spec compliance.
Upstream OAuth tokens (if your MCP server needs one) stay in the gateway. Cached per user, refreshed there. The client never sees it.
-->

# Pomerium

- An open core identity-aware proxy
- Always self-hosted, so your data stays in your infrastructure
- Handles OAuth for you, including upstream flows
- Tokens stay in the gateway, whether or not you own the server

---

<!--
Already said this. Gateways are adding it. Here are the two parts. Don't re-list the other gateways.
Who gets in: could be an email, an email domain, an RBAC group, or third-party data. The policy decides.
Which tool: allow the server, and still deny one tool call.
Centralized policy still holds, including servers you don't own. The route later is the concrete version.
Demo blocks merge_pull_request. Don't claim it proves more than that.
-->

# Fine-grained authorization

<div class="cards two">

<article>

## Who gets in

Control who can access the MCP server.

</article>

<article>

## Fine-grained Tool Authorization

Allow the server, but deny one or more tools.

</article>

</div>

---

<!--
Servers you run.
Policy at the proxy. Allow or deny on the request.
Who's calling, which tool, this request.
You are not writing OAuth into the server.
Same kind of policy in the YAML later. That one is GitHub, which you don't own.
-->

# Servers you own

- Policy lives at the proxy, not in your app
- No OAuth code in the server
- Allow or deny per caller, per tool

---

<!--
GitHub's static knobs already happened. This is the other problem.
Demo target is GitHub. The route later goes to api.githubcopilot.com.
A token that can merge on github.com can merge from the agent.
The demo blocks merge_pull_request. Don't claim it proves more than that.
-->

# Servers you don't own

- Policy lives at the proxy, not in your app
- Allow or deny per caller, per tool
- You don't need to control the server to govern access

---

<!--
MCP bridging. Pomerium docs: capabilities/mcp and the bridge guide.
The mechanism: IdP signs in the person, Pomerium runs the upstream OAuth flow, and the upstream token is injected into proxied requests. The client never sees it.
Q&A bonus: the docs name the two tokens. External Token (TE) is what the client holds, its Pomerium session. Internal Token (TI) is the cached upstream token Pomerium attaches to proxied requests.
Policy still runs on the tool call.
This demo is the pre-registered path: GitHub client id and secret on the next slide.
Servers that publish their OAuth metadata can skip the manual app. The bridge guide uses Linear for that. Not this demo.
-->

# Pomerium bridges it

- Your identity provider signs the person in
- Pomerium runs the upstream OAuth flow
- The upstream token is injected into each request and the client never sees it

---

<!--
Route config. This is the bridge.
MCP bridging. Pomerium docs: capabilities/mcp and the bridge guide.
This demo is the pre-registered path: GitHub client id and secret on the slide.
Servers that publish their OAuth metadata can skip the manual app. The bridge guide uses Linear for that. Not this demo.
Read the from and to first.
From the demo host github.maisonlab.dev, to api.githubcopilot.com, name GitHub.
Then the MCP server block: upstream OAuth against GitHub.
Scopes on the slide: read:user, user:email, read:org, repo.
Client id and secret on the slide are placeholders, not live credentials.
-->

# Route configuration

```yaml
from: https://github.maisonlab.dev
to: https://api.githubcopilot.com
name: GitHub
mcp:
  server:
    upstream_oauth2:
      client_id: xxxxxxxxxxxx
      client_secret: xxxxxxxxxxxx
      scopes: ["read:user", "user:email", "read:org", "repo"]
      endpoint:
        auth_url: https://github.com/login/oauth/authorize
        token_url: https://github.com/login/oauth/access_token
```

---

<!--
Who gets through this route.
Allow only if the email is one of the two on the slide: nick@nickyt.co or ntaylor@pomerium.com.
-->

# Policy for a Route

```yaml
policy:
  - allow:
      and:
        - email:
            in:
              - nick@nickyt.co
              - ntaylor@pomerium.com
```

---

<!--
Same allow list, plus a deny.
Deny when the MCP tool is merge_pull_request.
That's the fine-grained part: the route can be allowed and a single tool still blocked.
-->

# Policy for a Route that Denies a Tool Call

```yaml
policy:
  - allow:
      and:
        - email:
            in:
              - nick@nickyt.co
              - ntaylor@pomerium.com
  - deny:
      and:
        - mcp_tool:
            is: merge_pull_request
```

---

<!-- _class: section center -->

<!--
Demo. Say what you're selecting. Don't point at "here."
-->

# Demo Time!

---

<!--
After the demo, before the lesson.
Pomerium MCP capabilities: pomerium.com/docs/capabilities/mcp
Bridge guide: pomerium.com/docs/guides/mcp-bridge
Open source repo: github.com/pomerium/pomerium
Zhou et al., May 2026, arXiv:2605.22333. The remote MCP authentication study.
MCP is still Model Context Protocol.
Next three slides are the wrap-up. About a minute for all three.
-->

# Resources

- [Pomerium MCP capabilities](https://www.pomerium.com/docs/capabilities/mcp)
- [Bridge a third-party MCP server](https://www.pomerium.com/docs/guides/mcp-bridge)
- [Pomerium open source](https://github.com/pomerium/pomerium)
- [A First Measurement Study on Authentication Security in Real-World Remote MCP Servers](https://arxiv.org/abs/2605.22333)

---

<!-- _class: closing -->

<!--
Homework is the interactive lesson from the demo. Everything demoed today, you can do yourself.
The full course goes deeper on using Pomerium as an MCP gateway.
URLs on the slide: go.pomerium.com/to26-lesson and go.pomerium.com/to26-course. Each QR encodes its URL.
MCP is still Model Context Protocol.
Wrap-up is this slide and the next. About a minute.
-->

# Homework

<div class="qr-pair">

<div>

![QR code for go.pomerium.com/to26-lesson](images/qr-lesson.png)

<p class="label">Free interactive lesson</p>

<a href="https://go.pomerium.com/to26-lesson">go.pomerium.com/to26-lesson</a>

</div>

<div>

![QR code for go.pomerium.com/to26-course](images/qr-course.png)

<p class="label">Full free course</p>

<a href="https://go.pomerium.com/to26-course">go.pomerium.com/to26-course</a>

</div>

</div>

---

<!-- _class: closing -->

<!--
Final slide. Thank the room.
Left QR is socials: nickyt.co/socials. Always looking to connect with people in the community.
Right QR is the deck URL: aaif-to26.netlify.app
-->

# Thank you!

<div class="qr-pair">

<div>

![QR code for nickyt.co/socials](images/qr-socials.png)

<p class="label">Let's connect</p>

<a href="https://nickyt.co/socials">nickyt.co/socials</a>

</div>

<div>

![QR code for aaif-to26.netlify.app](images/qr-deck.png)

<p class="label">Slide deck</p>

<a href="https://aaif-to26.netlify.app">aaif-to26.netlify.app</a>

</div>

</div>

---

<!-- _class: section center -->

# Appendix

---

<!--
Backup slide. Not in the main flow.
Title on screen is Governance. Line under it: some servers ship read-only. Then three bullets.
Framing: MCP servers are shipping levers. But they're static. You set them when you deploy, and they stay that way until the next deploy.
GitHub hosted server is api.githubcopilot.com/mcp/. Docs: github/github-mcp-server remote-server.md and server-configuration.md.
Read-only drops write tools. Header X-MCP-Readonly, or /readonly on the URL.
Those headers choose tools, not OAuth scopes. Also X-MCP-Toolsets, X-MCP-Tools, X-MCP-Exclude-Tools. URL /x/{toolset} is one toolset.
Hosted: the headers sit in the client config. You do not deploy that server. Do not say set when you deploy.
Local server you run: --read-only or GITHUB_READ_ONLY, --toolsets, --tools, --exclude-tools. Flags at startup are a ceiling. Headers can only narrow. GitHub MCP PR 2208.
Linear, linear.app/docs/mcp: https://mcp.linear.app/mcp/readonly only exposes read tools. Or request only the read OAuth scope on /mcp. The scope name is read. The token cannot reach write APIs. Or an API key with only the Read permission.
Atlassian: maintainer reply on atlassian/atlassian-mcp-server issue 11. A capabilities query on https://mcp.atlassian.com/v1/mcp. That reply said the docs were not updated yet. The API-token guide does split read and write scopes, read:jira:agent-interface versus write. Don't quote the capability names as a docs page.
Next: these are all deploy-time controls.
-->

# Governance

Some servers ship read-only

- GitHub: an HTTP header, or /readonly in the URL path.
- Linear: /mcp/readonly in the URL path, or the read OAuth scope.
- Atlassian: a query parameter on the URL.

---

<!--
Backup slide. Not in the main flow.
Title on screen is Governance.
A static token is often one person's key. It's a gateway in the worst way. One key, shared around, and you can't tell who did what.
Zhou finding 1.3: often single-user or manually provisioned. No standard login, consent, or account linking. Not a percentage of the 29%. Say often. Do not say most of the 2,312.
Share it, and the log can't name the teammate. GitHub's audit log actor is the account that authenticated. You can also search hashed_token. A shared PAT shows the token owner, not the coworker who pasted it into the MCP config. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/identifying-audit-log-events-performed-by-an-access-token
Everyone who holds that key has the same access. Say it if asked. Whatever you set on the key. Same on every call.
A key per person can name the key holder, if the product logs the key. Then you issue, rotate, and revoke each one. That provisioning is the governance pain. His point. Not a study.
Do not say the paper measured observability.
Next: when a server does use OAuth, the scopes are coarse and static. GitHub repo.
-->

# Governance

A static token is often one person's key.

- Share it, and the log can't name the teammate.
- A key per person fixes that, but doesn't scale and is a maintenance burden.
