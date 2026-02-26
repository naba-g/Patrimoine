<?php

namespace App;

use FastRoute\Dispatcher;
use function FastRoute\simpleDispatcher;

class Router
{
    private $dispatcher;

    public function router(callable $routes) {
        $this->dispatcher = simpleDispatcher($routes);
    }

    public function run() {
        $httpMethod = $_SERVER['REQUEST_METHOD'];
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        $routeInfo = $this->dispatcher->dispatch($httpMethod, $uri);

        switch ($routeInfo[0]) {
            case Dispatcher::NOT_FOUND:
                http_response_code(404);
                echo "404 - Page Not Found Mauvais lien";
                header('location: /login');
                break;
            case Dispatcher::METHOD_NOT_ALLOWED:
                http_response_code(405);
                echo "405 - Method Not Allowed";
                break;
            case Dispatcher::FOUND:
                [$controller, $method] = $routeInfo[1];
                $vars = $routeInfo[2];
                (new $controller())->$method($vars);
                break;
        }
    }

}