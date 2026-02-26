<?php

namespace App\Controllers\Reformes;
use App\Controller;
class DgepnEntreprises extends Controller
{

    public function __construct()
    {
        parent::__construct();
    }

    public function index()
    {
        parent::view('reformes/dgepn/dgepn-entreprises', [
            'titre'=>'DGEPN Entreprises',
        ]);
    }

    

}
