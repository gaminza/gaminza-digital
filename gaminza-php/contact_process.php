<?php
/**
 * Contact form handler for Gaminza
 */

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitizar inputs
    $name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING);
    $email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
    $message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING);

    // No mundo real, aqui você enviaria um e-mail ou salvaria no banco de dados
    // Para este demo, apenas simularemos o sucesso

    $response = [
        'status' => 'success',
        'message' => 'Obrigado, ' . $name . '! Sua mensagem foi enviada com sucesso.'
    ];

    header('Content-Type: application/json');
    echo json_encode($response);
    exit;
} else {
    header("Location: index.php");
    exit;
}
