# Contributing to OGAC

Thanks for helping. OGAC builds and runs automations for small teams: an owner describes their busywork, and it runs for them. Every change should make that faster, simpler or more reliable for them.

This guide gets your pull request through review the first time.

## Set up

You need Node 22+ and Docker. Follow [Run it yourself](README.md#run-it-yourself), then turn on the git hooks:

```bash
npm run hooks:install
```

`make -C deploy` lists every piece of the local stack, so you can start only what you need (`make -C deploy data` is Postgres and storage).

Read [`CLAUDE.md`](CLAUDE.md) for the map of the code and [`docs/ENGINEERING.md`](docs/ENGINEERING.md) for the full engineering rules.

## The checks every change passes

Run these before you open a pull request. The pre-push hook runs the coverage check and blocks a push that falls short.

```bash
npm run typecheck        # must be clean
npm test                 # every test passes
npm run coverage:check   # 80% or more on lines, branches, functions and statements
npm run build            # the production build succeeds
```

Typecheck and tests don't catch build or route errors, so build before you call a change done.

Coverage is measured on the logic in `src/lib`. React components and code that only talks to live services are checked by integration tests and the build instead. The bar only goes up, so every change adds real tests.

## How we write code

- **Keep logic apart from I/O.** Business logic lives in `src/lib`, route handlers stay thin, and swappable backends sit behind `src/lib/adapters`. If a file is hard to test, it usually needs a cleaner seam, not more mocks.
- **Write unit and integration tests.** Tests live in `test/` and run with `node --test`. Unit-test the logic and integration-test the real wiring.
- **Mock sparingly.** Use real functions and real services where you can, so a test can't hide what the code really does.
- **Say it once.** A rule lives in one place and gets reused. Two copies that drift apart count as a bug.

## Pull requests

- Branch off `main` with a short, clear name.
- Keep each pull request to one change. Small diffs get reviewed faster.
- Say what changed, why, and how you checked it. Add screenshots for anything on screen.
- Fill in the [pull request template](.github/PULL_REQUEST_TEMPLATE.md).

## Contributor License Agreement

OGAC is source-available under the [Off Grid AI Source-Available License](LICENSE), and contributions are covered by the [Contributor License Agreement](CLA.md). By opening or updating a pull request, you accept the CLA. You keep ownership of your work, and Off Grid AI gets the rights it needs to ship one codebase under both the community and commercial licenses. If you contribute for an employer, make sure you're allowed to accept the CLA for them.

## Security issues

Don't open a public issue for a vulnerability. See [`SECURITY.md`](SECURITY.md) to report it privately.

## Code of conduct

We follow the Contributor Covenant. See [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). By taking part, you agree to uphold it.
