<?php
/**
 * Custom WordPress Media Library Behind-the-Scenes Gallery for Projects
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Enqueue WordPress Media Library scripts on Project edit screens & Settings page
 */
function gyan_enqueue_gallery_admin_assets( $hook ) {
    global $post;

    $is_project_screen = ( 'post.php' === $hook || 'post-new.php' === $hook ) && isset( $post->post_type ) && 'projects' === $post->post_type;
    $is_settings_screen = ( 'toplevel_page_gyan-cineart-settings' === $hook );

    if ( $is_project_screen || $is_settings_screen ) {
        wp_enqueue_media();
        wp_enqueue_script( 'jquery-ui-sortable' );
    }
}
add_action( 'admin_enqueue_scripts', 'gyan_enqueue_gallery_admin_assets' );

/**
 * Register Meta Box for Projects
 */
function gyan_register_gallery_metabox() {
    add_meta_box(
        'gyan_bts_gallery_meta',
        __( 'Behind the Scenes Gallery (WordPress Media Library)', 'gyan-cineart-core' ),
        'gyan_render_bts_gallery_metabox',
        'projects',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'gyan_register_gallery_metabox' );

/**
 * Render Meta Box HTML
 */
function gyan_render_bts_gallery_metabox( $post ) {
    wp_nonce_field( 'gyan_bts_gallery_nonce_action', 'gyan_bts_gallery_nonce' );

    // Retrieve saved gallery data
    $saved_data = get_post_meta( $post->ID, '_gyan_bts_gallery_data', true );
    $gallery_items = array();

    if ( ! empty( $saved_data ) ) {
        $decoded = is_array( $saved_data ) ? $saved_data : json_decode( $saved_data, true );
        if ( is_array( $decoded ) ) {
            $gallery_items = $decoded;
        }
    }

    // Fallback: If no attachment items are saved yet, check legacy bts_gallery meta
    if ( empty( $gallery_items ) ) {
        $legacy_raw = get_post_meta( $post->ID, 'bts_gallery', true );
        if ( ! empty( $legacy_raw ) ) {
            $legacy = is_array( $legacy_raw ) ? $legacy_raw : json_decode( $legacy_raw, true );
            if ( is_array( $legacy ) ) {
                foreach ( $legacy as $item ) {
                    $gallery_items[] = array(
                        'id'      => 0,
                        'url'     => $item['src'] ?? '',
                        'caption' => $item['caption'] ?? '',
                    );
                }
            }
        }
    }
    ?>
    <style>
        .gyan-gallery-wrap {
            padding: 10px 0;
        }
        .gyan-gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 16px;
            margin: 16px 0;
            min-height: 50px;
        }
        .gyan-gallery-card {
            background: #fff;
            border: 1px solid #c3c4c7;
            border-radius: 4px;
            padding: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            display: flex;
            flex-direction: column;
            position: relative;
            cursor: grab;
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gyan-gallery-card:hover {
            border-color: #2271b1;
            box-shadow: 0 2px 6px rgba(0,0,0,0.12);
        }
        .gyan-gallery-thumb-wrap {
            position: relative;
            width: 100%;
            height: 120px;
            background: #f0f0f1;
            border-radius: 3px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .gyan-gallery-thumb {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .gyan-gallery-card-controls {
            margin-top: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 4px;
        }
        .gyan-gallery-caption-input {
            width: 100%;
            margin-top: 8px;
            font-size: 12px;
            padding: 4px 6px;
        }
        .gyan-gallery-btn-remove {
            color: #b32d2e;
            cursor: pointer;
            border: none;
            background: transparent;
            font-size: 14px;
            padding: 2px 6px;
            border-radius: 3px;
        }
        .gyan-gallery-btn-remove:hover {
            background: #fcf0f1;
        }
        .gyan-gallery-move-btn {
            background: #f0f0f1;
            border: 1px solid #c3c4c7;
            border-radius: 3px;
            cursor: pointer;
            padding: 2px 6px;
            font-size: 11px;
            color: #50575e;
        }
        .gyan-gallery-move-btn:hover {
            background: #fff;
            color: #2271b1;
        }
        .gyan-gallery-empty-notice {
            padding: 24px;
            text-align: center;
            background: #f6f7f7;
            border: 1px dashed #c3c4c7;
            border-radius: 4px;
            color: #646970;
        }
    </style>

    <div class="gyan-gallery-wrap">
        <p class="description">
            <?php _e( 'Select multiple photographs from the WordPress Media Library or upload new behind-the-scenes stills. You can drag and drop or use the arrow buttons to reorder images, and add captions.', 'gyan-cineart-core' ); ?>
        </p>

        <div id="gyan-gallery-empty" class="gyan-gallery-empty-notice" style="<?php echo ! empty( $gallery_items ) ? 'display:none;' : ''; ?>">
            <span class="dashicons dashicons-format-gallery" style="font-size: 32px; width: 32px; height: 32px; margin-bottom: 8px; color: #a7aaad;"></span>
            <p style="margin: 0;"><?php _e( 'No behind the scenes images selected yet.', 'gyan-cineart-core' ); ?></p>
        </div>

        <div id="gyan-gallery-grid" class="gyan-gallery-grid">
            <?php foreach ( $gallery_items as $index => $item ) : 
                $img_id = isset( $item['id'] ) ? (int) $item['id'] : 0;
                $img_url = '';
                if ( $img_id > 0 ) {
                    $thumb_src = wp_get_attachment_image_src( $img_id, 'medium' );
                    $img_url = $thumb_src ? $thumb_src[0] : wp_get_attachment_url( $img_id );
                } else {
                    $img_url = $item['url'] ?? $item['src'] ?? '';
                }
                $caption = $item['caption'] ?? '';
                if ( empty( $img_url ) ) continue;
            ?>
                <div class="gyan-gallery-card" data-id="<?php echo esc_attr( $img_id ); ?>" data-url="<?php echo esc_attr( $img_url ); ?>">
                    <div class="gyan-gallery-thumb-wrap">
                        <img src="<?php echo esc_url( $img_url ); ?>" class="gyan-gallery-thumb" alt="<?php echo esc_attr( $caption ); ?>" />
                    </div>
                    <input type="text" class="gyan-gallery-caption-input" placeholder="Caption (optional)" value="<?php echo esc_attr( $caption ); ?>" />
                    <div class="gyan-gallery-card-controls">
                        <div>
                            <button type="button" class="gyan-gallery-move-btn gyan-btn-move-left" title="Move Left">◀</button>
                            <button type="button" class="gyan-gallery-move-btn gyan-btn-move-right" title="Move Right">▶</button>
                        </div>
                        <button type="button" class="gyan-gallery-btn-remove" title="Remove image">✕</button>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <input type="hidden" name="gyan_bts_gallery_json" id="gyan_bts_gallery_json" value="" />

        <button type="button" class="button button-primary button-large" id="gyan-btn-add-gallery">
            <span class="dashicons dashicons-images-alt2" style="vertical-align: text-top; margin-right: 4px;"></span>
            <?php _e( 'Add / Select Images from Media Library', 'gyan-cineart-core' ); ?>
        </button>
    </div>

    <script>
    jQuery(document).ready(function($) {
        var $grid = $('#gyan-gallery-grid');
        var $empty = $('#gyan-gallery-empty');
        var $input = $('#gyan_bts_gallery_json');

        function updateEmptyState() {
            if ($grid.children('.gyan-gallery-card').length === 0) {
                $empty.show();
            } else {
                $empty.hide();
            }
        }

        function syncJson() {
            var items = [];
            $grid.children('.gyan-gallery-card').each(function() {
                var $card = $(this);
                items.push({
                    id: parseInt($card.attr('data-id'), 10) || 0,
                    url: $card.attr('data-url') || '',
                    caption: $card.find('.gyan-gallery-caption-input').val().trim()
                });
            });
            $input.val(JSON.stringify(items));
            updateEmptyState();
        }

        // Initialize jQuery UI sortable for drag & drop
        if ($.fn.sortable) {
            $grid.sortable({
                items: '.gyan-gallery-card',
                cursor: 'move',
                opacity: 0.8,
                update: function() {
                    syncJson();
                }
            });
        }

        // Add / Select via wp.media
        $('#gyan-btn-add-gallery').on('click', function(e) {
            e.preventDefault();

            var frame = wp.media({
                title: 'Select Behind the Scenes Images',
                button: { text: 'Add to Behind the Scenes Gallery' },
                multiple: true,
                library: { type: 'image' }
            });

            frame.on('select', function() {
                var selection = frame.state().get('selection');
                selection.each(function(attachment) {
                    var att = attachment.toJSON();
                    var thumbUrl = (att.sizes && att.sizes.medium) ? att.sizes.medium.url : att.url;
                    var defaultCaption = att.caption || att.title || '';

                    var cardHtml = '<div class="gyan-gallery-card" data-id="' + att.id + '" data-url="' + att.url + '">' +
                        '<div class="gyan-gallery-thumb-wrap">' +
                            '<img src="' + thumbUrl + '" class="gyan-gallery-thumb" alt="' + defaultCaption + '" />' +
                        '</div>' +
                        '<input type="text" class="gyan-gallery-caption-input" placeholder="Caption (optional)" value="' + defaultCaption + '" />' +
                        '<div class="gyan-gallery-card-controls">' +
                            '<div>' +
                                '<button type="button" class="gyan-gallery-move-btn gyan-btn-move-left" title="Move Left">◀</button> ' +
                                '<button type="button" class="gyan-gallery-move-btn gyan-btn-move-right" title="Move Right">▶</button>' +
                            '</div>' +
                            '<button type="button" class="gyan-gallery-btn-remove" title="Remove image">✕</button>' +
                        '</div>' +
                    '</div>';

                    $grid.append(cardHtml);
                });
                syncJson();
            });

            frame.open();
        });

        // Remove card
        $grid.on('click', '.gyan-gallery-btn-remove', function() {
            $(this).closest('.gyan-gallery-card').fadeOut(200, function() {
                $(this).remove();
                syncJson();
            });
        });

        // Reorder Left
        $grid.on('click', '.gyan-btn-move-left', function() {
            var $card = $(this).closest('.gyan-gallery-card');
            var $prev = $card.prev('.gyan-gallery-card');
            if ($prev.length) {
                $card.insertBefore($prev);
                syncJson();
            }
        });

        // Reorder Right
        $grid.on('click', '.gyan-btn-move-right', function() {
            var $card = $(this).closest('.gyan-gallery-card');
            var $next = $card.next('.gyan-gallery-card');
            if ($next.length) {
                $card.insertAfter($next);
                syncJson();
            }
        });

        // Caption change sync
        $grid.on('input change', '.gyan-gallery-caption-input', function() {
            syncJson();
        });

        // Initial sync on page load
        syncJson();

        // Ensure sync before form submit
        $('form#post').on('submit', function() {
            syncJson();
        });
    });
    </script>
    <?php
}

/**
 * Save Meta Box Data
 */
function gyan_save_bts_gallery_meta( $post_id, $post ) {
    if ( ! isset( $_POST['gyan_bts_gallery_nonce'] ) || ! wp_verify_nonce( $_POST['gyan_bts_gallery_nonce'], 'gyan_bts_gallery_nonce_action' ) ) {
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

    if ( isset( $_POST['gyan_bts_gallery_json'] ) ) {
        $raw_json = wp_unslash( $_POST['gyan_bts_gallery_json'] );
        $items = json_decode( $raw_json, true );

        $clean_data = array();
        $clean_ids = array();
        $normalized_gallery = array();

        if ( is_array( $items ) ) {
            foreach ( $items as $item ) {
                $id = isset( $item['id'] ) ? (int) $item['id'] : 0;
                $url = isset( $item['url'] ) ? esc_url_raw( $item['url'] ) : '';
                $caption = isset( $item['caption'] ) ? sanitize_text_field( $item['caption'] ) : '';

                if ( $id > 0 ) {
                    $clean_ids[] = $id;
                    $full_url = wp_get_attachment_url( $id );
                    $alt = get_post_meta( $id, '_wp_attachment_image_alt', true );
                    if ( empty( $caption ) ) {
                        $caption = wp_get_attachment_caption( $id );
                    }
                    $clean_data[] = array(
                        'id'      => $id,
                        'url'     => $full_url ? $full_url : $url,
                        'caption' => $caption,
                    );
                    $normalized_gallery[] = array(
                        'id'      => $id,
                        'src'     => $full_url ? $full_url : $url,
                        'caption' => $caption,
                        'alt'     => ! empty( $alt ) ? $alt : $caption,
                    );
                } elseif ( ! empty( $url ) ) {
                    $clean_data[] = array(
                        'id'      => 0,
                        'url'     => $url,
                        'caption' => $caption,
                    );
                    $normalized_gallery[] = array(
                        'src'     => $url,
                        'caption' => $caption,
                    );
                }
            }
        }

        update_post_meta( $post_id, '_gyan_bts_gallery_data', $clean_data );
        update_post_meta( $post_id, '_gyan_bts_gallery_ids', $clean_ids );
        update_post_meta( $post_id, 'bts_gallery', json_encode( $normalized_gallery ) );
    }
}
add_action( 'save_post_projects', 'gyan_save_bts_gallery_meta', 10, 2 );
