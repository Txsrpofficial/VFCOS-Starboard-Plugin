# Community Starboard

This is a JSON-only plugin package for VFCOS. Its `starboard` feature is
implemented by VFCOS; the package does not execute JavaScript.

## Install and configure

Publish this folder in a public GitHub repository, then use the bot's configured
prefix (default `!`) in the server:

```text
!plugin install owner/repository
!plugin permissions community-starboard approve all
!plugin configure community-starboard set channelId "YOUR_TEXT_CHANNEL_ID"
!plugin configure community-starboard set threshold 3
!plugin run community-starboard
```

The server owner must approve permissions. The bot needs permission to view
source messages and send, embed, and manage its posts in the configured channel.
Use `!plugin stop community-starboard` to disable the feature, or
`!plugin uninstall community-starboard` to remove it. Running the package also
registers `!starboardstatus`.

The plugin manager requires a public repository and finds this package at the
repository root or one folder below it.
