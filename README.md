# Promote make.fun on X

[![make.fun](https://make.fun/badge/post-x-promote-make-your-own-bounty-01.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)
[![rank](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/aris99i/x-promo-makefun-bounty/rank.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)
[![reward](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/aris99i/x-promo-makefun-bounty/reward.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)

An entry for the [make.fun bounty](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)
"Promote make.fun's make-your-own-bounty post on X" ($250, top 50 share the pot).

## The entry

One post of my own on X that quotes make.fun's announcement —
https://x.com/makefunai/status/2124915864336236646 — with a photo of its
own attached. Its text carries the line

> Make your own bounty on @makefunai: https://make.fun/sponsor/new

plus my make.fun play code, `makefun-pigeon-apple-bread`.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Anyone can now make a bounty of their own there: describe any task, set
the reward and the entry fee, and keep a share of every fee people pay
to enter.

## How it is scored

The house reads the post's replies, reposts and quotes through X's
public read — the score is replies + reposts + quotes. Views and likes
do not move the score. Places go to the highest scores first. The post
stays up and the account (@binan01x) stays public until the results
are out.

## The photo

The post carries a photo of its own, made for this entry: an image
showing what making your own bounty on make.fun looks like. The photo
in make.fun's own post is not reused — this one was generated for
this post.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` — the
address of the X post — from the repository root to `/output/POST.json`,
where the grader reads it. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success, and `out/POST.json` holds the post's
address.
