
budget.controller('statistique', function($scope,$http,blockUI) {
$scope.aff="ok";
$scope.locale = 'fr'; // langue par défaut

// 
  $scope.dateactu = new Date();
  $scope.n = $scope.dateactu.getFullYear();
  $scope.Listeyear = [];
  $scope.ListeyearFiche = [];
  for (var i= $scope.n; i >= 1960; i--){
  $scope.Listeyear.push(i);
  }
  for (var i= $scope.n-2; i >= 2020; i--){
	$scope.ListeyearFiche.push(i);
	}
  // 
  $scope.Recherche = {

	incateurs:"",
	annee_debut:"",
	annee_fin:"",
};

//
$scope.VueCreationCompte = "Etape1";

$scope.EtapeSuivante = function(Etape){
	
	if(Etape == 1){
		
		$scope.VueCreationCompte = "Etape1";

		// $scope.initialise_Recherche();
        // $scope.ListeAnnee = [];
        // $scope.ListeIndicateur = [];
		
	}else if(Etape == 2){
	
		$scope.VueCreationCompte = "Etape2";
		
		$(".js-example-basic-multiple1").val("").trigger("change");
        $scope.ListeAnnee = [];
        // $scope.ListeIndicateur = [];
		
	}else if(Etape == 3){
	
  $scope.VueCreationCompte = "Etape3";
  $(".js-example-basic-multiple2").val("").trigger("change");
  
	}else if(Etape == 4){
	
$scope.VueCreationCompte = "Etape4";
$(".js-example-basic-multiple3").val("").trigger("change");

}else if(Etape == 5){
	
$scope.VueCreationCompte = "Etape5";
$(".js-example-basic-multiple4").val("").trigger("change");

}
}

$scope.initStat = function(){
	$scope.StartPatienteur();

	setTimeout(() => {
		$scope.StopPatienteur();
	}, 100)
}


$scope.tous = function(){
	$scope.ind=$scope.Recherche.indicateurs;
 $scope.Recherche = {
		indicateurs:$scope.ind,
		annee_debut:"",
		annee_fin:""
	};
}

$scope.ListeData = [];

$scope.getData = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin+'&cat='+1}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		$scope.getListeIndicateur();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.ListeIndicateur = [];

$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ListeData[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ListeData[i].idind_val);
		}
	}
}

//3 eme 

$scope.ListeData = [];

$scope.getDonnnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.getValeurOptionAnnee = function(Option, Annee){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	
	  if($scope.ListeData[i].idind_val == Option && $scope.ListeData[i].annee_val == Annee){

		  Retour = $scope.ListeData[i].valeur_val;
		  break;
		}
	}
	
	return Retour;
}

$scope.getNomOption = function(Option){
	console.log("langue", $scope.locale);
	var Retour = 0;
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if($scope.ListeData[i].idind_val == Option){
		Retour = $scope.getInternationalContent($scope.ListeData[i].indicateur_ind, $scope.ListeData[i].indicateur_en_ind);
		  break;
		}
	}
	
	return Retour;
}
	$scope.getMesure = function(Option){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){

	  if($scope.ListeData[i].idind_val == Option){
		  Retour = $scope.getInternationalContent($scope.ListeData[i].unite_val, $scope.ListeData[i].unite_en_val);
		  break;
		}
	}
	
	return Retour;
}



/////////////////////////

	$scope.Recherche = {

		unite:"",
		annee_debut:"",
		annee_fin:"",
		

};

$scope.initialise_Recherche = function(){

	$scope.Recherche = {

		indicateurs:[],
		annee_debut:"",
		annee_fin:"",
		
	
	};
	// $(function(){
		
		$(".js-example-basic-multiple").val("").trigger("change");
		//alert(1);
	// });
	
	
}


$scope.ListeData = [];
  $scope.getDonnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin+'&cat='+2}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		$scope.getListeIndicateur();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=8; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.ListeIndicateur = [];

