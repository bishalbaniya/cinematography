<?php
/**
 * Flexible Project Content Sections
 *
 * Stores an ordered list of content sections per project. Projects without
 * saved sections fall back to a legacy section map built from the existing
 * project fields, so no content is lost during migration.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

const GYAN_PROJECT_SECTIONS_META = '_gyan_project_sections';

/**
 * Supported section types.
 */
function gyan_section_types() {
    return array(
        'text'      => __( 'Text / Rich Content', 'gyan-cineart-core' ),
        'gallery'   => __( 'Image Gallery', 'gyan-cineart-core' ),
        'video'     => __( 'Video', 'gyan-cineart-core' ),
        'bullets'   => __( 'Bullet Points', 'gyan-cineart-core' ),
        'stats'     => __( 'Statistics / Highlights', 'gyan-cineart-core' ),
        'equipment' => __( 'Equipment / Production Standards', 'gyan-cineart-core' ),
    );
}

/**
 * Starting templates shown in the "Add Section" picker.
 */
function gyan_section_templates() {
    return array(
        array( 'key' => 'narrative', 'label' => __( 'Narrative Synopsis & Vision', 'gyan-cineart-core' ), 'type' => 'text', 'heading' => 'PROJECT OVERVIEW', 'eyebrow' => 'NARRATIVE SYNOPSIS & VISION', 'placement' => 'main' ),
        array( 'key' => 'overview', 'label' => __( 'Project Overview', 'gyan-cineart-core' ), 'type' => 'text', 'heading' => 'PROJECT OVERVIEW', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'technical', 'label' => __( 'Technical & Field Execution', 'gyan-cineart-core' ), 'type' => 'bullets', 'heading' => 'TECHNICAL & FIELD EXECUTION', 'eyebrow' => 'ON-SET DISCIPLINE', 'placement' => 'main' ),
        array( 'key' => 'bts', 'label' => __( 'Behind The Scenes Stills', 'gyan-cineart-core' ), 'type' => 'gallery', 'heading' => 'BEHIND THE SCENES STILLS', 'eyebrow' => 'FIELD DOCUMENTATION', 'placement' => 'main' ),
        array( 'key' => 'acclaim', 'label' => __( 'Industry Acclaim', 'gyan-cineart-core' ), 'type' => 'text', 'heading' => 'INDUSTRY ACCLAIM', 'eyebrow' => '', 'placement' => 'sidebar' ),
        array( 'key' => 'standards', 'label' => __( 'Production Standards', 'gyan-cineart-core' ), 'type' => 'equipment', 'heading' => 'PRODUCTION STANDARDS', 'eyebrow' => '', 'placement' => 'sidebar' ),
        array( 'key' => 'video', 'label' => __( 'Project Video', 'gyan-cineart-core' ), 'type' => 'video', 'heading' => 'PROJECT VIDEO', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'stats', 'label' => __( 'Project Highlights', 'gyan-cineart-core' ), 'type' => 'stats', 'heading' => 'PROJECT HIGHLIGHTS', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-text', 'label' => __( 'Custom Text Section', 'gyan-cineart-core' ), 'type' => 'text', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-gallery', 'label' => __( 'Custom Image Gallery', 'gyan-cineart-core' ), 'type' => 'gallery', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-video', 'label' => __( 'Custom Video Section', 'gyan-cineart-core' ), 'type' => 'video', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-bullets', 'label' => __( 'Custom Bullet Points', 'gyan-cineart-core' ), 'type' => 'bullets', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-stats', 'label' => __( 'Custom Statistics', 'gyan-cineart-core' ), 'type' => 'stats', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
        array( 'key' => 'custom-equipment', 'label' => __( 'Custom Equipment / Standards', 'gyan-cineart-core' ), 'type' => 'equipment', 'heading' => '', 'eyebrow' => '', 'placement' => 'main' ),
    );
}

/**
 * Normalize the project gallery into a single {id, src, alt, caption} list.
 * Shared by the REST response and the legacy section builder.
 */
function gyan_get_project_gallery( $post_id ) {
    $gallery = array();

    if ( metadata_exists( 'post', $post_id, '_gyan_bts_gallery_data' ) ) {
        $saved = get_post_meta( $post_id, '_gyan_bts_gallery_data', true );
        if ( is_string( $saved ) ) {
            $saved = json_decode( $saved, true );
        }
        if ( is_array( $saved ) ) {
            foreach ( $saved as $item ) {
                $att_id = isset( $item['id'] ) ? (int) $item['id'] : 0;
                if ( $att_id > 0 ) {
                    $full_url = wp_get_attachment_image_url( $att_id, 'full' );
                    $alt_val  = get_post_meta( $att_id, '_wp_attachment_image_alt', true );
                    $caption  = ! empty( $item['caption'] ) ? $item['caption'] : wp_get_attachment_caption( $att_id );
                    $gallery[] = array(
                        'id'      => $att_id,
                        'src'     => $full_url ? $full_url : ( isset( $item['url'] ) ? $item['url'] : '' ),
                        'caption' => $caption,
                        'alt'     => ! empty( $alt_val ) ? $alt_val : $caption,
                        'sizes'   => array(
                            'thumbnail' => wp_get_attachment_image_url( $att_id, 'thumbnail' ),
                            'medium'    => wp_get_attachment_image_url( $att_id, 'medium' ),
                            'large'     => wp_get_attachment_image_url( $att_id, 'large' ),
                            'full'      => $full_url,
                        ),
                    );
                } elseif ( ! empty( $item['url'] ) ) {
                    $gallery[] = array(
                        'src'     => $item['url'],
                        'caption' => isset( $item['caption'] ) ? $item['caption'] : '',
                        'alt'     => isset( $item['caption'] ) ? $item['caption'] : '',
                    );
                }
            }
        }
        return $gallery;
    }

    // Legacy seeded projects store a JSON/plain array of {src, caption}.
    $raw   = get_post_meta( $post_id, 'bts_gallery', true );
    $items = function_exists( 'gyan_parse_array_field' ) ? gyan_parse_array_field( $raw ) : array();
    foreach ( $items as $item ) {
        if ( is_array( $item ) ) {
            $src = isset( $item['src'] ) ? $item['src'] : ( isset( $item['url'] ) ? $item['url'] : '' );
            if ( $src ) {
                $gallery[] = array(
                    'src'     => $src,
                    'caption' => isset( $item['caption'] ) ? $item['caption'] : '',
                    'alt'     => isset( $item['caption'] ) ? $item['caption'] : '',
                );
            }
        } elseif ( is_string( $item ) && '' !== trim( $item ) ) {
            $gallery[] = array( 'src' => $item, 'caption' => '', 'alt' => '' );
        }
    }
    return $gallery;
}

/**
 * Convert plain text into safe paragraph HTML.
 */
function gyan_text_to_section_html( $text ) {
    $paragraphs = preg_split( '/\r\n\s*\r\n|\n\s*\n/', trim( (string) $text ) );
    $html       = '';
    foreach ( (array) $paragraphs as $paragraph ) {
        $paragraph = trim( $paragraph );
        if ( '' !== $paragraph ) {
            $html .= '<p>' . esc_html( $paragraph ) . '</p>';
        }
    }
    return $html;
}

/**
 * Build the legacy (pre-sections) content map from existing project fields.
 */
function gyan_build_legacy_project_sections( $post_id ) {
    $post = get_post( $post_id );
    if ( ! $post ) {
        return array();
    }

    $sections = array();
    $order    = 0;

    $description = ! empty( $post->post_content )
        ? wp_strip_all_tags( $post->post_content )
        : (string) get_post_meta( $post_id, 'short_description', true );
    $description_html = gyan_text_to_section_html( $description );
    if ( '' !== $description_html ) {
        $sections[] = array(
            'id'        => 'overview',
            'type'      => 'text',
            'heading'   => 'PROJECT OVERVIEW',
            'eyebrow'   => 'NARRATIVE SYNOPSIS & VISION',
            'placement' => 'main',
            'enabled'   => true,
            'order'     => ++$order,
            'content'   => array( 'html' => $description_html ),
        );
    }

    $highlights = function_exists( 'gyan_parse_array_field' )
        ? gyan_parse_array_field( get_post_meta( $post_id, 'highlights', true ) )
        : array();
    if ( ! empty( $highlights ) ) {
        $sections[] = array(
            'id'        => 'technical',
            'type'      => 'bullets',
            'heading'   => 'TECHNICAL & FIELD EXECUTION',
            'eyebrow'   => 'ON-SET DISCIPLINE',
            'placement' => 'main',
            'enabled'   => true,
            'order'     => ++$order,
            'content'   => array( 'items' => array_values( $highlights ) ),
        );
    }

    $gallery = gyan_get_project_gallery( $post_id );
    if ( ! empty( $gallery ) ) {
        $sections[] = array(
            'id'        => 'gallery',
            'type'      => 'gallery',
            'heading'   => 'BEHIND THE SCENES STILLS',
            'eyebrow'   => 'FIELD DOCUMENTATION',
            'placement' => 'main',
            'enabled'   => true,
            'order'     => ++$order,
            'content'   => array( 'images' => $gallery ),
        );
    }

    $impact = (string) get_post_meta( $post_id, 'impact', true );
    if ( '' !== trim( $impact ) ) {
        $sections[] = array(
            'id'        => 'impact',
            'type'      => 'text',
            'heading'   => 'INDUSTRY ACCLAIM',
            'eyebrow'   => '',
            'placement' => 'sidebar',
            'enabled'   => true,
            'order'     => ++$order,
            'content'   => array( 'html' => gyan_text_to_section_html( $impact ) ),
        );
    }

    $tools = function_exists( 'gyan_parse_array_field' )
        ? gyan_parse_array_field( get_post_meta( $post_id, 'tools', true ) )
        : array();
    if ( ! empty( $tools ) ) {
        $sections[] = array(
            'id'        => 'standards',
            'type'      => 'equipment',
            'heading'   => 'PRODUCTION STANDARDS',
            'eyebrow'   => '',
            'placement' => 'sidebar',
            'enabled'   => true,
            'order'     => ++$order,
            'content'   => array( 'items' => array_values( $tools ) ),
        );
    }

    return $sections;
}

/**
 * Sanitize a raw section list. Unknown types are dropped, all output escaped.
 */
function gyan_sanitize_project_sections( $items ) {
    if ( ! is_array( $items ) ) {
        return array();
    }

    $types   = array_keys( gyan_section_types() );
    $clean   = array();
    $used_id = array();

    foreach ( $items as $item ) {
        if ( ! is_array( $item ) ) {
            continue;
        }

        $type = isset( $item['type'] ) ? sanitize_key( $item['type'] ) : '';
        if ( ! in_array( $type, $types, true ) ) {
            continue;
        }

        $id = isset( $item['id'] ) ? sanitize_key( $item['id'] ) : '';
        if ( '' === $id ) {
            $id = $type;
        }
        $base = $id;
        $n    = 2;
        while ( isset( $used_id[ $id ] ) ) {
            $id = $base . '-' . $n;
            $n++;
        }
        $used_id[ $id ] = true;

        $content = isset( $item['content'] ) && is_array( $item['content'] ) ? $item['content'] : array();
        $data    = array(
            'html'        => '',
            'items'       => array(),
            'images'      => array(),
            'url'         => '',
            'thumbnail'   => '',
            'description' => '',
        );

        $data['html']        = isset( $content['html'] ) ? wp_kses_post( $content['html'] ) : '';
        $data['description'] = isset( $content['description'] ) ? wp_kses_post( $content['description'] ) : '';
        $data['url']         = isset( $content['url'] ) ? esc_url_raw( $content['url'] ) : '';
        $data['thumbnail']   = isset( $content['thumbnail'] ) ? esc_url_raw( $content['thumbnail'] ) : '';

        $raw_items = isset( $content['items'] ) && is_array( $content['items'] ) ? $content['items'] : array();
        foreach ( $raw_items as $raw_item ) {
            if ( 'stats' === $type ) {
                if ( is_array( $raw_item ) ) {
                    $label = isset( $raw_item['label'] ) ? sanitize_text_field( $raw_item['label'] ) : '';
                    $value = isset( $raw_item['value'] ) ? sanitize_text_field( $raw_item['value'] ) : '';
                } else {
                    $parts = explode( '|', (string) $raw_item, 2 );
                    $label = sanitize_text_field( trim( $parts[0] ) );
                    $value = isset( $parts[1] ) ? sanitize_text_field( trim( $parts[1] ) ) : '';
                }
                if ( '' !== $label || '' !== $value ) {
                    $data['items'][] = array( 'label' => $label, 'value' => $value );
                }
            } elseif ( is_scalar( $raw_item ) ) {
                $text = sanitize_text_field( (string) $raw_item );
                if ( '' !== $text ) {
                    $data['items'][] = $text;
                }
            }
        }

        $raw_images = isset( $content['images'] ) && is_array( $content['images'] ) ? $content['images'] : array();
        foreach ( $raw_images as $raw_image ) {
            if ( ! is_array( $raw_image ) ) {
                continue;
            }
            $src = isset( $raw_image['src'] ) ? $raw_image['src'] : ( isset( $raw_image['url'] ) ? $raw_image['url'] : '' );
            $src = esc_url_raw( $src );
            if ( '' === $src ) {
                continue;
            }
            $data['images'][] = array(
                'id'      => isset( $raw_image['id'] ) ? absint( $raw_image['id'] ) : 0,
                'src'     => $src,
                'alt'     => isset( $raw_image['alt'] ) ? sanitize_text_field( $raw_image['alt'] ) : '',
                'caption' => isset( $raw_image['caption'] ) ? sanitize_text_field( $raw_image['caption'] ) : '',
            );
        }

        $clean[] = array(
            'id'        => $id,
            'type'      => $type,
            'heading'   => isset( $item['heading'] ) ? sanitize_text_field( $item['heading'] ) : '',
            'eyebrow'   => isset( $item['eyebrow'] ) ? sanitize_text_field( $item['eyebrow'] ) : '',
            'placement' => ( isset( $item['placement'] ) && 'sidebar' === $item['placement'] ) ? 'sidebar' : 'main',
            'enabled'   => array_key_exists( 'enabled', $item ) ? (bool) $item['enabled'] : true,
            'order'     => isset( $item['order'] ) ? (int) $item['order'] : count( $clean ) + 1,
            'content'   => $data,
        );
    }

    usort( $clean, function( $a, $b ) {
        return $a['order'] <=> $b['order'];
    } );

    return $clean;
}

/**
 * Get saved sections, or derive them from legacy fields when none are saved.
 */
function gyan_get_project_sections( $post_id ) {
    if ( metadata_exists( 'post', $post_id, GYAN_PROJECT_SECTIONS_META ) ) {
        $raw   = get_post_meta( $post_id, GYAN_PROJECT_SECTIONS_META, true );
        $items = is_string( $raw ) ? json_decode( $raw, true ) : $raw;
        return is_array( $items ) ? gyan_sanitize_project_sections( $items ) : array();
    }
    return gyan_build_legacy_project_sections( $post_id );
}

/**
 * Enqueue editor scripts for the section meta box.
 */
function gyan_enqueue_sections_admin_assets( $hook ) {
    global $post;

    $is_project_screen = ( 'post.php' === $hook || 'post-new.php' === $hook )
        && isset( $post->post_type ) && 'projects' === $post->post_type;

    if ( $is_project_screen ) {
        wp_enqueue_media();
        wp_enqueue_editor();
        wp_enqueue_script( 'jquery-ui-sortable' );
    }
}
add_action( 'admin_enqueue_scripts', 'gyan_enqueue_sections_admin_assets' );

/**
 * Register the sections meta box.
 */
function gyan_register_sections_metabox() {
    add_meta_box(
        'gyan_project_sections_meta',
        __( 'Project Content Sections', 'gyan-cineart-core' ),
        'gyan_render_sections_metabox',
        'projects',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'gyan_register_sections_metabox' );

/**
 * Render the section manager.
 */
function gyan_render_sections_metabox( $post ) {
    wp_nonce_field( 'gyan_sections_nonce_action', 'gyan_sections_nonce' );

    $has_saved = metadata_exists( 'post', $post->ID, GYAN_PROJECT_SECTIONS_META );
    $sections  = gyan_get_project_sections( $post->ID );

    $config = array(
        'sections'  => array_values( $sections ),
        'templates' => gyan_section_templates(),
        'types'     => gyan_section_types(),
    );
    ?>
    <div id="gyan-sections-app">
        <p class="description">
            <?php if ( $has_saved ) : ?>
                <?php _e( 'Reorder sections by dragging the ☰ handle or using the arrows. Disable a section to hide it without deleting its content. Leave the heading empty to render the content without a heading.', 'gyan-cineart-core' ); ?>
            <?php else : ?>
                <?php _e( 'These sections were generated automatically from the existing project fields. Editing and saving this project will store them as managed sections — no content is removed.', 'gyan-cineart-core' ); ?>
            <?php endif; ?>
        </p>

        <div id="gyan-sections-list"></div>
        <p id="gyan-sections-empty" class="description" style="display:none;">
            <?php _e( 'No sections yet. Add one below.', 'gyan-cineart-core' ); ?>
        </p>

        <div class="gyan-sections-add">
            <select id="gyan-section-template">
                <?php foreach ( gyan_section_templates() as $template ) : ?>
                    <option value="<?php echo esc_attr( $template['key'] ); ?>"><?php echo esc_html( $template['label'] ); ?></option>
                <?php endforeach; ?>
            </select>
            <button type="button" class="button button-primary" id="gyan-add-section">
                <?php _e( 'Add Section', 'gyan-cineart-core' ); ?>
            </button>
        </div>

        <input type="hidden" name="gyan_sections_json" id="gyan_sections_json" value="" />
    </div>

    <style>
        #gyan-sections-app .gyan-section-card { border: 1px solid #c3c4c7; background: #fff; margin-bottom: 12px; border-radius: 4px; }
        #gyan-sections-app .gyan-section-card__head { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: #f6f7f7; border-bottom: 1px solid #dcdcde; flex-wrap: wrap; }
        #gyan-sections-app .gyan-section-handle { cursor: move; color: #646970; font-size: 16px; }
        #gyan-sections-app .gyan-section-type-label { font-weight: 600; }
        #gyan-sections-app .gyan-section-id { color: #787c82; font-family: monospace; font-size: 11px; }
        #gyan-sections-app .gyan-section-enabled { margin-left: auto; display: flex; align-items: center; gap: 4px; }
        #gyan-sections-app .gyan-section-card__body { padding: 12px; }
        #gyan-sections-app .gyan-section-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 10px; }
        #gyan-sections-app .gyan-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
        #gyan-sections-app .gyan-field__label { font-size: 12px; font-weight: 600; color: #50575e; }
        #gyan-sections-app .gyan-field--full { grid-column: 1 / -1; }
        #gyan-sections-app .gyan-section-gallery { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
        #gyan-sections-app .gyan-section-gallery__item { position: relative; width: 110px; }
        #gyan-sections-app .gyan-section-gallery__item img { width: 100%; height: 74px; object-fit: cover; display: block; border-radius: 3px; }
        #gyan-sections-app .gyan-section-gallery__remove { position: absolute; top: 2px; right: 2px; background: #fff; border: 1px solid #c3c4c7; border-radius: 3px; cursor: pointer; line-height: 1; padding: 2px 5px; color: #b32d2e; }
        #gyan-sections-app .gyan-section-gallery__caption { width: 100%; font-size: 11px; margin-top: 3px; }
        #gyan-sections-app .gyan-video-thumb { max-width: 160px; display: block; margin: 6px 0; border-radius: 3px; }
        #gyan-sections-app .gyan-sections-add { display: flex; gap: 8px; align-items: center; margin-top: 12px; }
        @media (max-width: 782px) { #gyan-sections-app .gyan-section-fields { grid-template-columns: 1fr; } }
    </style>

    <script>
    window.gyanSectionsConfig = <?php echo wp_json_encode( $config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ); ?>;
    (function () {
        var cfg = window.gyanSectionsConfig || {};
        var list = document.getElementById('gyan-sections-list');
        var hidden = document.getElementById('gyan_sections_json');
        var emptyNote = document.getElementById('gyan-sections-empty');
        var templateSelect = document.getElementById('gyan-section-template');
        var addButton = document.getElementById('gyan-add-section');
        if (!list || !hidden) { return; }

        var sections = (cfg.sections || []).map(normalize);
        var editorSeq = 0;

        function normalize(section) {
            section = section || {};
            var content = section.content || {};
            return {
                id: section.id || '',
                type: section.type || 'text',
                heading: section.heading || '',
                eyebrow: section.eyebrow || '',
                placement: section.placement === 'sidebar' ? 'sidebar' : 'main',
                enabled: section.enabled !== false,
                order: section.order || 0,
                content: {
                    html: content.html || '',
                    items: Array.isArray(content.items) ? content.items : [],
                    images: Array.isArray(content.images) ? content.images : [],
                    url: content.url || '',
                    thumbnail: content.thumbnail || '',
                    description: content.description || ''
                }
            };
        }

        function el(tag, className, text) {
            var node = document.createElement(tag);
            if (className) { node.className = className; }
            if (typeof text !== 'undefined') { node.textContent = text; }
            return node;
        }

        function field(labelText, control, full) {
            var wrap = el('label', 'gyan-field' + (full ? ' gyan-field--full' : ''));
            wrap.appendChild(el('span', 'gyan-field__label', labelText));
            wrap.appendChild(control);
            return wrap;
        }

        function textInput(value, onInput, placeholder) {
            var input = document.createElement('input');
            input.type = 'text';
            input.className = 'widefat';
            input.value = value || '';
            if (placeholder) { input.placeholder = placeholder; }
            input.addEventListener('input', function () { onInput(input.value); });
            return input;
        }

        function textArea(value, onInput, rows, placeholder) {
            var area = document.createElement('textarea');
            area.className = 'widefat';
            area.rows = rows || 4;
            area.value = value || '';
            area.textContent = value || '';
            if (placeholder) { area.placeholder = placeholder; }
            area.addEventListener('input', function () { onInput(area.value); });
            return area;
        }

        function lines(value) {
            return String(value || '').split(/\r?\n/).map(function (line) {
                return line.trim();
            }).filter(function (line) {
                return line !== '';
            });
        }

        function statsToText(items) {
            return (items || []).map(function (item) {
                if (typeof item === 'string') { return item; }
                return (item.label || '') + ' | ' + (item.value || '');
            }).join('\n');
        }

        function textToStats(value) {
            return lines(value).map(function (line) {
                var parts = line.split('|');
                return { label: (parts[0] || '').trim(), value: (parts[1] || '').trim() };
            }).filter(function (item) {
                return item.label || item.value;
            });
        }

        function buildCard(section, index) {
            var card = el('div', 'gyan-section-card');
            card.setAttribute('data-sec-id', section.id);

            var head = el('div', 'gyan-section-card__head');
            var handle = el('span', 'gyan-section-handle', '☰');
            handle.title = 'Drag to reorder';
            head.appendChild(handle);
            head.appendChild(el('span', 'gyan-section-type-label', (cfg.types && cfg.types[section.type]) || section.type));
            head.appendChild(el('span', 'gyan-section-id', '#' + section.id));

            var enabledWrap = el('label', 'gyan-section-enabled');
            var enabled = document.createElement('input');
            enabled.type = 'checkbox';
            enabled.checked = section.enabled;
            enabled.addEventListener('change', function () { section.enabled = enabled.checked; sync(); });
            enabledWrap.appendChild(enabled);
            enabledWrap.appendChild(document.createTextNode(' Visible'));
            head.appendChild(enabledWrap);

            var up = el('button', 'button', '▲');
            up.type = 'button';
            up.title = 'Move up';
            up.addEventListener('click', function () {
                if (index > 0) {
                    sections[index] = sections[index - 1];
                    sections[index - 1] = section;
                    render();
                }
            });
            head.appendChild(up);

            var down = el('button', 'button', '▼');
            down.type = 'button';
            down.title = 'Move down';
            down.addEventListener('click', function () {
                if (index < sections.length - 1) {
                    sections[index] = sections[index + 1];
                    sections[index + 1] = section;
                    render();
                }
            });
            head.appendChild(down);

            var remove = el('button', 'button', 'Remove');
            remove.type = 'button';
            remove.addEventListener('click', function () {
                if (window.confirm('Delete this section? Its content will be removed from the project when saved.')) {
                    sections.splice(index, 1);
                    render();
                }
            });
            head.appendChild(remove);
            card.appendChild(head);

            var body = el('div', 'gyan-section-card__body');
            var fields = el('div', 'gyan-section-fields');
            fields.appendChild(field('Section heading (leave empty to hide)', textInput(section.heading, function (v) { section.heading = v; sync(); }, 'e.g. PRODUCTION GALLERY')));
            fields.appendChild(field('Eyebrow label (optional)', textInput(section.eyebrow, function (v) { section.eyebrow = v; sync(); }, 'e.g. FIELD DOCUMENTATION')));
            var placement = document.createElement('select');
            placement.className = 'widefat';
            [['main', 'Main column'], ['sidebar', 'Sidebar']].forEach(function (option) {
                var opt = document.createElement('option');
                opt.value = option[0];
                opt.textContent = option[1];
                placement.appendChild(opt);
            });
            placement.value = section.placement;
            placement.addEventListener('change', function () { section.placement = placement.value; sync(); });
            fields.appendChild(field('Placement', placement));
            body.appendChild(fields);

            body.appendChild(buildContent(section));
            card.appendChild(body);
            return card;
        }

        function buildContent(section) {
            var wrap = el('div', 'gyan-section-content');

            if (section.type === 'text') {
                var editor = textArea(section.content.html, function (v) { section.content.html = v; }, 6, 'Write the section content…');
                editor.className = 'widefat gyan-sec-html';
                wrap.appendChild(field('Content', editor, true));
            }

            if (section.type === 'bullets' || section.type === 'equipment') {
                var items = textArea(section.content.items.join('\n'), function (v) {
                    section.content.items = lines(v);
                }, 5, 'One item per line');
                wrap.appendChild(field(section.type === 'equipment' ? 'Equipment / standards (one per line)' : 'Bullet points (one per line)', items, true));
            }

            if (section.type === 'stats') {
                var stats = textArea(statsToText(section.content.items), function (v) {
                    section.content.items = textToStats(v);
                }, 4, 'Label | Value\nAwards | 4 National Film Awards');
                wrap.appendChild(field('Statistics (one "Label | Value" pair per line)', stats, true));
            }

            if (section.type === 'gallery') {
                var galleryWrap = el('div', 'gyan-field gyan-field--full');
                galleryWrap.appendChild(el('span', 'gyan-field__label', 'Images'));
                var grid = el('div', 'gyan-section-gallery');
                (section.content.images || []).forEach(function (image, imageIndex) {
                    var item = el('div', 'gyan-section-gallery__item');
                    var img = document.createElement('img');
                    img.src = image.src;
                    img.alt = image.alt || '';
                    item.appendChild(img);

                    var removeImage = el('button', 'gyan-section-gallery__remove', '✕');
                    removeImage.type = 'button';
                    removeImage.title = 'Remove image';
                    removeImage.addEventListener('click', function () {
                        section.content.images.splice(imageIndex, 1);
                        render();
                    });
                    item.appendChild(removeImage);

                    var caption = textInput(image.caption || '', function (v) { image.caption = v; sync(); }, 'Caption (optional)');
                    caption.className = 'gyan-section-gallery__caption';
                    item.appendChild(caption);

                    var alt = textInput(image.alt || '', function (v) { image.alt = v; sync(); }, 'Alt text (optional)');
                    alt.className = 'gyan-section-gallery__caption';
                    item.appendChild(alt);
                    grid.appendChild(item);
                });
                galleryWrap.appendChild(grid);

                var addImages = el('button', 'button', 'Add / Select Images');
                addImages.type = 'button';
                addImages.addEventListener('click', function () { pickImages(section); });
                galleryWrap.appendChild(addImages);
                wrap.appendChild(galleryWrap);
            }

            if (section.type === 'video') {
                wrap.appendChild(field('Video URL (YouTube, Vimeo or MP4/WebM)', textInput(section.content.url, function (v) { section.content.url = v; sync(); }, 'https://…'), true));
                var thumbWrap = el('div', 'gyan-field gyan-field--full');
                thumbWrap.appendChild(el('span', 'gyan-field__label', 'Video thumbnail (optional)'));
                if (section.content.thumbnail) {
                    var thumb = document.createElement('img');
                    thumb.src = section.content.thumbnail;
                    thumb.className = 'gyan-video-thumb';
                    thumb.alt = '';
                    thumbWrap.appendChild(thumb);
                }
                var pickThumb = el('button', 'button', section.content.thumbnail ? 'Change Thumbnail' : 'Select Thumbnail');
                pickThumb.type = 'button';
                pickThumb.addEventListener('click', function () { pickThumbnail(section); });
                thumbWrap.appendChild(pickThumb);
                if (section.content.thumbnail) {
                    var clearThumb = el('button', 'button', 'Remove Thumbnail');
                    clearThumb.type = 'button';
                    clearThumb.style.marginLeft = '6px';
                    clearThumb.addEventListener('click', function () {
                        section.content.thumbnail = '';
                        render();
                    });
                    thumbWrap.appendChild(clearThumb);
                }
                wrap.appendChild(thumbWrap);
                wrap.appendChild(field('Video description (optional)', textArea(section.content.description, function (v) { section.content.description = v; sync(); }, 3), true));
            }

            return wrap;
        }

        function pickImages(section) {
            if (!window.wp || !wp.media) { return; }
            var frame = wp.media({
                title: 'Select Gallery Images',
                button: { text: 'Add to Section' },
                multiple: true,
                library: { type: 'image' }
            });
            frame.on('select', function () {
                frame.state().get('selection').each(function (attachment) {
                    var att = attachment.toJSON();
                    section.content.images.push({
                        id: att.id,
                        src: att.url,
                        alt: att.alt || att.title || '',
                        caption: att.caption || att.title || ''
                    });
                });
                render();
            });
            frame.open();
        }

        function pickThumbnail(section) {
            if (!window.wp || !wp.media) { return; }
            var frame = wp.media({
                title: 'Select Video Thumbnail',
                button: { text: 'Use Image' },
                multiple: false,
                library: { type: 'image' }
            });
            frame.on('select', function () {
                var att = frame.state().get('selection').first().toJSON();
                var sizes = att.sizes || {};
                section.content.thumbnail = sizes.large ? sizes.large.url : att.url;
                render();
            });
            frame.open();
        }

        function findSection(id) {
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].id === id) { return sections[i]; }
            }
            return null;
        }

        function pullEditors() {
            Array.prototype.forEach.call(list.querySelectorAll('.gyan-section-card'), function (card) {
                var section = findSection(card.getAttribute('data-sec-id'));
                var area = card.querySelector('textarea.gyan-sec-html');
                if (!area || !section) { return; }
                var editor = window.tinymce && area.id ? tinymce.get(area.id) : null;
                // Only trust an editor after its init event has fired; reading it
                // mid-initialization returns empty content and would wipe the data.
                if (editor && area.getAttribute('data-editor-ready') === '1') {
                    area.value = editor.getContent();
                }
                section.content.html = area.value;
            });
        }

        function teardownEditors() {
            pullEditors();
            if (!window.wp || !wp.editor) { return; }
            Array.prototype.forEach.call(list.querySelectorAll('textarea.gyan-sec-html'), function (area) {
                if (!area.id) { return; }
                try { wp.editor.remove(area.id); } catch (e) {}
            });
        }

        function initEditors() {
            // Editor scripts are printed in the admin footer, after this meta
            // box markup; wait until they are actually available.
            if (!window.wp || !wp.editor || !window.tinymce) { return; }
            Array.prototype.forEach.call(list.querySelectorAll('textarea.gyan-sec-html'), function (area) {
                if (!area.id) {
                    editorSeq += 1;
                    area.id = 'gyan-sec-html-' + editorSeq;
                }
                if (tinymce.get(area.id)) { return; }
                var initial = area.value;
                var section = findSection(area.closest('.gyan-section-card').getAttribute('data-sec-id'));
                wp.editor.initialize(area.id, {
                    tinymce: {
                        toolbar1: 'bold,italic,bullist,numlist,link,unlink,undo,redo',
                        block_formats: 'Paragraph=p;Heading 3=h3;Heading 4=h4',
                        height: 160,
                        setup: function (editor) {
                            editor.on('init', function () {
                                if (!editor.getContent() && initial) {
                                    editor.setContent(initial);
                                }
                                area.value = editor.getContent();
                                if (section) { section.content.html = area.value; }
                                area.setAttribute('data-editor-ready', '1');
                            });
                            editor.on('change keyup undo redo', function () {
                                area.value = editor.getContent();
                                if (section) { section.content.html = area.value; }
                            });
                        }
                    },
                    quicktags: true,
                    mediaButtons: false
                });
            });
        }

        function sync() {
            pullEditors();
            sections.forEach(function (section, index) { section.order = index + 1; });
            hidden.value = JSON.stringify(sections);
            emptyNote.style.display = sections.length ? 'none' : 'block';
        }

        function render() {
            teardownEditors();
            sync();
            list.innerHTML = '';
            sections.forEach(function (section, index) {
                list.appendChild(buildCard(section, index));
            });
            initEditors();
            sync();
        }

        if (window.jQuery && window.jQuery.fn.sortable) {
            window.jQuery(list).sortable({
                handle: '.gyan-section-handle',
                items: '.gyan-section-card',
                opacity: 0.8,
                start: function () { teardownEditors(); },
                update: function () {
                    var order = [];
                    Array.prototype.forEach.call(list.querySelectorAll('.gyan-section-card'), function (card) {
                        order.push(card.getAttribute('data-sec-id'));
                    });
                    sections.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
                    window.setTimeout(render, 0);
                }
            });
        }

        addButton.addEventListener('click', function () {
            var key = templateSelect.value;
            var template = null;
            (cfg.templates || []).forEach(function (candidate) {
                if (candidate.key === key) { template = candidate; }
            });
            if (!template) { return; }
            sections.push(normalize({
                id: template.type + '-' + Date.now().toString(36),
                type: template.type,
                heading: template.heading,
                eyebrow: template.eyebrow,
                placement: template.placement,
                enabled: true,
                content: {}
            }));
            render();
        });

        var form = document.getElementById('post');
        if (form) {
            form.addEventListener('submit', sync);
        }

        window.addEventListener('load', function () {
            initEditors();
            sync();
        });

        render();
    })();
    </script>
    <?php
}

/**
 * Persist sections. Stored as an empty JSON array when the client deletes all
 * sections, so the legacy fallback does not silently restore them.
 */
function gyan_save_project_sections_meta( $post_id, $post ) {
    if ( ! isset( $_POST['gyan_sections_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['gyan_sections_nonce'] ) ), 'gyan_sections_nonce_action' ) ) {
        return;
    }
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }
    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }
    if ( 'projects' !== $post->post_type ) {
        return;
    }
    if ( ! isset( $_POST['gyan_sections_json'] ) ) {
        return;
    }

    $items = json_decode( wp_unslash( $_POST['gyan_sections_json'] ), true );
    $clean = gyan_sanitize_project_sections( is_array( $items ) ? $items : array() );

    // Store the array directly: update_post_meta() unslashes strings, which
    // corrupts escaped JSON quotes and unicode escapes.
    update_post_meta( $post_id, GYAN_PROJECT_SECTIONS_META, $clean );
}
add_action( 'save_post', 'gyan_save_project_sections_meta', 10, 2 );
