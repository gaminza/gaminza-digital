<?php
header('Content-Type: application/json');

require_once 'translations.php';
$lang = isset($_COOKIE['lang']) && in_array($_COOKIE['lang'], ['pt', 'en', 'es', 'de', 'ar', 'zh', 'ru', 'fr', 'it']) ? $_COOKIE['lang'] : 'pt';
$t = $translations[$lang];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método não permitido']);
    exit;
}

$webhook_url = 'https://discord.com/api/webhooks/1473937534311600208/x9mYzeJQ7AAqTqaGYXECaCT6hOgKIzy0JSswec1eQ7j0QACSHg4BZZrxCv_P-xItkZlX';

$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$phone = filter_input(INPUT_POST, 'phone', FILTER_SANITIZE_SPECIAL_CHARS);
$message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_SPECIAL_CHARS);

if (!$name || !$email || !$phone || !$message) {
    echo json_encode(['success' => false, 'message' => $t['form_error_fields']]);
    exit;
}

$data = [
    'content' => '@here',
    'username' => 'Gaminza Bot',
    'embeds' => [
        [
            'title' => '🚀 Novo Contato Recebido!',
            'color' => 4872832, // #4ade80 (Primary Green)
            'fields' => [
                [
                    'name' => '👤 Nome',
                    'value' => $name,
                    'inline' => false
                ],
                [
                    'name' => '📧 E-mail',
                    'value' => $email,
                    'inline' => false
                ],
                [
                    'name' => '📞 Telefone',
                    'value' => $phone,
                    'inline' => false
                ],
                [
                    'name' => '💬 Mensagem',
                    'value' => $message,
                    'inline' => false
                ]
            ],
            'footer' => [
                'text' => 'Gaminza | Website Leads'
            ],
            'timestamp' => date('c')
        ]
    ]
];

$ch = curl_init($webhook_url);
curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-type: application/json'));
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
curl_setopt($ch, CURLOPT_HEADER, 0);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($http_code >= 200 && $http_code < 300) {
    echo json_encode(['success' => true, 'message' => $t['form_success']]);
} else {
    echo json_encode(['success' => false, 'message' => $t['form_error_generic']]);
}
