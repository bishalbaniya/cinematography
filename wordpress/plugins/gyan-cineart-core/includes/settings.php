<?php
/**
 * Global Site Settings for Gyan CineArt Headless CMS
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register settings in WordPress Options API
 */
function gyan_register_site_settings() {
    register_setting( 'gyan_cineart_options_group', 'gyan_cineart_settings', array(
        'type'              => 'object',
        'sanitize_callback' => 'gyan_sanitize_settings',
        'default'           => array(),
    ) );
}
add_action( 'admin_init', 'gyan_register_site_settings' );

/**
 * One-time repair for settings saved before $_POST was unslashed.
 * Removes accumulated backslashes before quotes, e.g. \" and \'.
 */
function gyan_strip_escaped_quotes( $value ) {
    if ( is_array( $value ) ) {
        return array_map( 'gyan_strip_escaped_quotes', $value );
    }
    return is_string( $value ) ? preg_replace( '/\\\\+(["\'])/', '$1', $value ) : $value;
}

function gyan_repair_slashed_settings() {
    if ( get_option( 'gyan_cineart_settings_repaired' ) ) {
        return;
    }
    $settings = get_option( 'gyan_cineart_settings', array() );
    if ( is_array( $settings ) && ! empty( $settings ) ) {
        update_option( 'gyan_cineart_settings', gyan_strip_escaped_quotes( $settings ) );
    }
    update_option( 'gyan_cineart_settings_repaired', 1 );
}
add_action( 'init', 'gyan_repair_slashed_settings' );

function gyan_sanitize_settings( $input ) {
    if ( ! is_array( $input ) ) {
        return array();
    }
    return $input;
}

/**
 * Add Settings Page to WordPress Admin Menu
 */
function gyan_add_settings_menu() {
    add_menu_page(
        __( 'Gyan CineArt Settings', 'gyan-cineart-core' ),
        __( 'Site Settings', 'gyan-cineart-core' ),
        'manage_options',
        'gyan-cineart-settings',
        'gyan_render_settings_page',
        'dashicons-admin-generic',
        20
    );
}
add_action( 'admin_menu', 'gyan_add_settings_menu' );

/**
 * Render Settings Page HTML
 */
