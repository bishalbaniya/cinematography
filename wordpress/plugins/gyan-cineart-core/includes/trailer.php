<?php
/**
 * Trailer & Reel Management for Projects Custom Post Type
 * Supports External Video Links (YouTube / Vimeo) and Media Library Uploads (MP4 / WebM)
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register Meta Box for Projects
 */
function gyan_register_trailer_metabox() {
    add_meta_box(
        'gyan_trailer_reel_meta',
        __( 'Trailer & Reel Management', 'gyan-cineart-core' ),
        'gyan_render_trailer_metabox',
        'projects',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'gyan_register_trailer_metabox' );

/**
 * Helper to validate and identify external video URLs
 */
function gyan_parse_video_provider( $url ) {
    if ( empty( $url ) || ! is_string( $url ) ) {
        return null;
    }
    $url = trim( $url );

    // YouTube: watch?v=ID, youtu.be/ID, embed/ID, shorts/ID
    if ( preg_match( '/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/i', $url, $m ) ) {
        return array(
            'provider'  => 'YouTube',
            'id'        => $m[1],
            'directUrl' => 'https://www.youtube.com/watch?v=' . $m[1],
            'embedUrl'  => 'https://www.youtube-nocookie.com/embed/' . $m[1] . '?autoplay=1&playsinline=1&rel=0&modestbranding=1',
        );
    }

    // Vimeo: vimeo.com/ID or player.vimeo.com/video/ID
    if ( preg_match( '/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/i', $url, $m ) ) {
        return array(
            'provider'  => 'Vimeo',
            'id'        => $m[1],
            'directUrl' => 'https://vimeo.com/' . $m[1],
            'embedUrl'  => 'https://player.vimeo.com/video/' . $m[1] . '?autoplay=1&title=0&byline=0&portrait=0',
        );
    }

    // Direct video file link
    if ( preg_match( '/\.(mp4|webm|ogg)(\?.*)?$/i', $url ) ) {
        return array(
            'provider'  => 'Direct Video',
            'id'        => '',
            'directUrl' => $url,
            'embedUrl'  => $url,
        );
    }

    return null;
}

/**
 * Render Meta Box HTML
 */
function gyan_render_trailer_metabox( $post ) {
    wp_nonce_field( 'gyan_trailer_nonce_action', 'gyan_trailer_nonce' );

    // External URL (check new meta or fallback to legacy trailer_youtube_url)
    $external_url = get_post_meta( $post->ID, '_gyan_trailer_external_url', true );
    if ( empty( $external_url ) ) {
        $legacy_url = get_post_meta( $post->ID, 'trailer_youtube_url', true );
        if ( ! empty( $legacy_url ) && ! preg_match( '/\.(mp4|webm)(\?.*)?$/i', $legacy_url ) ) {
            $external_url = $legacy_url;
        }
    }

    // Uploaded Video ID
    $video_id = (int) get_post_meta( $post->ID, '_gyan_trailer_video_id', true );
    $video_url = '';
    $video_filename = '';
    $video_mime = '';

    if ( $video_id > 0 ) {
        $video_url = wp_get_attachment_url( $video_id );
        if ( $video_url ) {
            $file_path = get_attached_file( $video_id );
            $video_filename = $file_path ? basename( $file_path ) : 'Uploaded Video #' . $video_id;
            $video_mime = get_post_mime_type( $video_id );
        } else {
            $video_id = 0;
        }
    }

    $provider_info = gyan_parse_video_provider( $external_url );
    ?>
    <style>
        .gyan-trailer-box {
            padding: 8px 0;
        }
        .gyan-trailer-notice {
            background: #f0f6fc;
            border-left: 4px solid #2271b1;
            padding: 10px 14px;
            margin-bottom: 20px;
            font-size: 13px;
            color: #1d2327;
        }
        .gyan-trailer-field-section {
            background: #fff;
            border: 1px solid #c3c4c7;
            border-radius: 4px;
            padding: 16px 20px;
            margin-bottom: 18px;
        }
        .gyan-trailer-field-section h4 {
            margin: 0 0 8px 0;
            font-size: 14px;
            color: #1d2327;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .gyan-provider-badge {
            display: inline-block;
            margin-top: 6px;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 12px;
            font-weight: 500;
        }
        .gyan-provider-badge--valid {
            background: #edf7ed;
            color: #1e4620;
            border: 1px solid #c8e6c9;
        }
        .gyan-provider-badge--invalid {
            background: #fef7ed;
            color: #7c2d12;
            border: 1px solid #fed7aa;
        }
        .gyan-video-preview-wrap {
            margin-top: 12px;
            padding: 12px;
            background: #f6f7f7;
            border: 1px solid #dcdcde;
            border-radius: 4px;
        }
        .gyan-video-player {
            max-width: 480px;
            max-height: 260px;
            display: block;
            background: #000;
            border-radius: 3px;
            margin: 10px 0 0 0;
        }
    </style>

    <div class="gyan-trailer-box">
        <div class="gyan-trailer-notice">
            <strong><?php _e( 'Trailer & Reel Configuration Instructions:', 'gyan-cineart-core' ); ?></strong>
            <p style="margin: 4px 0 0 0;">
                <?php _e( 'You can provide either an <strong>External Video URL</strong> (YouTube or Vimeo) or <strong>Upload a Video File</strong> (MP4 / WebM). Both are optional. If an external URL is entered, it takes priority and will be embedded seamlessly. If neither is provided, the trailer button will automatically remain hidden on the project page.', 'gyan-cineart-core' ); ?>
            </p>
        </div>

        <!-- Section A: External Video URL -->
        <div class="gyan-trailer-field-section">
            <h4>
                <span class="dashicons dashicons-video-alt3" style="color: #2271b1;"></span>
                <?php _e( 'A. External Video URL (YouTube or Vimeo)', 'gyan-cineart-core' ); ?>
            </h4>
            <p class="description" style="margin-bottom: 8px;">
                <?php _e( 'Paste a standard YouTube or Vimeo link (e.g. <code>https://www.youtube.com/watch?v=...</code>, <code>https://youtu.be/...</code>, or <code>https://vimeo.com/...</code>). The system automatically validates and uses privacy-enhanced playback.', 'gyan-cineart-core' ); ?>
            </p>
            <input
                type="url"
                name="gyan_trailer_external_url"
                id="gyan_trailer_external_url"
                class="large-text"
                placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                value="<?php echo esc_attr( $external_url ); ?>"
            />
            <div id="gyan-trailer-url-feedback">
                <?php if ( $provider_info ) : ?>
                    <span class="gyan-provider-badge gyan-provider-badge--valid">
                        ✓ <?php printf( esc_html__( 'Detected: %s video', 'gyan-cineart-core' ), esc_html( $provider_info['provider'] ) ); ?>
                    </span>
                <?php elseif ( ! empty( $external_url ) ) : ?>
                    <span class="gyan-provider-badge gyan-provider-badge--invalid">
                        ⚠ <?php _e( 'URL entered. Please ensure this is a valid public YouTube or Vimeo link.', 'gyan-cineart-core' ); ?>
                    </span>
                <?php endif; ?>
            </div>
        </div>

        <!-- Section B: Upload Video File -->
        <div class="gyan-trailer-field-section">
            <h4>
                <span class="dashicons dashicons-upload" style="color: #2271b1;"></span>
                <?php _e( 'B. Upload Video File (WordPress Media Library)', 'gyan-cineart-core' ); ?>
            </h4>
            <p class="description" style="margin-bottom: 12px;">
                <?php _e( 'Upload or select a local video reel from the WordPress Media Library. MP4 format with H.264 video codec is recommended for universal desktop and mobile playback.', 'gyan-cineart-core' ); ?>
            </p>

            <input type="hidden" name="gyan_trailer_video_id" id="gyan_trailer_video_id" value="<?php echo esc_attr( $video_id ? $video_id : '' ); ?>" />

            <div style="margin-bottom: 10px;">
                <button type="button" class="button button-secondary button-large" id="gyan-btn-select-video">
                    <span class="dashicons dashicons-media-video" style="vertical-align: text-top; margin-right: 4px;"></span>
                    <?php echo $video_id > 0 ? __( 'Replace Uploaded Video', 'gyan-cineart-core' ) : __( 'Select or Upload Video from Media Library', 'gyan-cineart-core' ); ?>
                </button>

                <button
                    type="button"
                    class="button button-link-delete"
                    id="gyan-btn-remove-video"
                    style="<?php echo $video_id > 0 ? 'margin-left: 12px;' : 'display: none; margin-left: 12px;'; ?>"
                >
                    <?php _e( 'Remove Video', 'gyan-cineart-core' ); ?>
                </button>
            </div>

            <!-- Video File Details & Preview Container -->
            <div id="gyan-video-details-box" class="gyan-video-preview-wrap" style="<?php echo $video_id > 0 ? '' : 'display: none;'; ?>">
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div>
                        <strong id="gyan-video-filename" style="font-size: 13px; color: #1d2327;">
                            <?php echo esc_html( $video_filename ); ?>
                        </strong>
                        <div id="gyan-video-meta" style="color: #646970; font-size: 12px; margin-top: 2px;">
                            <?php if ( $video_mime ) printf( esc_html__( 'Format: %s', 'gyan-cineart-core' ), esc_html( $video_mime ) ); ?>
                        </div>
                    </div>
                    <span class="dashicons dashicons-yes-alt" style="color: #008a20; font-size: 20px;"></span>
                </div>

                <video
                    id="gyan-video-element"
                    class="gyan-video-player"
                    controls
                    preload="none"
                    src="<?php echo esc_url( $video_url ); ?>"
                    style="<?php echo $video_url ? '' : 'display:none;'; ?>"
                >
                    <?php _e( 'Your browser does not support the video tag.', 'gyan-cineart-core' ); ?>
                </video>
            </div>
        </div>
    </div>

    <script>
    jQuery(document).ready(function($) {
        // Real-time URL validation feedback
        function checkUrl(url) {
            if (!url) return null;
            if (/youtube\.com|youtu\.be/i.test(url)) return 'YouTube';
            if (/vimeo\.com/i.test(url)) return 'Vimeo';
            if (/\.(mp4|webm|ogg)/i.test(url)) return 'Direct Video';
            return 'Other';
        }

        $('#gyan_trailer_external_url').on('input change', function() {
            var val = $(this).val().trim();
            var $fb = $('#gyan-trailer-url-feedback');
            if (!val) {
                $fb.empty();
                return;
            }
            var provider = checkUrl(val);
            if (provider === 'YouTube' || provider === 'Vimeo' || provider === 'Direct Video') {
                $fb.html('<span class="gyan-provider-badge gyan-provider-badge--valid">✓ Detected: ' + provider + ' link</span>');
            } else {
                $fb.html('<span class="gyan-provider-badge gyan-provider-badge--invalid">⚠ Link entered. Please ensure this is a valid public YouTube or Vimeo link.</span>');
            }
        });

        // Media Library Uploader for Video
        var videoFrame;
        $('#gyan-btn-select-video').on('click', function(e) {
            e.preventDefault();

            if (videoFrame) {
                videoFrame.open();
                return;
            }

            videoFrame = wp.media({
                title: 'Select or Upload Trailer Video',
                button: { text: 'Use this Video' },
                library: { type: 'video' },
                multiple: false
            });

            videoFrame.on('select', function() {
                var attachment = videoFrame.state().get('selection').first().toJSON();
                $('#gyan_trailer_video_id').val(attachment.id);
                $('#gyan-video-filename').text(attachment.filename || attachment.title || 'Video #' + attachment.id);
                $('#gyan-video-meta').text('Format: ' + (attachment.mime || 'video/mp4'));
                
                var $video = $('#gyan-video-element');
                $video.attr('src', attachment.url).show();
                
                $('#gyan-video-details-box').show();
                $('#gyan-btn-remove-video').show();
                $('#gyan-btn-select-video').text('Replace Uploaded Video');
            });

            videoFrame.open();
        });

        // Remove Video Button
        $('#gyan-btn-remove-video').on('click', function(e) {
            e.preventDefault();
            $('#gyan_trailer_video_id').val('');
            $('#gyan-video-filename').empty();
            $('#gyan-video-meta').empty();
            
            var $video = $('#gyan-video-element');
            $video.attr('src', '').hide();
            
            $('#gyan-video-details-box').hide();
            $(this).hide();
            $('#gyan-btn-select-video').html('<span class="dashicons dashicons-media-video" style="vertical-align: text-top; margin-right: 4px;"></span> Select or Upload Video from Media Library');
        });
    });
    </script>
    <?php
}

/**
 * Save Meta Box Data
 */
function gyan_save_trailer_metabox_data( $post_id, $post ) {
    if ( ! isset( $_POST['gyan_trailer_nonce'] ) || ! wp_verify_nonce( $_POST['gyan_trailer_nonce'], 'gyan_trailer_nonce_action' ) ) {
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

    // 1. Sanitize External URL
    $external_url = isset( $_POST['gyan_trailer_external_url'] ) ? esc_url_raw( trim( $_POST['gyan_trailer_external_url'] ) ) : '';
    update_post_meta( $post_id, '_gyan_trailer_external_url', $external_url );

    // 2. Sanitize Uploaded Video ID
    $video_id = isset( $_POST['gyan_trailer_video_id'] ) ? absint( $_POST['gyan_trailer_video_id'] ) : 0;
    if ( $video_id > 0 ) {
        // Verify attachment is a valid video
        $mime = get_post_mime_type( $video_id );
        if ( strpos( $mime, 'video/' ) === 0 ) {
            update_post_meta( $post_id, '_gyan_trailer_video_id', $video_id );
        } else {
            // Not a valid video file
            update_post_meta( $post_id, '_gyan_trailer_video_id', 0 );
            $video_id = 0;
        }
    } else {
        update_post_meta( $post_id, '_gyan_trailer_video_id', 0 );
    }

    // 3. Backwards compatibility: compute active effective trailer URL
    $effective_url = '';
    if ( ! empty( $external_url ) && gyan_parse_video_provider( $external_url ) ) {
        $effective_url = $external_url;
    } elseif ( $video_id > 0 ) {
        $effective_url = wp_get_attachment_url( $video_id );
    }

    update_post_meta( $post_id, 'trailer_youtube_url', $effective_url );
    update_post_meta( $post_id, 'trailer_url', $effective_url );
}
add_action( 'save_post_projects', 'gyan_save_trailer_metabox_data', 10, 2 );
