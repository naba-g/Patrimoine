<?php

namespace App;

class Controller extends Template
{
    public function __construct(){

        if (session_status() == PHP_SESSION_NONE){
            session_start();
        }
        parent::__construct();
    }

    public function view(string $template_path,$params = [])
    {
        $this->twig->display($template_path.'.html.twig',$params);
    }
}