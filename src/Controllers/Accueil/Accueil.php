<?php

namespace App\Controllers\Accueil;

use App\Controller;

class Accueil extends Controller
{

    public function __construct()
    {
        parent::__construct();
    }


    public function index(): void
    {


        parent::view('accueil/index', [
            'npage'=>0,
            'titre'=>'Accueil',
        ]);
    }

}