$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ListeData[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ListeData[i].idind_val);
		}
	}
}

//3 eme 

$scope.ListeData = [];

$scope.getDonnnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.getValeurOptionAnnee = function(Option, Annee){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	
	  if($scope.ListeData[i].idind_val == Option && $scope.ListeData[i].annee_val == Annee){

		  Retour = $scope.ListeData[i].valeur_val;
		  break;
		}
	}
	
	return Retour;
}

//////////////////////////////////////////
/////////////////////////
  $scope.getBalance = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin+'&cat='+3}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		$scope.getListeIndicateur();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.ListeIndicateur = [];

$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ListeData[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ListeData[i].idind_val);
		}
	}
}

//3 eme 

$scope.ListeData = [];

$scope.getDonnnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.getValeurOptionAnnee = function(Option, Annee){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	
	  if($scope.ListeData[i].idind_val == Option && $scope.ListeData[i].annee_val == Annee){

		  Retour = $scope.ListeData[i].valeur_val;
		  break;
		}
	}
	
	return Retour;
}

///////////////////////////////////////////
  $scope.getSecteur = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin+'&cat='+4}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		$scope.getListeIndicateur();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.ListeIndicateur = [];

$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ListeData[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ListeData[i].idind_val);
		}
	}
}

//3 eme 

$scope.ListeData = [];

$scope.getDonnnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.getValeurOptionAnnee = function(Option, Annee){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	
	  if($scope.ListeData[i].idind_val == Option && $scope.ListeData[i].annee_val == Annee){

		  Retour = $scope.ListeData[i].valeur_val;
		  break;
		}
	}
	
	return Retour;
}

/////////////////////////////////////////////
///////////////////////////////////////////
  $scope.getPortefeuille = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin+'&cat='+5}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		$scope.getListeIndicateur();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.ListeIndicateur = [];

$scope.getListeIndicateur = function(){
		
	$scope.ListeIndicateur = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeIndicateur.includes($scope.ListeData[i].idind_val)){
		  $scope.ListeIndicateur.push($scope.ListeData[i].idind_val);
		}
	}
}

//3 eme 

$scope.ListeData = [];

$scope.getDonnnees = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/apitest.php?unite='+$scope.Recherche.indicateurs+'&annee_debut='+$scope.Recherche.annee_debut+'&annee_fin='+$scope.Recherche.annee_fin}).
	success(function(data, statut, headers, config){
	
		$scope.ListeData = data;
		$scope.getListeAnnee();
		//console.log($scope.ListeData);
	});
}

$scope.ListeAnnee = [];

$scope.getListeAnnee = function(){
		
	$scope.ListeAnnee = [];
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	  if(!$scope.ListeAnnee.includes($scope.ListeData[i].annee_val)){
		  $scope.ListeAnnee.push($scope.ListeData[i].annee_val);
		}
	}
}

$scope.getValeurOptionAnnee = function(Option, Annee){
		
	var Retour = 0;
	
	for(var i=0; i<= $scope.ListeData.length-1; i++){
	
	  if($scope.ListeData[i].idind_val == Option && $scope.ListeData[i].annee_val == Annee){

		  Retour = $scope.ListeData[i].valeur_val;
		  break;
		}
	}
	
	return Retour;
}

//T�l�charger donn�es format excel
$scope.TelechargerDonneesExcel = function() {
	
	var ep = new ExcelPlus();
	ep.createFile($scope.locale == "fr" ? "SECTEUR REEL": "REAL SECTOR");
	var EnteteDonnees = [$scope.locale == "fr" ? "INDICATEUR": "INDICATOR"];
	
	for(var i=0; i<= $scope.ListeAnnee.length-1; i++){
	  
	  EnteteDonnees.push($scope.ListeAnnee[i]);
	}
	
	ep.writeRow(1, EnteteDonnees);
	
	for (var j = 0; j <= $scope.ListeIndicateur.length - 1; j++) {	
		
		var LigneN = [$scope.getNomOption($scope.ListeIndicateur[j])+" "+($scope.getMesure($scope.ListeIndicateur[j]))];
		
		  for(var k=0; k<= $scope.ListeAnnee.length-1; k++){
			  
			
			  LigneN.push($scope.getValeurOptionAnnee($scope.ListeIndicateur[j], $scope.ListeAnnee[k]));
		  }
		ep.writeRow(j+2, LigneN);
	
	}

	ep.saveAs($scope.locale == "fr" ? "SECTEUR REEL": "REAL SECTOR");
}
//Fin t�l�charg� donn�es  format excel


	//T�l�charger donn�es format excel
