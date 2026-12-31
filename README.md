This folder contains the source used to generate a static site using Nikola.

Install the project's dependencies with [uv](https://docs.astral.sh/uv/):

```bash
uv sync --locked
```

The site configuration is in `conf.py`. See [Nikola's documentation](https://getnikola.com/) for more information.

To build the site:

    uv run nikola build

To preview it in your browser:

    uv run nikola serve -b

To check all available commands:

    uv run nikola help
