# Gyan CineArt Core CMS

Headless WordPress plugin for the Gyan CineArt React website.

## Content management

- **Projects:** custom post type with project details, galleries, trailers and flexible case-study sections.
- **People:** custom post type with profile, biography, credits, recognition and contact fields.
- **Services:** custom post type with service details, capabilities, ordering and visibility.
- **Blog:** native WordPress Posts with categories, tags, excerpt, editor content and article details.

Install and activate **Advanced Custom Fields (Free)** to display the plugin's clean field groups. WordPress title, editor, excerpt, categories, tags and Featured Image remain native controls. Use the Featured Image panel to select each content image from the Media Library.

## Images

Content images are read from each post's WordPress Featured Image. If one is not set, the plugin returns its bundled cinematic placeholder. The hero image and logo can be selected from the Media Library under **Site Settings**. Old relative `/images/...` paths are no longer used as content image fallbacks.

The source ZIP provided for this audit did not contain the original image files. Upload the original photography to the WordPress Media Library and assign it to the relevant posts.

## REST API

- `/wp-json/wp/v2/projects`
- `/wp-json/wp/v2/people`
- `/wp-json/wp/v2/services`
- `/wp-json/wp/v2/posts`
- `/wp-json/gyan-cineart/v1/settings`

Each content endpoint includes a `normalized` object matching the React frontend schema. Public endpoints return published content; WordPress Admin remains the source of truth for create, edit, publish, draft and delete operations.

## Setup

1. Install and activate this plugin.
2. Install and activate ACF Free.
3. Set the hero image and logo under **Site Settings**.
4. Add a Featured Image to each Project, Person, Service and Blog post.
5. Create or edit content using the matching WordPress menu.
