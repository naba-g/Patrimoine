<?php

namespace App;

use RuntimeException;

class ApiClient
{
    private string $baseUrl;
    private ?string $token;

    public function __construct(string $baseUrl)
    {
        $this->baseUrl = rtrim($baseUrl, '/');
        $this->token   = $_SESSION['token'] ?? null;
    }

    /**
     * GET générique
     */
    public function get(string $endpoint, array $params = []): array
    {
        return $this->request('GET', $endpoint, $params);
    }


    /**
     * PUT générique
     */
    public function put(string $endpoint, array $data = []): array
    {
        return $this->request('PUT', $endpoint, $data);
    }

    /**
     * POST générique
     */
    public function post(string $endpoint, array $data = []): array
    {
        return $this->request('POST', $endpoint, $data);
    }



    public function postMultipart(string $endpoint, array $postData): array
    {
        $url = $endpoint;
        $token = $_SESSION['token'] ?? null;

        $ch = curl_init($url);

        curl_setopt_array($ch, [
            CURLOPT_POST            => true,
            CURLOPT_RETURNTRANSFER  => true,
            CURLOPT_POSTFIELDS      => $postData,
            CURLOPT_TIMEOUT         => 300, // 5 minutes
            CURLOPT_CONNECTTIMEOUT  => 30,
            CURLOPT_HTTPHEADER      => array_filter([
                'Accept: application/json',
                $token ? "Authorization: Bearer $token" : null
            ]),
        ]);

        $response = curl_exec($ch);

        if ($response === false) {
            #$this->redirect('/login');
            throw new RuntimeException(curl_error($ch));
        }

        $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($status >= 400) {
            #$this->redirect('/login');
            throw new RuntimeException("Erreur API ($status) : $response");
        }

        return json_decode($response, true);
    }


    /**
     * Requête HTTP centrale
     */
    private function request(string $method, string $endpoint, array $data = []): array
    {
        $url = $this->baseUrl . $endpoint;

        if ($method === 'GET' && !empty($data)) {
            $url .= '?' . http_build_query($data);
        }

        $ch = curl_init($url);

        $headers = array_filter([
            'Accept: application/json',
            'Content-Type: application/json',
            $this->token ? 'Authorization: Bearer ' . $this->token : null
        ]);

        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 15,
            CURLOPT_CUSTOMREQUEST  => $method,
            CURLOPT_HTTPHEADER     => $headers,
        ]);

        if ($method !== 'GET') {
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        }

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

        if ($response === false) {
            //$this->redirect('/login');
            throw new RuntimeException('Erreur Reseaux : ');
        }

        curl_close($ch);

        if ($httpCode < 200 || $httpCode >= 300) {
            //$this->redirect('/login');
            throw new RuntimeException("Erreur API ($httpCode)");
        }

        return json_decode($response, true) ?? [];
    }


    private function redirect(string $path): void
    {
        header("Location: $path");
        exit();
    }


    /**
     * DELETE générique
     */
    public function delete(string $endpoint): array
    {
        return $this->request('DELETE', $endpoint);
    }

}