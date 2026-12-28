<?php
if (!defined('_PS_VERSION_')) {
    exit;
}

require_once dirname(__FILE__) . '/../../classes/Easyrender3dPrestaShop.php';

/**
 * Where easyrender.ai sends the merchant back after they approve the shop. It is a shop page because a back-office
 * address holds the secret admin folder and a token, which must not leave the shop. The one-time state, known only
 * to the merchant's browser and this shop, stands in for the back-office session.
 */
class Easyrender3dConnectModuleFrontController extends ModuleFrontController
{
    /** The code only travels over https. PrestaShop would send a shop that uses it only at checkout back to http. */
    public $ssl = true;

    /** A shop that is not open yet can connect too. */
    protected function displayMaintenancePage()
    {
    }

    public function display()
    {
        $isConnected = false;
        $pending = json_decode((string) Configuration::getGlobalValue('EASYRENDER3D_CONNECT'), true);
        // A wrong state leaves the pending connection alone, so a stranger's request cannot cancel it.
        if (Easyrender3dConnect::isExpected($pending, Tools::getValue('state'))) {
            Configuration::deleteByName('EASYRENDER3D_CONNECT');
            $code = (string) Tools::getValue('code');
            try {
                if ($code !== '') {
                    $key = Easyrender3dConnect::complete(Easyrender3dFactory::client(), $pending, $code);
                    Configuration::updateValue('EASYRENDER3D_API_KEY', $key, false, (int) $pending['id_shop_group'], (int) $pending['id_shop']);
                    $isConnected = true;
                }
            } catch (Easyrender3dError $e) {
                $isConnected = false;
            }
        }
        $title = $isConnected
            ? $this->module->l('Your shop is connected.', 'connect')
            : $this->module->l('The shop was not connected.', 'connect');
        $body = $this->module->l('Close this tab and go back to the module.', 'connect');
        header('Content-Type: text/html; charset=utf-8');
        header('Cache-Control: no-store');
        header('Referrer-Policy: no-referrer');
        die('<!doctype html><html lang="' . htmlspecialchars($this->context->language->iso_code, ENT_QUOTES, 'UTF-8') . '"><head><meta charset="utf-8">'
            . '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Easy Render</title></head>'
            . '<body style="font-family:sans-serif;max-width:32rem;margin:20vh auto;padding:0 1rem;text-align:center">'
            . '<h1 style="font-size:1.5rem">' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</h1>'
            . '<p>' . htmlspecialchars($body, ENT_QUOTES, 'UTF-8') . '</p></body></html>');
    }
}
