<?php

namespace App\Controllers\Reformes;
use App\Controller;
class GestionsEntreprises extends Controller
{

    public function __construct()
    {
        parent::__construct();
    }

    public function index()
    {
        parent::view('reformes/gestions_entreprises/gestions-entreprises', [
            'titre'=>'Gestions Entreprises',
        ]);
    }
}