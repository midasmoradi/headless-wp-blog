<?php
/**
 * Headless WordPress configuration.
 *
 * @package HeadlessWPBlog
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Allow GraphQL requests from the Next.js frontend.
 */
add_action(
	'init',
	static function (): void {
		$origin = defined( 'HEADLESS_FRONTEND_URL' ) ? HEADLESS_FRONTEND_URL : 'http://localhost:3000';

		if ( isset( $_SERVER['HTTP_ORIGIN'] ) && $_SERVER['HTTP_ORIGIN'] === $origin ) {
			header( 'Access-Control-Allow-Origin: ' . esc_url_raw( $origin ) );
			header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS' );
			header( 'Access-Control-Allow-Headers: Content-Type, Authorization' );
			header( 'Access-Control-Allow-Credentials: true' );
		}

		if ( 'OPTIONS' === ( $_SERVER['REQUEST_METHOD'] ?? '' ) ) {
			status_header( 200 );
			exit;
		}
	}
);

/**
 * Register ACF field group for blog posts when ACF is available.
 */
add_action(
	'acf/init',
	static function (): void {
		if ( ! function_exists( 'acf_add_local_field_group' ) ) {
			return;
		}

		acf_add_local_field_group(
			[
				'key'      => 'group_headless_blog_post',
				'title'    => 'Blog Post Fields',
				'fields'   => [
					[
						'key'   => 'field_subtitle',
						'label' => 'Subtitle',
						'name'  => 'subtitle',
						'type'  => 'text',
					],
					[
						'key'           => 'field_reading_time',
						'label'         => 'Reading Time (minutes)',
						'name'          => 'reading_time',
						'type'          => 'number',
						'min'           => 1,
						'default_value' => 5,
					],
					[
						'key'   => 'field_seo_description',
						'label' => 'SEO Description',
						'name'  => 'seo_description',
						'type'  => 'textarea',
						'rows'  => 3,
					],
				],
				'location' => [
					[
						[
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'post',
						],
					],
				],
				'show_in_graphql'     => 1,
				'graphql_field_name'  => 'postFields',
			]
		);
	}
);

/**
 * Set ACF JSON save path.
 */
add_filter(
	'acf/settings/save_json',
	static function (): string {
		return WP_CONTENT_DIR . '/acf-json';
	}
);

add_filter(
	'acf/settings/load_json',
	static function ( array $paths ): array {
		$paths[] = WP_CONTENT_DIR . '/acf-json';
		return $paths;
	}
);
