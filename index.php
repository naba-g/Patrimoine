<?php

//
declare(strict_types=1);



//
define('LIEN', "http://localhost:8000/");
define('ASSETS', "http://localhost:8000/assets/");


//
use FastRoute\RouteCollector;

//
if (! defined('ROOT_PATH')) {define('ROOT_PATH', "");}

//
require 'vendor/autoload.php';

$app = new \App\Router();


// Configurer les routes
$app->router(function (RouteCollector $r) {

    $r->addRoute(['GET', 'POST'], '[/]', [\App\Controllers\Accueil\Accueil::class, 'index']);
    $r->addRoute(['GET', 'POST'], '/DgepnEntreprises', [\App\Controllers\Reformes\DgepnEntreprises::class, 'index']);
    $r->addRoute(['GET', 'POST'], '/GestionsEntreprises', [\App\Controllers\Reformes\GestionsEntreprises::class, 'index']);
    


    // #SUPER START#
    // $r->addGroup('/admin', function(FastRoute\RouteCollector $r) {
    //     $r->addRoute(['GET', 'POST'], '[/]', [\App\Controllers\super\SuperPersonnel::class,'index']);
    // });

});


$app->run();
