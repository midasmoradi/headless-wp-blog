#!/bin/sh
set -eu

WP_PATH="/var/www/html"
WP_CLI="wp --path=$WP_PATH --allow-root"

echo "Waiting for WordPress..."
until $WP_CLI core is-installed 2>/dev/null || curl -sf "http://wordpress/wp-admin/install.php" >/dev/null 2>&1; do
	sleep 3
done

if ! $WP_CLI core is-installed 2>/dev/null; then
	echo "Installing WordPress..."
	$WP_CLI core install \
		--url="http://localhost:${WORDPRESS_PORT:-8080}" \
		--title="${WP_SITE_TITLE:-Headless WP Blog}" \
		--admin_user="${WP_ADMIN_USER:-admin}" \
		--admin_password="${WP_ADMIN_PASSWORD:-admin}" \
		--admin_email="${WP_ADMIN_EMAIL:-admin@example.com}" \
		--skip-email
fi

install_plugin() {
	SLUG="$1"
	URL="$2"
	if ! $WP_CLI plugin is-installed "$SLUG" 2>/dev/null; then
		echo "Installing $SLUG..."
		$WP_CLI plugin install "$URL" --activate
	else
		$WP_CLI plugin activate "$SLUG" 2>/dev/null || true
	fi
}

install_plugin wp-graphql "https://github.com/wp-graphql/wp-graphql/releases/download/v2.1.0/wp-graphql.zip"
install_plugin advanced-custom-fields "advanced-custom-fields"
install_plugin wpgraphql-acf "https://github.com/wp-graphql/wpgraphql-acf/releases/download/v2.4.1/wpgraphql-acf.zip"

$WP_CLI rewrite structure '/%postname%/' --hard
$WP_CLI rewrite flush --hard

# Sample content for demo.
if [ "$($WP_CLI post list --post_type=post --format=count)" = "0" ]; then
	echo "Creating sample posts..."
	$WP_CLI post create \
		--post_title="Building a Headless WordPress Blog with Next.js" \
		--post_status=publish \
		--post_content="<p>Decoupled WordPress exposes content through WPGraphQL while Next.js handles rendering with SSG and ISR for near-instant page loads.</p><p>This architecture separates content management from presentation, enabling multi-channel delivery and top Core Web Vitals scores.</p>"

	$WP_CLI post create \
		--post_title="ACF + WPGraphQL: Query Only What You Need" \
		--post_status=publish \
		--post_content="<p>Advanced Custom Fields model structured content in WordPress. WPGraphQL for ACF exposes those fields in GraphQL so the frontend fetches exactly the data each view requires.</p>"

	$WP_CLI post create \
		--post_title="Core Web Vitals with Static Generation" \
		--post_status=publish \
		--post_content="<p>SSG pre-renders pages at build time. ISR revalidates in the background so content stays fresh without sacrificing performance.</p>"
fi

$WP_CLI option update blogdescription "Decoupled WordPress + Next.js + WPGraphQL"
$WP_CLI option update show_on_front posts

echo "Setup complete. GraphQL endpoint: http://wordpress/graphql"
