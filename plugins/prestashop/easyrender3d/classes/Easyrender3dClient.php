<?php
if (!defined('_PS_VERSION_')) {
    exit;
}

class Easyrender3dError extends Exception
{
    /** @var string */
    public $errorCode;

    public function __construct($message, $status = 0, $errorCode = '')
    {
        parent::__construct($message, (int) $status);
        $this->errorCode = $errorCode;
    }
}

/**
 * Talks to the easyrender catalogue API with the merchant's API key. No generation logic here.
 */
class Easyrender3dClient
{
    /** @var string */
    private $base;
    /** @var string */
    private $key;
    /** @var callable|null fn($method, $url, $headers, $body): array('status' => int, 'body' => string) */
    private $http;

    public function __construct($base, $key, $http = null)
    {
        $this->base = rtrim($base, '/');
        $this->key = (string) $key;
        $this->http = $http;
    }

    public function hasKey()
    {
        return $this->key !== '';
    }

    public function baseUrl()
    {
        return $this->base;
    }

    /** What a run for $items products costs, and the merchant's balance. */
    public function quote($items)
    {
        return $this->request('GET', '/api/catalog/quote?items=' . max(1, (int) $items));
    }

    /** Queues products. $maxCredits is the total the merchant approved. */
    public function submit($store, array $items, $maxCredits)
    {
        return $this->request('POST', '/api/catalog', array(
            'platform' => 'prestashop',
            'store' => $store,
            'maxCredits' => (int) $maxCredits,
            'items' => array_values($items),
        ));
    }

    /** The shop's products and their states. Also moves the queue forward on the server. */
    public function status($store)
    {
        return $this->request('GET', '/api/catalog?platform=prestashop&store=' . rawurlencode($store));
    }

    public function forget($store)
    {
        $this->request('DELETE', '/api/catalog?platform=prestashop&store=' . rawurlencode($store));
    }

    /** Introduces this shop to easyrender so its owner can approve it. Returns the id to use in the next steps. */
    public function register($name, $returnUrl)
    {
        $client = $this->send('POST', '/api/oauth/register', array('Content-Type: application/json'), json_encode(array(
            'client_name' => $name,
            'redirect_uris' => array($returnUrl),
        )));
        if (empty($client['client_id'])) {
            throw new Easyrender3dError('easyrender returned an error.');
        }

        return (string) $client['client_id'];
    }

    /** Swaps the one-time code the merchant came back with for an API key. */
    public function exchange($clientId, $returnUrl, $code, $verifier)
    {
        $token = $this->send('POST', '/api/oauth/token', array('Content-Type: application/x-www-form-urlencoded'), http_build_query(array(
            'grant_type' => 'authorization_code',
            'client_id' => $clientId,
            'redirect_uri' => $returnUrl,
            'code' => $code,
            'code_verifier' => $verifier,
        ), '', '&'));
        if (empty($token['access_token'])) {
            throw new Easyrender3dError('easyrender returned an error.');
        }

        return (string) $token['access_token'];
    }

    private function request($method, $path, $body = null)
    {
        if (!$this->hasKey()) {
            throw new Easyrender3dError('Add your easyrender API key first.', 401, 'unauthorized');
        }
        $headers = array('Authorization: Bearer ' . $this->key, 'Content-Type: application/json');

        return $this->send($method, $path, $headers, $body === null ? null : json_encode($body));
    }

    private function send($method, $path, array $headers, $payload)
    {
        $headers[] = 'Accept: application/json';
        $url = $this->base . $path;
        $response = $this->http
            ? call_user_func($this->http, $method, $url, $headers, $payload)
            : self::curl($method, $url, $headers, $payload);

        $data = $response['body'] === '' ? array() : json_decode($response['body'], true);
        if ($response['status'] >= 400) {
            $message = is_array($data) && isset($data['error']) ? (string) $data['error'] : 'easyrender returned an error.';
            $code = is_array($data) && isset($data['code']) ? (string) $data['code'] : '';
            throw new Easyrender3dError($message, $response['status'], $code);
        }

        return is_array($data) ? $data : array();
    }

    private static function curl($method, $url, array $headers, $payload)
    {
        $ch = curl_init($url);
        curl_setopt_array($ch, array(
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 60,
            CURLOPT_FOLLOWLOCATION => false,
        ));
        if ($payload !== null) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
        }
        $body = curl_exec($ch);
        if ($body === false) {
            $message = curl_error($ch);
            curl_close($ch);
            throw new Easyrender3dError('Could not reach easyrender: ' . $message);
        }
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);

        return array('status' => $status, 'body' => (string) $body);
    }
}
