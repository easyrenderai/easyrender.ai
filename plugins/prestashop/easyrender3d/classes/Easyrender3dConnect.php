<?php
if (!defined('_PS_VERSION_')) {
    exit;
}

/**
 * "Connect with Easy Render": the merchant approves this shop on easyrender.ai and a key is saved, so nobody
 * copies one by hand. OAuth 2.1 with PKCE; the server side is packages/core/src/oauth.ts. No PrestaShop code here.
 */
class Easyrender3dConnect
{
    const TTL = 900;

    /** The key only ever travels to an https address, or to a shop on the merchant's own computer. */
    public static function isAvailable($returnUrl)
    {
        return parse_url($returnUrl, PHP_URL_SCHEME) === 'https'
            || in_array(parse_url($returnUrl, PHP_URL_HOST), array('localhost', '127.0.0.1'), true);
    }

    private static function base64Url($bytes)
    {
        return rtrim(strtr(base64_encode($bytes), '+/', '-_'), '=');
    }

    /** Registers the shop. Returns the page to send the merchant to, and what complete() needs to trust the answer. */
    public static function begin(Easyrender3dClient $client, $name, $returnUrl)
    {
        $pending = array(
            'client_id' => $client->register($name, $returnUrl),
            'state' => self::base64Url(random_bytes(32)),
            'verifier' => self::base64Url(random_bytes(32)),
            'return_url' => $returnUrl,
            'expires' => time() + self::TTL,
        );
        $query = array(
            'response_type' => 'code',
            'client_id' => $pending['client_id'],
            'redirect_uri' => $returnUrl,
            'state' => $pending['state'],
            'code_challenge' => self::base64Url(hash('sha256', $pending['verifier'], true)),
            'code_challenge_method' => 'S256',
        );

        return array(
            'url' => $client->baseUrl() . '/oauth/authorize?' . http_build_query($query, '', '&', PHP_QUERY_RFC3986),
            'pending' => $pending,
        );
    }

    /** Whether an answer belongs to the connection this shop started. */
    public static function isExpected($pending, $state)
    {
        return is_array($pending) && isset($pending['state'], $pending['expires']) && $pending['expires'] > time()
            && is_string($state) && hash_equals((string) $pending['state'], $state);
    }

    public static function complete(Easyrender3dClient $client, array $pending, $code)
    {
        return $client->exchange($pending['client_id'], $pending['return_url'], (string) $code, $pending['verifier']);
    }
}
