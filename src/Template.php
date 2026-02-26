<?php

namespace App;

//use Twig\Environment;
//use Twig\Loader\FilesystemLoader;

use Twig\Environment;
use Twig\Loader\FilesystemLoader;

use Twig\TwigFunction;

class Template
{
    public $twig;
    public $loader;

    public const TEMPLATES_FOLDER = ROOT_PATH . 'templates';

    public function __construct(){
        $this->loader = new FilesystemLoader(self::TEMPLATES_FOLDER);
        $this->twig = new Environment($this->loader);

        // Fonction asset() (équivalent Symfony)
        $this->twig->addFunction(new TwigFunction('asset', function (string $path) {
            return '/asset/' . ltrim($path, '/');
        }));
    }


}