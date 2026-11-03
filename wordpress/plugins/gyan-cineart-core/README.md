# Gyan CineArt Core Plugin (`gyan-cineart-core`)

Headless CMS Core Plugin for Gyan CineArt film production website.

## Features
- Registers Custom Post Types:
  - `projects` (Filmography, case studies, ICVFX)
  - `people` (Team, directors, cinematographers, producers)
  - `services` (Production disciplines & capabilities)
- Registers Custom Taxonomy:
  - `project_category`
- ACF Free Support:
  - Automatically loads local field groups for Projects, People, and Services when ACF is active.
- Global Site Settings:
  - Custom Settings page in WP Admin for Brand, Hero, Stats, Contact, and Social Channels.
  - Custom REST API endpoint: `GET /wp-json/gyan-cineart/v1/settings`.
- REST API Enhancements:
  - Augments `/wp-json/wp/v2/projects`, `/wp-json/wp/v2/people`, `/wp-json/wp/v2/services`, and `/wp-json/wp/v2/posts` with normalized data objects that match the React frontend schema.
- Native CORS headers enabled for headless development.
