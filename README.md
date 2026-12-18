# open-claude-session

A static page that turns an https link into a link that opens a Claude Code session in the Claude desktop app, so the link is clickable in Slack.

`https://imtushardave.github.io/open-claude-session/#l=<local session id>&r=<claude.ai session id>`

The ids sit after `#`, so they never reach the server. Only `claude://code/continue?session=local_<uuid>` and `https://claude.ai/code/session_<id>` are ever opened; anything else is rejected. No third-party scripts, no analytics.