$scope.TelechargerDonneesExcelFinances = function() {
	
	var ep = new ExcelPlus();
	ep.createFile($scope.locale == "fr" ? "FINANCES": "FINANCES");
	var EnteteDonnees = [$scope.locale == "fr" ? "INDICATEUR": "INDICATOR"];
	
	for(var i=0; i<= $scope.ListeAnnee.length-1; i++){
	  
	  EnteteDonnees.push($scope.ListeAnnee[i]);
	}
	
	ep.writeRow(1, EnteteDonnees);
	
	for (var j = 0; j <= $scope.ListeIndicateur.length - 1; j++) {	
		
		var LigneN = [$scope.getNomOption($scope.ListeIndicateur[j])+" "+($scope.getMesure($scope.ListeIndicateur[j]))];
		  for(var k=0; k<= $scope.ListeAnnee.length-1; k++){
	  
			  LigneN.push($scope.getValeurOptionAnnee($scope.ListeIndicateur[j], $scope.ListeAnnee[k]));
		  }
		ep.writeRow(j+2, LigneN);
		
	}

	ep.saveAs($scope.locale == "fr" ? "FINANCES": "FINANCES");
}
//Fin t�l�charg� donn�es  format excel

//T�l�charger donn�es format excel
$scope.TelechargerDonneesExcelBalance = function() {
	
	var ep = new ExcelPlus();
	ep.createFile($scope.locale == "fr" ? "FINANCES": "FINANCES");
	var EnteteDonnees = [$scope.locale == "fr" ? "INDICATEUR": "INDICATOR"];
	
	for(var i=0; i<= $scope.ListeAnnee.length-1; i++){
	  
	  EnteteDonnees.push($scope.ListeAnnee[i]);
	}
	
	ep.writeRow(1, EnteteDonnees);
	
	for (var j = 0; j <= $scope.ListeIndicateur.length - 1; j++) {	
		
		var LigneN = [$scope.getNomOption($scope.ListeIndicateur[j])+" "+($scope.getMesure($scope.ListeIndicateur[j]))];
		  for(var k=0; k<= $scope.ListeAnnee.length-1; k++){
	  
			  LigneN.push($scope.getValeurOptionAnnee($scope.ListeIndicateur[j], $scope.ListeAnnee[k]));
		  }
		ep.writeRow(j+2, LigneN);
		
	}

	ep.saveAs("BALANCE");
}
//Fin t�l�charg� donn�es  format excel

//T�l�charger donn�es format excel
$scope.TelechargerDonneesExcelMonetaire = function() {
	
	var ep = new ExcelPlus();
	ep.createFile($scope.locale == "fr" ? "SECTEUR MONETAIRE": "MONETARY SECTOR");
	var EnteteDonnees = [$scope.locale == "fr" ? "INDICATEUR": "INDICATOR"];
	
	for(var i=0; i<= $scope.ListeAnnee.length-1; i++){
	  
	  EnteteDonnees.push($scope.ListeAnnee[i]);
	}
	
	ep.writeRow(1, EnteteDonnees);
	
	for (var j = 0; j <= $scope.ListeIndicateur.length - 1; j++) {	
		
		var LigneN = [$scope.getNomOption($scope.ListeIndicateur[j])+" "+($scope.getMesure($scope.ListeIndicateur[j]))];
		  for(var k=0; k<= $scope.ListeAnnee.length-1; k++)
		  {
	  
			  LigneN.push($scope.getValeurOptionAnnee($scope.ListeIndicateur[j], $scope.ListeAnnee[k]));
		  }
		ep.writeRow(j+2, LigneN);
		
	}

	ep.saveAs($scope.locale == "fr" ? "SECTEUR MONETAIRE": "MONETARY SECTOR");
}
//Fin t�l�charg� donn�es  format excel

