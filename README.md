# The Funniest Sick-Day Excuse

A make.fun entry: one line, under 200 characters, that someone could send to
call in sick — the funniest excuse landable in one breath, and nothing else.

## The line

> I woke up fluent in a language I don't speak, and my reflection keeps
> correcting my grammar — taking the day off before it starts answering my
> emails.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. The output is
fully deterministic: a fixed string, no dates, no randomness, no environment
reads, so every run produces the exact same bytes.

Run it with Node 22.18+ (the grader runs 22.23.4):

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
