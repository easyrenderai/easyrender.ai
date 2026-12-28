<?php
defined( 'ABSPATH' ) || exit;

/**
 * "Connect with Easy Render": the owner approves this shop on easyrender.ai and comes back with a key saved,
 * so nobody copies one by hand. OAuth 2.1 with PKCE; the server side is packages/core/src/oauth.ts.
 */
class Easyrender_Connect {
	const PENDING = 'easyrender_connect_';
	const TTL     = 900;

	public static function init(): void {
		add_action( 'admin_post_easyrender_connect', array( __CLASS__, 'start' ) );
		add_action( 'admin_post_easyrender_connected', array( __CLASS__, 'finish' ) );
	}

	/** Where easyrender sends the owner back. The consent screen recognises a shop by this address. */
	public static function return_url(): string {
		return admin_url( 'admin-post.php?action=easyrender_connected' );
	}

	/** The key only ever travels to an https address, or to a shop on the owner's own computer. */
	public static function is_available( string $return_url ): bool {
		$host = wp_parse_url( $return_url, PHP_URL_HOST );
		return 'https' === wp_parse_url( $return_url, PHP_URL_SCHEME ) || in_array( $host, array( 'localhost', '127.0.0.1' ), true );
	}

	private static function random(): string {
		return rtrim( strtr( base64_encode( random_bytes( 32 ) ), '+/', '-_' ), '=' );
	}

	/** Registers the shop. Returns the page to send the owner to, and what finish() needs to trust the answer. */
	public static function begin( Easyrender_Client $client, string $name, string $return_url ): array {
		$pending = array(
			'client_id'  => $client->register( $name, $return_url ),
			'state'      => self::random(),
			'verifier'   => self::random(),
			'return_url' => $return_url,
		);
		$query   = array(
			'response_type'         => 'code',
			'client_id'             => $pending['client_id'],
			'redirect_uri'          => $return_url,
			'state'                 => $pending['state'],
			'code_challenge'        => rtrim( strtr( base64_encode( hash( 'sha256', $pending['verifier'], true ) ), '+/', '-_' ), '=' ),
			'code_challenge_method' => 'S256',
		);
		return array(
			'url'     => $client->base_url() . '/oauth/authorize?' . http_build_query( $query, '', '&', PHP_QUERY_RFC3986 ),
			'pending' => $pending,
		);
	}

	/** The key, or an error when the answer is not for the connection this owner started. */
	public static function complete( Easyrender_Client $client, $pending, string $state, string $code ): string {
		if ( ! is_array( $pending ) || '' === $state || ! hash_equals( (string) $pending['state'], $state ) ) {
			throw new Easyrender_Error( 'This connection expired.', 400, 'expired' );
		}
		return $client->exchange( $pending['client_id'], $pending['return_url'], $code, $pending['verifier'] );
	}

	private static function allow(): void {
		if ( ! current_user_can( Easyrender_Admin::CAP ) ) {
			wp_die( esc_html__( 'You are not allowed to do this.', 'easyrender-3d' ), 403 );
		}
	}

	private static function back( string $result ): void {
		wp_safe_redirect(
			add_query_arg(
				array(
					'page'    => Easyrender_Admin::PAGE,
					'connect' => $result,
				),
				admin_url( 'admin.php' )
			)
		);
		exit;
	}

	public static function start(): void {
		self::allow();
		check_admin_referer( 'easyrender_connect' );
		try {
			$shop  = wp_specialchars_decode( (string) get_bloginfo( 'name' ), ENT_QUOTES );
			$begin = self::begin( Easyrender_Client::from_settings(), $shop, self::return_url() );
		} catch ( Easyrender_Error $e ) {
			self::back( 'failed' );
		}
		set_transient( self::PENDING . get_current_user_id(), $begin['pending'], self::TTL );
		// wp_safe_redirect only goes to this site unless the other host is allowed, and here it is easyrender.ai.
		add_filter(
			'allowed_redirect_hosts',
			static function ( array $hosts ) use ( $begin ): array {
				$hosts[] = (string) wp_parse_url( $begin['url'], PHP_URL_HOST );
				return $hosts;
			}
		);
		wp_safe_redirect( $begin['url'] );
		exit;
	}

	/** The state, tied to this signed-in owner and used once, stands in for a nonce. */
	public static function finish(): void {
		self::allow();
		// phpcs:disable WordPress.Security.NonceVerification -- complete() checks the state.
		$state = isset( $_GET['state'] ) ? sanitize_text_field( wp_unslash( $_GET['state'] ) ) : '';
		$code  = isset( $_GET['code'] ) ? sanitize_text_field( wp_unslash( $_GET['code'] ) ) : '';
		// phpcs:enable
		$name    = self::PENDING . get_current_user_id();
		$pending = get_transient( $name );
		delete_transient( $name );
		if ( '' === $code ) {
			self::back( 'cancelled' );
		}
		try {
			update_option( 'easyrender_api_key', self::complete( Easyrender_Client::from_settings(), $pending, $state, $code ), false );
		} catch ( Easyrender_Error $e ) {
			self::back( 'failed' );
		}
		self::back( 'done' );
	}

	/** What happened, on the plugin page. */
	public static function notice( string $result ): void {
		$messages = array(
			'done'      => array( 'success', __( 'Your shop is connected.', 'easyrender-3d' ) ),
			'cancelled' => array( 'warning', __( 'The connection was cancelled. Nothing changed.', 'easyrender-3d' ) ),
			'failed'    => array( 'error', __( 'The connection did not finish. Try again.', 'easyrender-3d' ) ),
		);
		if ( isset( $messages[ $result ] ) ) {
			echo '<div class="notice notice-' . esc_attr( $messages[ $result ][0] ) . '"><p>' . esc_html( $messages[ $result ][1] ) . '</p></div>';
		}
	}

	public static function button( bool $is_connected ): void {
		echo '<form method="post" id="easyrender-connect" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
		wp_nonce_field( 'easyrender_connect' );
		echo '<input type="hidden" name="action" value="easyrender_connect" />';
		submit_button(
			$is_connected ? __( 'Connect again', 'easyrender-3d' ) : __( 'Connect with Easy Render', 'easyrender-3d' ),
			$is_connected ? 'secondary' : 'primary',
			'easyrender_connect_submit'
		);
		echo '</form>';
	}
}