function gyan_render_settings_page() {
    if ( ! current_user_can( 'manage_options' ) ) {
        return;
    }

    if ( isset( $_POST['gyan_save_settings'] ) && check_admin_referer( 'gyan_settings_verify' ) ) {
        // WordPress slashes $_POST; unslash once so quotes are not escaped on every save.
        $_POST = wp_unslash( $_POST );
        $existing = get_option( 'gyan_cineart_settings', array() );

        // 1. Hero Image handling
        $hero_image_id = isset( $_POST['hero_image_id'] ) ? (int) $_POST['hero_image_id'] : 0;
        $hero_image_url = sanitize_text_field( $_POST['hero_image'] ?? '' );
        $hero_sizes = array();
        if ( $hero_image_id > 0 ) {
            $full_hero = wp_get_attachment_image_url( $hero_image_id, 'full' );
            if ( $full_hero ) {
                $hero_image_url = $full_hero;
            }
            $hero_sizes = array(
                'thumbnail' => wp_get_attachment_image_url( $hero_image_id, 'thumbnail' ),
                'medium'    => wp_get_attachment_image_url( $hero_image_id, 'medium' ),
                'large'     => wp_get_attachment_image_url( $hero_image_id, 'large' ),
                'full'      => $full_hero,
            );
        }

        // 2. Logo Image handling
        $logo_id = isset( $_POST['brand_logo_id'] ) ? (int) $_POST['brand_logo_id'] : 0;
        $logo_url = sanitize_text_field( $_POST['brand_logo'] ?? '' );
        if ( $logo_id > 0 ) {
            $full_logo = wp_get_attachment_image_url( $logo_id, 'full' );
            if ( $full_logo ) {
                $logo_url = $full_logo;
            }
        }

        // 3. Collaboration Image handling
        $collab_id = isset( $_POST['collab_image_id'] ) ? (int) $_POST['collab_image_id'] : 0;
        $collab_url = sanitize_text_field( $_POST['collab_image'] ?? '' );
        if ( $collab_id > 0 ) {
            $full_collab = wp_get_attachment_image_url( $collab_id, 'full' );
            if ( $full_collab ) {
                $collab_url = $full_collab;
            }
        }

        $settings = array(
            'brand' => array(
                'name'          => sanitize_text_field( $_POST['brand_name'] ?? 'GYAN CINEART' ),
                'tagline'       => sanitize_text_field( $_POST['brand_tagline'] ?? 'FILM PRODUCTION SERVICES' ),
                'logo'          => $logo_url ? $logo_url : ( $existing['brand']['logo'] ?? GYAN_CORE_URL . 'assets/fallback-cinema.svg' ),
                'logoId'        => $logo_id,
                'footerDesc'    => sanitize_text_field( $_POST['footer_brand_desc'] ?? 'Bridging creativity and cinematic resources between Sydney and Kathmandu to craft powerful stories that resonate across global screens.' ),
                'heroStatement' => array_values( array_filter( array_map( 'trim', explode( "\n", $_POST['hero_statement'] ?? "STORIES\nBEYOND\nBORDERS" ) ) ) ),
                'heroSub'       => sanitize_text_field( $_POST['hero_sub'] ?? 'Film Production · Cinematography · Direction' ),
                'heroTagline'   => sanitize_text_field( $_POST['hero_tagline'] ?? 'Turning Ideas into Stories That Inspire' ),
                'locations'     => sanitize_text_field( $_POST['locations'] ?? 'Sydney (SYD) & Kathmandu (KTM)' ),
            ),
            'hero' => array(
                'image'      => $hero_image_url ? $hero_image_url : GYAN_CORE_URL . 'assets/fallback-cinema.svg',
                'imageId'    => $hero_image_id,
                'sizes'      => $hero_sizes,
                'alt'        => sanitize_text_field( $_POST['hero_alt'] ?? 'Film production behind the scenes' ),
                'imageAvif'  => '',
                'srcsetWebp' => '',
                'srcsetAvif' => '',
            ),
            'cta' => array(
                'headline'   => sanitize_text_field( $_POST['cta_headline'] ?? "LET'S CREATE SOMETHING AMAZING." ),
                'sub'        => sanitize_textarea_field( $_POST['cta_sub'] ?? 'Ready to bring your cinematic vision to life? Connect with our team across Sydney and Kathmandu.' ),
                'buttonText' => sanitize_text_field( $_POST['cta_btn_text'] ?? 'GET IN TOUCH / START A PROJECT' ),
                'buttonLink' => sanitize_text_field( $_POST['cta_btn_link'] ?? '/contact' ),
            ),
            'about' => array(
                'title'        => sanitize_text_field( $_POST['about_title'] ?? 'WHO WE ARE' ),
                'lead'         => sanitize_textarea_field( $_POST['about_lead'] ?? 'Gyan CineArt is an international boutique film production company operating between Sydney, Australia and Kathmandu, Nepal. We craft high-impact feature films, humanistic documentaries, commercial visual narratives, and pioneering virtual productions that transcend geographic and cultural boundaries.' ),
                'quote'        => sanitize_textarea_field( $_POST['about_quote'] ?? '"Our philosophy is grounded in cinematic truth—sculpting natural light, embracing raw Himalayan landscapes, and pushing the boundaries of modern optical storytelling."' ),
                'approachLead' => sanitize_textarea_field( $_POST['about_approach_lead'] ?? 'A disciplined, end-to-end framework from early spark of conception through to global theatrical delivery.' ),
            ),
            'contact' => array(
                'heading'        => sanitize_text_field( $_POST['contact_heading'] ?? "LET'S CREATE SOMETHING AMAZING." ),
                'subheading'     => sanitize_text_field( $_POST['contact_subheading'] ?? "Have a project in mind? We'd love to hear about it." ),
                'phone'          => sanitize_text_field( $_POST['contact_phone'] ?? '+61 492 368 193' ),
                'phoneHours'     => sanitize_text_field( $_POST['contact_phone_hours'] ?? 'Available Mon - Fri (9AM - 6PM AEST)' ),
                'email'          => sanitize_email( $_POST['contact_email'] ?? 'info@gyancineart.com' ),
                'emailResponse'  => sanitize_text_field( $_POST['contact_email_response'] ?? 'We aim to reply within 24 hours.' ),
                'location'       => sanitize_text_field( $_POST['contact_location'] ?? 'SYD and KTM' ),
                'locationDetail' => sanitize_text_field( $_POST['contact_location_detail'] ?? 'We work across Australia, Nepal, and worldwide.' ),
            ),
            'stats' => array(
                array( 'id' => 'experience', 'value' => sanitize_text_field( $_POST['stat_exp_val'] ?? '10+' ), 'label' => sanitize_text_field( $_POST['stat_exp_lbl'] ?? 'YEARS EXPERIENCE' ) ),
                array( 'id' => 'projects', 'value' => sanitize_text_field( $_POST['stat_proj_val'] ?? '25+' ), 'label' => sanitize_text_field( $_POST['stat_proj_lbl'] ?? 'PROJECTS COMPLETED' ) ),
                array( 'id' => 'awards', 'value' => sanitize_text_field( $_POST['stat_awd_val'] ?? '12+' ), 'label' => sanitize_text_field( $_POST['stat_awd_lbl'] ?? 'AWARDS & NOMINATIONS' ) ),
                array( 'id' => 'collaborations', 'value' => sanitize_text_field( $_POST['stat_col_val'] ?? 'GLOBAL' ), 'label' => sanitize_text_field( $_POST['stat_col_lbl'] ?? 'COLLABORATIONS' ) ),
            ),
            'social' => array(
                array( 'name' => 'Instagram', 'url' => esc_url_raw( $_POST['social_instagram'] ?? 'https://instagram.com/gyancineart' ) ),
                array( 'name' => 'Facebook', 'url' => esc_url_raw( $_POST['social_facebook'] ?? 'https://facebook.com/gyancineart' ) ),
                array( 'name' => 'X', 'url' => esc_url_raw( $_POST['social_x'] ?? 'https://x.com/gyancineart' ) ),
                array( 'name' => 'LinkedIn', 'url' => esc_url_raw( $_POST['social_linkedin'] ?? 'https://linkedin.com' ) ),
            ),
            'collaboration' => array(
                'headline'    => array( 'AUSTRALIA', '& NEPAL.' ),
                'subheadline' => sanitize_text_field( $_POST['collab_subheadline'] ?? 'Bridging Creativity Across Borders' ),
                'description' => sanitize_textarea_field( $_POST['collab_desc'] ?? 'Bridging creative talent and cinematic resources between Sydney and Kathmandu to create powerful visual stories for global screens.' ),
                'locations'   => $existing['collaboration']['locations'] ?? array(
                    array( 'city' => 'Sydney', 'code' => 'SYD', 'country' => 'Australia', 'role' => 'Commercial & Post Hub' ),
                    array( 'city' => 'Kathmandu', 'code' => 'KTM', 'country' => 'Nepal', 'role' => 'Feature & Location Hub' ),
                ),
                'image'       => $collab_url ? $collab_url : ( $existing['collaboration']['image'] ?? GYAN_CORE_URL . 'assets/fallback-cinema.svg' ),
                'imageId'     => $collab_id,
                'imageAlt'    => sanitize_text_field( $_POST['collab_alt'] ?? 'International film production route between Sydney and Kathmandu' ),
            ),
            'approach'      => $existing['approach'] ?? array(),
            'values'        => $existing['values'] ?? array(),
            'nav'           => $existing['nav'] ?? array(),
        );

        update_option( 'gyan_cineart_settings', $settings );
        echo '<div class="notice notice-success is-dismissible"><p><strong>Settings saved successfully.</strong> Changes are synchronized with the React website.</p></div>';
    }

    $data = get_option( 'gyan_cineart_settings', array() );
    $brand = $data['brand'] ?? array();
    $hero = $data['hero'] ?? array();
    $cta = $data['cta'] ?? array();
    $about = $data['about'] ?? array();
    $collab = $data['collaboration'] ?? array();
    $contact = $data['contact'] ?? array();
    $stats = $data['stats'] ?? array();
    $social = $data['social'] ?? array();

    $heroStatement = ! empty( $brand['heroStatement'] ) && is_array( $brand['heroStatement'] ) 
        ? implode( "\n", $brand['heroStatement'] ) 
        : "STORIES\nBEYOND\nBORDERS";

    $socialMap = array();
    foreach ( $social as $s ) {
        if ( isset( $s['name'] ) ) {
            $socialMap[ strtolower( $s['name'] ) ] = $s['url'] ?? '';
        }
    }

    $default_image = GYAN_CORE_URL . 'assets/fallback-cinema.svg';
    $logo_preview = ! empty( $brand['logo'] ) && strpos( (string) $brand['logo'], '/images/' ) !== 0 ? $brand['logo'] : $default_image;
    $hero_preview = ! empty( $hero['image'] ) && strpos( (string) $hero['image'], '/images/' ) !== 0 ? $hero['image'] : $default_image;
    $collab_preview = ! empty( $collab['image'] ) && strpos( (string) $collab['image'], '/images/' ) !== 0 ? $collab['image'] : $default_image;
    ?>
    <div class="wrap" style="max-width: 960px;">
        <h1 style="margin-bottom: 8px;">Gyan CineArt — Global Website Settings</h1>
        <p style="color: #646970; margin-bottom: 24px; font-size: 14px;">
            Manage brand assets, homepage visuals, call-to-actions, and site-wide metadata. Changes are published live to the React frontend.
        </p>

        <form method="post" action="">
            <?php wp_nonce_field( 'gyan_settings_verify' ); ?>

            <!-- 1. Brand & Logo -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-admin-appearance" style="margin-right: 6px;"></span>
                    1. Brand Identity &amp; Logo
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="brand_name">Brand Name</label></th>
                        <td><input name="brand_name" type="text" id="brand_name" value="<?php echo esc_attr( $brand['name'] ?? 'GYAN CINEART' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="brand_tagline">Tagline</label></th>
                        <td><input name="brand_tagline" type="text" id="brand_tagline" value="<?php echo esc_attr( $brand['tagline'] ?? 'FILM PRODUCTION SERVICES' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Brand Logo</label></th>
                        <td>
                            <input type="hidden" name="brand_logo_id" id="gyan_brand_logo_id" value="<?php echo esc_attr( $brand['logoId'] ?? '' ); ?>" />
                            <input type="text" name="brand_logo" id="gyan_brand_logo_url" value="<?php echo esc_attr( $logo_preview ); ?>" class="regular-text" readonly style="background:#f6f7f7;" />
                            <button type="button" class="button button-secondary" id="gyan_btn_select_logo">Select from Media Library</button>
                            <button type="button" class="button button-link-delete" id="gyan_btn_remove_logo" style="margin-left: 8px;">Reset to Default</button>
                            <div id="gyan_logo_preview" style="margin-top: 10px;">
                                <img src="<?php echo esc_url( $logo_preview ); ?>" style="max-height: 50px; background: #111; padding: 6px 14px; border-radius: 4px; display: inline-block;" alt="Logo Preview" />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="footer_brand_desc">Footer Description</label></th>
                        <td><textarea name="footer_brand_desc" id="footer_brand_desc" rows="2" class="large-text"><?php echo esc_textarea( $brand['footerDesc'] ?? 'Bridging creativity and cinematic resources between Sydney and Kathmandu to craft powerful stories that resonate across global screens.' ); ?></textarea></td>
                    </tr>
                </table>
            </div>

            <!-- 2. Hero Section & Media Library Selector -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-format-image" style="margin-right: 6px;"></span>
                    2. Homepage Hero Section
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label>Hero Background Photograph</label></th>
                        <td>
                            <input type="hidden" name="hero_image_id" id="gyan_hero_image_id" value="<?php echo esc_attr( $hero['imageId'] ?? '' ); ?>" />
                            <input type="text" name="hero_image" id="gyan_hero_image_url" value="<?php echo esc_attr( $hero_preview ); ?>" class="large-text" readonly style="background:#f6f7f7; margin-bottom: 8px;" />
                            
                            <div style="margin-bottom: 12px;">
                                <button type="button" class="button button-secondary button-large" id="gyan_btn_select_hero">
                                    <span class="dashicons dashicons-upload" style="vertical-align: text-top;"></span> Select / Upload Hero Image
                                </button>
                                <button type="button" class="button button-link-delete" id="gyan_btn_remove_hero" style="margin-left: 12px;">Reset to Default</button>
                            </div>

                            <div id="gyan_hero_preview" style="margin-top: 8px;">
                                <img src="<?php echo esc_url( $hero_preview ); ?>" style="max-width: 420px; max-height: 240px; border-radius: 4px; border: 1px solid #c3c4c7; display: block;" alt="Hero Preview" />
                            </div>
                            <p class="description" style="margin-top: 8px;">
                                Recommended resolution: 1920×1080 or larger. High-resolution photos uploaded via Media Library are dynamically served to the React hero section.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="hero_alt">Hero Image Alt Text</label></th>
                        <td><input name="hero_alt" type="text" id="hero_alt" value="<?php echo esc_attr( $hero['alt'] ?? 'Film production behind the scenes — cinematic lighting on set' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="hero_statement">Hero Headline Words</label><br/><small style="color: #646970;">(One word per line)</small></th>
                        <td><textarea name="hero_statement" id="hero_statement" rows="3" class="regular-text"><?php echo esc_textarea( $heroStatement ); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="hero_sub">Hero Subtitle</label></th>
                        <td><input name="hero_sub" type="text" id="hero_sub" value="<?php echo esc_attr( $brand['heroSub'] ?? 'Film Production · Cinematography · Direction' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="hero_tagline">Hero Tagline</label></th>
                        <td><input name="hero_tagline" type="text" id="hero_tagline" value="<?php echo esc_attr( $brand['heroTagline'] ?? 'Turning Ideas into Stories That Inspire' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="locations">Operating Hubs</label></th>
                        <td><input name="locations" type="text" id="locations" value="<?php echo esc_attr( $brand['locations'] ?? 'Sydney (SYD) & Kathmandu (KTM)' ); ?>" class="regular-text" /></td>
                    </tr>
                </table>
            </div>

            <!-- 3. Call to Action (CTA) Section -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-megaphone" style="margin-right: 6px;"></span>
                    3. Call to Action (CTA) Section
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="cta_headline">CTA Headline</label></th>
                        <td><input name="cta_headline" type="text" id="cta_headline" value="<?php echo esc_attr( $cta['headline'] ?? "LET'S CREATE SOMETHING AMAZING." ); ?>" class="large-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="cta_sub">CTA Subtitle</label></th>
                        <td><textarea name="cta_sub" id="cta_sub" rows="2" class="large-text"><?php echo esc_textarea( $cta['sub'] ?? 'Ready to bring your cinematic vision to life? Connect with our team across Sydney and Kathmandu.' ); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="cta_btn_text">Button Text</label></th>
                        <td><input name="cta_btn_text" type="text" id="cta_btn_text" value="<?php echo esc_attr( $cta['buttonText'] ?? 'GET IN TOUCH / START A PROJECT' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="cta_btn_link">Button Link Path</label></th>
                        <td><input name="cta_btn_link" type="text" id="cta_btn_link" value="<?php echo esc_attr( $cta['buttonLink'] ?? '/contact' ); ?>" class="regular-text" /></td>
                    </tr>
                </table>
            </div>

            <!-- 4. About Page Overview Section -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-text-page" style="margin-right: 6px;"></span>
                    4. About Page Overview &amp; Philosophy
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="about_title">Section Title</label></th>
                        <td><input name="about_title" type="text" id="about_title" value="<?php echo esc_attr( $about['title'] ?? 'WHO WE ARE' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="about_lead">Company Overview (Lead)</label></th>
                        <td><textarea name="about_lead" id="about_lead" rows="4" class="large-text"><?php echo esc_textarea( $about['lead'] ?? 'Gyan CineArt is an international boutique film production company operating between Sydney, Australia and Kathmandu, Nepal. We craft high-impact feature films, humanistic documentaries, commercial visual narratives, and pioneering virtual productions that transcend geographic and cultural boundaries.' ); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="about_quote">Creative Philosophy Quote</label></th>
                        <td><textarea name="about_quote" id="about_quote" rows="3" class="large-text"><?php echo esc_textarea( $about['quote'] ?? '"Our philosophy is grounded in cinematic truth—sculpting natural light, embracing raw Himalayan landscapes, and pushing the boundaries of modern optical storytelling."' ); ?></textarea></td>
                    </tr>
                </table>
            </div>

            <!-- 5. Homepage Statistics -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-chart-bar" style="margin-right: 6px;"></span>
                    5. Homepage Statistics
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row">Years Experience</th>
                        <td>
                            <input name="stat_exp_val" type="text" placeholder="10+" value="<?php echo esc_attr( $stats[0]['value'] ?? '10+' ); ?>" style="width: 80px;" />
                            <input name="stat_exp_lbl" type="text" placeholder="YEARS EXPERIENCE" value="<?php echo esc_attr( $stats[0]['label'] ?? 'YEARS EXPERIENCE' ); ?>" class="regular-text" />
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">Projects Completed</th>
                        <td>
                            <input name="stat_proj_val" type="text" placeholder="25+" value="<?php echo esc_attr( $stats[1]['value'] ?? '25+' ); ?>" style="width: 80px;" />
                            <input name="stat_proj_lbl" type="text" placeholder="PROJECTS COMPLETED" value="<?php echo esc_attr( $stats[1]['label'] ?? 'PROJECTS COMPLETED' ); ?>" class="regular-text" />
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">Awards &amp; Nominations</th>
                        <td>
                            <input name="stat_awd_val" type="text" placeholder="12+" value="<?php echo esc_attr( $stats[2]['value'] ?? '12+' ); ?>" style="width: 80px;" />
                            <input name="stat_awd_lbl" type="text" placeholder="AWARDS & NOMINATIONS" value="<?php echo esc_attr( $stats[2]['label'] ?? 'AWARDS & NOMINATIONS' ); ?>" class="regular-text" />
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">Collaborations</th>
                        <td>
                            <input name="stat_col_val" type="text" placeholder="GLOBAL" value="<?php echo esc_attr( $stats[3]['value'] ?? 'GLOBAL' ); ?>" style="width: 80px;" />
                            <input name="stat_col_lbl" type="text" placeholder="COLLABORATIONS" value="<?php echo esc_attr( $stats[3]['label'] ?? 'COLLABORATIONS' ); ?>" class="regular-text" />
                        </td>
                    </tr>
                </table>
            </div>

            <!-- 6. Collaboration Hub Section -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-admin-site" style="margin-right: 6px;"></span>
                    6. International Collaboration Hub
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="collab_subheadline">Subheadline</label></th>
                        <td><input name="collab_subheadline" type="text" id="collab_subheadline" value="<?php echo esc_attr( $collab['subheadline'] ?? 'Bridging Creativity Across Borders' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="collab_desc">Description</label></th>
                        <td><textarea name="collab_desc" id="collab_desc" rows="3" class="large-text"><?php echo esc_textarea( $collab['description'] ?? 'Bridging creative talent and cinematic resources between Sydney and Kathmandu to create powerful visual stories for global screens.' ); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Route / Hub Visual</label></th>
                        <td>
                            <input type="hidden" name="collab_image_id" id="gyan_collab_image_id" value="<?php echo esc_attr( $collab['imageId'] ?? '' ); ?>" />
                            <input type="text" name="collab_image" id="gyan_collab_image_url" value="<?php echo esc_attr( $collab_preview ); ?>" class="large-text" readonly style="background:#f6f7f7; margin-bottom: 8px;" />
                            <div>
                                <button type="button" class="button button-secondary" id="gyan_btn_select_collab">Select Image from Media Library</button>
                                <button type="button" class="button button-link-delete" id="gyan_btn_remove_collab" style="margin-left: 8px;">Reset</button>
                            </div>
                            <div id="gyan_collab_preview" style="margin-top: 8px;">
                                <img src="<?php echo esc_url( $collab_preview ); ?>" style="max-width: 320px; border-radius: 4px; border: 1px solid #c3c4c7; display: block;" alt="Collaboration Preview" />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="collab_alt">Image Alt Text</label></th>
                        <td><input name="collab_alt" type="text" id="collab_alt" value="<?php echo esc_attr( $collab['imageAlt'] ?? 'International film production route between Sydney and Kathmandu' ); ?>" class="regular-text" /></td>
                    </tr>
                </table>
            </div>

            <!-- 7. Contact Details -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-email-alt" style="margin-right: 6px;"></span>
                    7. Contact &amp; Studio Inquiries
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="contact_email">Inquiry Email</label></th>
                        <td><input name="contact_email" type="email" id="contact_email" value="<?php echo esc_attr( $contact['email'] ?? 'info@gyancineart.com' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="contact_phone">Direct Phone</label></th>
                        <td><input name="contact_phone" type="text" id="contact_phone" value="<?php echo esc_attr( $contact['phone'] ?? '+61 492 368 193' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="contact_phone_hours">Phone Availability</label></th>
                        <td><input name="contact_phone_hours" type="text" id="contact_phone_hours" value="<?php echo esc_attr( $contact['phoneHours'] ?? 'Available Mon - Fri (9AM - 6PM AEST)' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="contact_location">Studio Locations</label></th>
                        <td><input name="contact_location" type="text" id="contact_location" value="<?php echo esc_attr( $contact['location'] ?? 'SYD and KTM' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="contact_location_detail">Location Details</label></th>
                        <td><input name="contact_location_detail" type="text" id="contact_location_detail" value="<?php echo esc_attr( $contact['locationDetail'] ?? 'We work across Australia, Nepal, and worldwide.' ); ?>" class="regular-text" /></td>
                    </tr>
                </table>
            </div>

            <!-- 8. Social Media Channels -->
            <div style="background: #fff; padding: 24px; border: 1px solid #c3c4c7; border-radius: 4px; margin-bottom: 24px;">
                <h2 style="margin-top: 0; border-bottom: 1px solid #f0f0f1; padding-bottom: 12px; font-size: 18px;">
                    <span class="dashicons dashicons-share" style="margin-right: 6px;"></span>
                    8. Social Media Channels
                </h2>
                <table class="form-table">
                    <tr>
                        <th scope="row">Instagram URL</th>
                        <td><input name="social_instagram" type="url" value="<?php echo esc_attr( $socialMap['instagram'] ?? 'https://instagram.com/gyancineart' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row">Facebook URL</th>
                        <td><input name="social_facebook" type="url" value="<?php echo esc_attr( $socialMap['facebook'] ?? 'https://facebook.com/gyancineart' ) ; ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row">X (Twitter) URL</th>
                        <td><input name="social_x" type="url" value="<?php echo esc_attr( $socialMap['x'] ?? 'https://x.com/gyancineart' ); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row">LinkedIn URL</th>
                        <td><input name="social_linkedin" type="url" value="<?php echo esc_attr( $socialMap['linkedin'] ?? 'https://linkedin.com' ); ?>" class="regular-text" /></td>
                    </tr>
                </table>
            </div>

            <p class="submit" style="position: sticky; bottom: 20px; background: rgba(255,255,255,0.92); padding: 12px 18px; border: 1px solid #c3c4c7; border-radius: 4px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                <input type="submit" name="gyan_save_settings" id="submit" class="button button-primary button-large" value="Save All Changes" style="padding: 4px 28px; font-size: 15px; height: 42px;" />
            </p>
        </form>
    </div>

    <!-- Media Library Selectors for Hero, Logo, Collab -->
    <script>
    jQuery(document).ready(function($) {
        function setupMediaPicker(btnId, removeBtnId, hiddenId, urlInputId, previewId, defaultUrl) {
            $(btnId).on('click', function(e) {
                e.preventDefault();
                var frame = wp.media({
                    title: 'Select Image from Media Library',
                    button: { text: 'Use this image' },
                    multiple: false,
                    library: { type: 'image' }
                });

                frame.on('select', function() {
                    var attachment = frame.state().get('selection').first().toJSON();
                    $(hiddenId).val(attachment.id);
                    $(urlInputId).val(attachment.url);
                    $(previewId).html('<img src="' + attachment.url + '" style="max-width: 380px; max-height: 200px; border-radius: 4px; border: 1px solid #c3c4c7; display: block;" alt="Selected Image Preview" />');
                });

                frame.open();
            });

            $(removeBtnId).on('click', function(e) {
                e.preventDefault();
                $(hiddenId).val('');
                $(urlInputId).val(defaultUrl);
                $(previewId).html('<img src="' + defaultUrl + '" style="max-width: 380px; max-height: 200px; border-radius: 4px; border: 1px solid #c3c4c7; display: block;" alt="Default Image Preview" />');
            });
        }

        setupMediaPicker('#gyan_btn_select_hero', '#gyan_btn_remove_hero', '#gyan_hero_image_id', '#gyan_hero_image_url', '#gyan_hero_preview', '<?php echo esc_js( $default_image ); ?>');
        setupMediaPicker('#gyan_btn_select_logo', '#gyan_btn_remove_logo', '#gyan_brand_logo_id', '#gyan_brand_logo_url', '#gyan_logo_preview', '<?php echo esc_js( $default_image ); ?>');
        setupMediaPicker('#gyan_btn_select_collab', '#gyan_btn_remove_collab', '#gyan_collab_image_id', '#gyan_collab_image_url', '#gyan_collab_preview', '<?php echo esc_js( $default_image ); ?>');
    });
    </script>
    <?php
}


add_action( 'admin_enqueue_scripts', function( $hook ) {
    if ( 'toplevel_page_gyan-cineart-settings' === $hook ) {
        wp_enqueue_media();
    }
} );
