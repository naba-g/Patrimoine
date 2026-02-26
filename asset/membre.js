var budget = angular.module('budget', []);
budget.controller('membre', function($scope,$http,$sce) {
$scope.aff="ok";

$scope.locale = 'fr'; // langue par défaut

$scope.Initialise= function(){
    $scope.initialise_fichier();
    $scope.initialise_mission();
    $scope.getDefaultAuth();
    $scope.initialise_echo();
   // $('#staticBackdrop').modal('show');
}
$scope.isModal=false;
//pour une photo de couverture
  $scope.Affiche = function(){
    $scope.auth=true;
    var date = new Date();
    var statut = { auth: $scope.auth, dateExpiration: date.setDate(date.getDate() + 1) };

    localStorage.setItem("statut", JSON.stringify(statut));
  }

  // récupération de la valeur par défaut de auth
  $scope.getDefaultAuth = function () {
    $scope.auth=false;
  }

//Fonction recupere la liste des membre du cabinet
$scope.ListeEquipe = [];
$scope.getEquipe = function(id){
	
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/GetEquipe.php?id_epe='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
$scope.isModal=true;
        
        $scope.ListeEquipe=data;
		// $('#exampleModalScrollable').modal('show');
$scope.isModal=true;

    });
}
//Fonction recupere la liste des structures rattachées
$scope.ListeRattache = [];
$scope.getRattache = function(id){
	
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/GetStructureRattache.php?id_cnt='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
$scope.isModal=true;
        
        $scope.ListeRattache=data;
		// $('#exampleModalScrollable').modal('show');
$scope.isModal=true;

    });
}

//Fonction recupere la liste des structures SOUS TUTELLE de la table 1
$scope.ListeSousTutelle1 = [];
$scope.getSousTutelle1 = function(id){
	
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/GetStructureSousTutelle1.php?id_cnt='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
$scope.isModal=true;
        
        $scope.ListeSousTutelle1=data;
		// $('#exampleModalScrollable').modal('show');
$scope.isModal=true;

    });
}

//Fonction recupere la liste des structures SOUS TUTELLE de la table 2 les sociétés a participations financières
$scope.ListeSousTutelle2 = [];
$scope.getSousTutelle2 = function(id){
	
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/GetStructureSousTutelle2.php?id_cnt='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
$scope.isModal=true;
        
        $scope.ListeSousTutelle2=data;
		// $('#exampleModalScrollable').modal('show');
$scope.isModal=true;

    });
}

//Fonction recupere la liste des structures SOUS TUTELLE de la table 3
$scope.ListeSousTutelle3 = [];
$scope.getSousTutelle3 = function(id){
	
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/GetStructureSousTutelle3.php?id_cnt='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
$scope.isModal=true;
        
        $scope.ListeSousTutelle3=data;
		// $('#exampleModalScrollable').modal('show');
$scope.isModal=true;

    });
}

//Fonction qui affiche les fichiers lois de finances
$scope.fichier=[];
$scope.affiche_fichier = function(annee) {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=all_loi_finance&annee='+annee,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.fichier=data;
		$('#'+annee).tab('show');
    });
}
//Fonction qui affiche les missions
$scope.mission=[];
$scope.affiche_mission = function(id) {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=all_mission&id='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.mission=data;
		// $('#'+annee).tab('show');
    });
}

//fonction de recuperation pour la dernière date
$scope.initialise_echo = function() {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=one_echo',
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.echo=data;
        $( ".tabs-menu li:first-child" ).addClass( "current" );
    });
}

$scope.echo=[];
$scope.trustSrc = $sce.trustAsResourceUrl;
$scope.affiche_echo = function(id) {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=all_echo&id='+id,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.echo=data;
    });
}

//fonction de recuperation pour la dernière date
$scope.initialise_fichier = function() {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=one_fichier',
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.fichier=data;
        $( "#nav-tab a:first-child" ).addClass( "active" );
    });
}

//fonction de recuperation pour la dernière date
$scope.initialise_mission = function() {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=one_mission',
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.mission=data;
        $( ".tabs-menu li:first-child" ).addClass( "current" );
    });
}

//Fonction qui affiche les fichiers execution budgetaire
$scope.fichier=[];
$scope.getExecutionBudgetaire = function(annee) {
    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=all_execution_budgetaire&annee='+annee,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.fichier=data;
		// $('#'+annee).tab('show');
    });
}

