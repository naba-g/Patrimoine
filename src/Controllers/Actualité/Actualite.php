<?php

namespace App\Controllers;

use App\Controller;

class Actualite extends Controller
{

    public function __construct()
    {
        parent::__construct();
    }


    public function index(): void
    {

        parent::view('public/connexion/index', [
            'npage'=>0,
            'titre'=>'Accueil',
            'messages'=>$flash_infos
        ]);
    }

}