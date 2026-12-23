# abhi documentation

abhi is memory-hard proof-of-work bot protection. It puts an invisible "checking your browser" screen in front of your site and ships a captcha for your forms.

```bash
npm install @astrine-works/abhi
```

It runs on Node 20 or newer, Bun, Deno and Cloudflare Workers, and includes TypeScript definitions. New in 0.5.0: a live [panel](configuration.md#panel) showing what's being refused, and optional [web filter detection](configuration.md#detectfilters). Upgrading? Read [what changed](guide.md#updating).

![abhi's checking screen: a thin progress ring next to the site name, then a filled check and "verified"](./checking.png)

| Read this | When you want to |
|---|---|
| [Guide](guide.md) | set it up on Express, Fastify, Node, Hono, Bun, Deno or Workers, in plain language |
| [Configuration](configuration.md) | look up every option, its default, and when to change it |
| [Reference](reference.md) | use the methods, the form widget, responses, log events, scores, stores and cookies |
| [Hosting](hosting.md) | run it behind Nginx, Caddy, Cloudflare or nothing, set firewall rules, handle an attack |