//Fonction qui affiche les fichiers marche public
$scope.fichier=[];
$scope.getMarchePublic = function(annee) {
    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=all_marche_public&annee='+annee,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.fichier=data;
		// $('#'+annee).tab('show');
    });
}

//tableau qui recupere tous les indicateurs 
$scope.ValeurIndicateur = [];

//Fonction qui recupere les valeurs 
$scope.getValeur = function(id){
    
	 $http({ 
        method: 'GET',
        url: $scope.link+'/api/getValeur.php?Action=all_indicateur&id_ind='+id,
        headers:{'Content-Type': 'application/json;charset=UTF-8'}
    })
    .success(function(data){
        
        $scope.ValeurIndicateur=data;
		$scope.getListeIndicateur();
		// $('#exampleModalCenter').modal('show');
    });
}

//Fonction qui affiche les fichiers lois de finances
$scope.fichier=[];
$scope.GetLastYearFileByCategorie = function(categories) {

    $http({ 
        method: 'GET',
        url: $scope.link+'/api/getFichier.php?Action=GetLastYearFileByCategorie&idtf_fic='+categories,
        headers:{'Content-Type': 'application/x-www-form-urlencoded'}
    })
    .success(function(data){
        $scope.fichier=data;
		// $('#'+annee).tab('show');
    });
}

//fonction qui recupere le nom des indicateurs clés 
$scope.getNomOption = function(Option){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ValeurIndicateur.length-1; i++){
        if($scope.ValeurIndicateur[i].idind_val == Option){

            Retour = $scope.getInternationalContent($scope.ValeurIndicateur[i].libelle_ind, $scope.ValeurIndicateur[i].libelle_en_ind);

            break;
        }
	}
	
	return Retour;
}

//fonction qui recupere l'unité'
$scope.getUniteOption = function(Option){
		
    var Retour = 0;
    
    for(var i=0; i<= $scope.ValeurIndicateur.length-1; i++){
      if($scope.ValeurIndicateur[i].idind_val == Option){
        Retour = $scope.getInternationalContent($scope.ValeurIndicateur[i].unite_val, $scope.ValeurIndicateur[i].unite_en_val);
        break;
      }
    }
    
    return Retour;
  }

//tableau qui recupere la liste des indicateurs et les valeurs 
$scope.ListeIndicateur = [];
//fonction qui recupere la liste des indicateurs et les valeurs
$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ValeurIndicateur.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ValeurIndicateur[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ValeurIndicateur[i].idind_val);
		}
	}
}

// Fonction qui affiche le contenu adéquate suivant la langue
$scope.getInternationalContent = function(francais, anglais){

    if(francais == null || francais == ''){
        return anglais
    }
    
    if(anglais == null || anglais == ''){
        return francais
    }

    if($scope.locale == "fr"){
        return francais
    }else if($scope.locale == "en"){
        return anglais
    }
}

$scope.showViewNumber = 1
// console.log($scope.showViewNumber);

$scope.initialiseShowingViewNumber = function(){
    // if (localStorage.getItem("showViewNumber")) {
    //   $scope.showViewNumber = parseInt(localStorage.getItem("showViewNumber"));
    // }
}

$scope.changeShowingViewNumber = function(){
    console.log($scope.showViewNumber);
    $scope.showViewNumber == 0 ? $scope.showViewNumber = 1 : $scope.showViewNumber = 0;
    localStorage.setItem("showViewNumber", $scope.showViewNumber);
    // console.log("final",$scope.showViewNumber);
}

});

// directive pour prendre en compte les style html
budget.directive('ngHtmlCompile', function($compile) {
    return {
        restrict: 'A',
        link: function(scope, element, attrs) {
            scope.$watch(attrs.ngHtmlCompile, function(newValue, oldValue) {
                element.html(newValue);
                $compile(element.contents())(scope);
            });
        }
    }

//

});

budget.filter('truncate', function () {
    return function (value, wordwise, max, tail) {
        if (!value) return '';
        max = parseInt(max, 10);
        if (!max) return value;
        if (value.length <= max) return value;

        value = value.substr(0, max);
        if (wordwise) {
            var lastspace = value.lastIndexOf(' ');
            if (lastspace != -1) {
                value = value.substr(0, lastspace);
            }
        }
        return value + (tail || ' …');
    };
});