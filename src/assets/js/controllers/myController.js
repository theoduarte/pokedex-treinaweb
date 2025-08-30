angular.module('pokedexApp').controller('myController', myController);

myController.$inject = ['$scope'];

function myController(a){
    var trw = this;
    trw.myTitle = 'TreinaWeb - Angular';
}