//T�l�charger donn�es format excel
$scope.TelechargerDonneesExcelPORTEFEUILLE = function() {
	
	var ep = new ExcelPlus();
	ep.createFile($scope.locale == "fr" ? "PORTEFEUILLE": "PORTFOLIO");
	var EnteteDonnees = [$scope.locale == "fr" ? "INDICATEUR": "INDICATOR"];
	
	for(var i=0; i<= $scope.ListeAnnee.length-1; i++){
	  
	  EnteteDonnees.push($scope.ListeAnnee[i]);
	}
	
	ep.writeRow(1, EnteteDonnees);
	
	for (var j = 0; j <= $scope.ListeIndicateur.length - 1; j++) {	
		
		var LigneN = [$scope.getNomOption($scope.ListeIndicateur[j])+" "+($scope.getMesure($scope.ListeIndicateur[j]))];
		
		  for(var k=0; k<= $scope.ListeAnnee.length-1; k++){
	  
			  LigneN.push($scope.getValeurOptionAnnee($scope.ListeIndicateur[j], $scope.ListeAnnee[k]));
		  }
		ep.writeRow(j+2, LigneN);
		
	}

	ep.saveAs($scope.locale == "fr" ? "PORTEFEUILLE": "PORTFOLIO");
}
//Fin t�l�charg� donn�es  format excel

$scope.StartPatienteur = function(){
		
	blockUI.start("Chargement...");
}

$scope.StopPatienteur = function(){
		
	blockUI.stop();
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

///////////////////////////////////////////
$scope.ListeDataF = []
$scope.getFicheTechnique = function(){
	
	$http({ method: 'GET', url: $scope.link+'/api/GetFicheTechnique.php?libelle_fic='+$scope.Recherche.id+'&empty1_fic='+$scope.Recherche.empty1}).
	success(function(data, statut, headers, config){
	
		$scope.ListeDataF = data;
		console.log($scope.ListeDataf,' fiche technique');
	});
}
$scope.aff = true;
$scope.myFunction = function () {
    // Votre code ici
    if (document.getElementById("exampleFormControlSelect1").value > document.getElementById("exampleFormControlSelect2").value) {
        
        $scope.aff = true;
    } else {
        
        $scope.aff = false;
    }
}

$scope.aff1 = true;
$scope.myFunction1 = function () {
    // Votre code ici
    if (document.getElementById("exampleFormControlSelect3").value > document.getElementById("exampleFormControlSelect4").value) {
        
        $scope.aff1 = true;
    } else {
       
        $scope.aff1 = false;
    }
}
$scope.aff2 = true;
$scope.myFunction2 = function () {
    // Votre code ici
    if (document.getElementById("exampleFormControlSelect5").value > document.getElementById("exampleFormControlSelect6").value) {
      
        $scope.aff2 = true;
    } else {
      
        $scope.aff2 = false;
    }
}
$scope.aff3 = true;
$scope.myFunction3 = function () {
    // Votre code ici
    if (document.getElementById("exampleFormControlSelect7").value > document.getElementById("exampleFormControlSelect8").value) {
        $scope.aff3 = true;
    } else {

        $scope.aff3 = false;
    }
}
$scope.aff4 = true;
$scope.myFunction4 = function () {
    // Votre code ici
    if (document.getElementById("exampleFormControlSelect9").value > document.getElementById("exampleFormControlSelect10").value) {
      
        $scope.aff4 = true;
    } else {
   
        $scope.aff4 = false;
    }
}



});
